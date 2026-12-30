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

    synchronized JSONObject call(String host, JSONObject body) throws Exception {
        String op = body.getString("action");
        int rev = body.getInt("rev");
        room.begin(host, rev, op.equals("list") || op.equals("select"));
        try {
            JSONObject ok = new JSONObject().put("ok", true);
            if (op.equals("list")) return room.catalog();
            if (op.equals("plan")) {
                String link = body.optString("url", "");
                JSONObject pack = link.isEmpty() ? body.getJSONObject("manifest") : remote.manifest(link);
                PackSpec.validate(pack);
                ticket = null;
                installing = link.isEmpty();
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
                    shelf.cancel();
                    room.select(pack, "");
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
                    long bytes = file.getLong("bytes");
                    try (InputStream in = remote.download(url, file)) {
                        shelf.put(hash, bytes, in);
                    }
                    return ok;
                case "commit":
                    check(installing, "Сначала подготовь пакет");
                    check(!room.local(candidate.getString("id")), "Сначала выбери другой пакет");
                    probeFiles(candidate);
                    shelf.commit(candidate);
                    break;
                case "online":
                    check(!url.isEmpty(), "Нужна ссылка на пакет");
                    shelf.cancel();
                    room.select(candidate, url);
                    break;
                case "cancel":
                    shelf.cancel();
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
