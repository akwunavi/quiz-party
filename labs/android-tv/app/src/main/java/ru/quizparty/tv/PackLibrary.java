package ru.quizparty.tv;

import org.json.JSONObject;
import org.json.JSONArray;
import java.io.File;
import java.io.InputStream;
import java.io.FileInputStream;
import static ru.quizparty.tv.PackSpec.check;

/** Serialize library changes separately. Polls and team registration remain
 * responsive while a phone uploads or the TV fetches a single remote object. */
final class PackLibrary {
    interface Probe { boolean accepts(File file, String type); }
    private final Room room;
    private final PackShelf shelf;
    private final RemotePacks remote;
    private final Probe probe;
    private String ticket, owner, url;
    private int revision;
    private JSONObject candidate;
    private boolean installing;
    private volatile Transfer active;

    // The host can stop a remote request without waiting for the entire file.
    // The actual cleanup still runs under the room and library guards.
    private static final class Transfer {
        final String host, ticket;
        final int revision;
        volatile boolean stopped;
        Transfer(String host, String ticket, int revision) {
            this.host = host;
            this.ticket = ticket;
            this.revision = revision;
        }
    }

    PackLibrary(Room room, PackShelf shelf, RemotePacks remote, Probe probe) {
        this.room = room;
        this.shelf = shelf;
        this.remote = remote;
        this.probe = probe;
    }

    private void valid(String host, String nonce) throws Exception {
        check(ticket != null && ticket.equals(nonce) && owner.equals(host),
                "Повтори выбор пакета");
    }

    synchronized void upload(String host, String nonce, String hash, int bytes, InputStream in) throws Exception {
        valid(host, nonce);
        room.begin(host, revision, false);
        try {
            check(url.isEmpty(), "Источник пакета изменился");
            shelf.put(hash, bytes, in);
        } finally { room.release(); }
    }

    private int probeFiles(JSONObject manifest) throws Exception {
        JSONArray files = manifest.getJSONArray("files");
        for (int i = 0; i < files.length(); i++) {
            JSONObject f = files.getJSONObject(i);
            check(probe.accepts(shelf.file(f.getString("hash")), f.getString("mime")),
                    "Телевизор не распознал медиа. Проверь файлы пакета");
        }
        return files.length();
    }

    JSONObject call(String host, JSONObject body) throws Exception {
        Transfer t = active;
        if (t != null && "cancel".equals(body.optString("action")) && t.host.equals(host)
                && t.ticket.equals(body.optString("ticket")) && t.revision == body.optInt("rev", -1))
            t.stopped = true;
        return locked(host, body);
    }

    private void fetch(JSONObject file) throws Exception {
        String hash = file.getString("hash");
        long size = file.getLong("bytes");
        long start = shelf.offset(hash);
        Transfer t = new Transfer(owner, ticket, revision);
        active = t;
        try {
            InputStream response;
            try {
                response = remote.download(url, file, start);
            } catch (RemotePacks.RangeUnavailable unsupported) {
                // Some hosts ignore Range. Drop only the unverified prefix and
                // restart this one object, never the whole package.
                shelf.restartFile(hash);
                start = 0;
                check(!t.stopped, "Загрузка отменена");
                response = remote.download(url, file, 0);
            }
            try (InputStream in = new java.io.FilterInputStream(response) {
                @Override public int read(byte[] b, int off, int len) throws java.io.IOException {
                    if (t.stopped) throw new java.io.InterruptedIOException();
                    return super.read(b, off, len);
                }
            }) {
                shelf.put(hash, size - start, in);
            }
        } finally { active = null; }
    }

    private synchronized JSONObject locked(String host, JSONObject body) throws Exception {
        String op = body.getString("action");
        int rev = body.getInt("rev");
        room.begin(host, rev, op.equals("list") || op.equals("select"));
        try {
            JSONObject ok = new JSONObject().put("ok", true);
            CatalogClient catalog=remote==null?null:remote.catalog;
            if (op.equals("list")) return room.catalog().put("temporary", shelf.temporary())
                    .put("linked",catalog!=null&&catalog.linked());
            if(catalog!=null)switch(op) {
                case "link": return catalog.link();
                case "catalog": return catalog.catalog();
                case "disconnect":
                    check(!room.catalog().getBoolean("online"),"Выбери пакет на ТВ перед отключением");
                    ticket=null;
                    return catalog.disconnect();
                case "receipts": return catalog.receipts(body.optInt("offset"));
                case "sendReceipt": return catalog.send(body);
                default: break;
            }
            if (op.equals("clearTransfer")) {
                shelf.clear(body.getString("token"));
                ticket = null;
                return ok;
            }
            if (op.equals("plan")) {
                boolean published=body.has("published");
                String link = published ? catalog.manifest(body.getJSONObject("published")) : body.optString("url", "");
                check(published || catalog==null || !catalog.privateUrl(link),"Открой квиз из каталога");
                JSONObject pack = link.isEmpty() ? body.getJSONObject("manifest") : remote.manifest(link);
                PackSpec.validate(pack);
                if(published) {
                    JSONObject ref=body.getJSONObject("published");
                    check(pack.getString("id").equals(ref.getString("id"))&&pack.getInt("revision")==ref.getInt("revision"),
                            "Редакция изменилась. Обнови каталог");
                }
                ticket = null;
                installing = link.isEmpty();
                if (!installing) shelf.pause();
                JSONObject plan = installing ? shelf.plan(pack) : shelf.estimate(pack);
                candidate = pack;
                url = link;
                owner = host;
                revision = rev;
                ticket = Room.token();
                return plan.put("ticket", ticket).put("title", pack.getString("title"))
                        .put("id", pack.getString("id")).put("revision", pack.getInt("revision"));
            }
            if (op.equals("select") || op.equals("remove") || op.equals("verify")) {
                String id = body.getString("id");
                boolean demo = "demo".equals(id);
                JSONObject pack = demo ? null : shelf.get(id);
                check((demo ? 1 : pack == null ? -1 : pack.getInt("revision")) == body.getInt("revision")
                        && (demo || pack != null), "Обнови список пакетов");
                if (op.equals("select") && body.has("ticket")) {
                    valid(host, body.getString("ticket"));
                    check(rev==revision && pack!=null && candidate!=null && pack.toString().equals(candidate.toString()),
                            "Редакция на ТВ отличается от выбранной");
                }
                if (op.equals("verify")) {
                    check(!demo, "Выбери пакет на ТВ");
                    shelf.verify(pack);
                    return ok.put("files", probeFiles(pack));
                }
                if (op.equals("remove")) {
                    check(!demo && !room.local(id), "Сначала выбери другой пакет");
                    shelf.remove(id);
                } else {
                    if (!demo) shelf.verify(pack);
                    shelf.pause();
                    room.select(pack, "", catalog==null?"":catalog.origin(pack,""));
                }
                ticket = null;
                return ok;
            }
            valid(host, body.getString("ticket"));
            check(rev == revision, "Повтори выбор пакета");
            switch (op) {
                case "prepare":
                    check(!url.isEmpty(), "Нужна ссылка на пакет");
                    JSONObject prepared = shelf.plan(candidate);
                    installing = true;
                    return prepared;
                case "fetch":
                    check(installing && !url.isEmpty(), "Нужна ссылка на пакет");
                    String hash = body.getString("hash");
                    JSONObject file = PackSpec.find(candidate, hash);
                    fetch(file);
                    return ok;
                case "commit":
                    check(installing, "Сначала подготовь пакет");
                    check(!room.local(candidate.getString("id")), "Сначала выбери другой пакет");
                    probeFiles(candidate);
                    if(catalog!=null)catalog.remember(candidate,url);
                    shelf.commit(candidate);
                    break;
                case "online":
                    check(!url.isEmpty(), "Нужна ссылка на пакет");
                    shelf.pause();
                    room.select(candidate, url, catalog==null?"":catalog.origin(candidate,url));
                    break;
                case "cancel":
                    if (body.optBoolean("preserve", false)) shelf.pause();
                    else shelf.cancel();
                    break;
                default: throw new Room.Refused("Неизвестная команда");
            }
            ticket = null;
            return ok;
        } finally { room.release(); }
    }

    InputStream stream(JSONObject file, long start, long count) throws Exception {
        String source = file.getString("source");
        if (!source.isEmpty()) return remote.open(source, file, start, count);
        FileInputStream in = new FileInputStream(shelf.file(file.getString("hash")));
        try {
            in.getChannel().position(start);
            return in;
        } catch (Exception failure) {
            in.close();
            throw failure;
        }
    }
}
