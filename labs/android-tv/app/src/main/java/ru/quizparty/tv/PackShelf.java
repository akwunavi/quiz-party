package ru.quizparty.tv;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.lang.ref.WeakReference;
import java.nio.channels.FileChannel;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.nio.file.StandardOpenOption;
import java.security.MessageDigest;
import java.util.Arrays;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.TreeMap;
import java.util.WeakHashMap;
import java.util.function.LongSupplier;

/** One private directory, one manifest per installed quiz, one file per digest.
 * The manifest rename is the only publication point. No archive or media in RAM. */
final class PackShelf {
    static final long RESERVE = 512L << 20;
    private static final long BLOCK = 16L << 10;
    private static final Map<File, WeakReference<PackShelf>> owners = new WeakHashMap<>();
    private final File dir;
    private final LongSupplier available;
    private final Map<String, JSONObject> packs = new TreeMap<>();
    private final Map<String, Long> missing = new HashMap<>();
    private final Map<String, Long> starts = new HashMap<>();
    // Only one interrupted installation survives a restart. Its manifest becomes
    // the installed index by rename, so there is no second persistent copy.
    private JSONObject pending, staged;
    private long manifestBytes;
    private String transferId = Room.token();
    private boolean retired;
    private final Set<String> damaged = new HashSet<>();

    PackShelf(File dir) throws Exception { this(dir, dir::getUsableSpace); }

    PackShelf(File root, LongSupplier available) throws Exception {
        this.dir = root.getCanonicalFile();
        this.available = available;
        // A network switch creates a new listener. Drain any in-flight write
        // before opening its replacement, then reject late calls to the old one.
        synchronized (owners) {
            WeakReference<PackShelf> owner = owners.remove(dir);
            PackShelf previous = owner == null ? null : owner.get();
            if (previous != null) synchronized (previous) { previous.retired = true; }
            Files.createDirectories(dir.toPath());
            for (File entry : entries()) {
                if (!entry.getName().endsWith(".json")) continue;
                try {
                    require(entry.length() <= PackSpec.LIMIT, "Повреждён список квизов");
                    JSONObject pack = PackSpec.parse(Files.readAllBytes(entry.toPath()));
                    PackSpec.validate(pack);
                    String id = pack.getString("id");
                    require(entry.equals(index(id)), "Повреждён список квизов");
                    packs.put(id, pack);
                } catch (Exception unreadable) {
                    damaged.add(entry.getName());
                }
            }
            File interrupted = stage();
            if (interrupted.isFile() && interrupted.length() <= PackSpec.LIMIT) {
                try {
                    JSONObject saved = PackSpec.parse(Files.readAllBytes(interrupted.toPath()));
                    PackSpec.validate(saved);
                    version(saved);
                    staged = saved;
                } catch (Exception invalid) {
                    // An incomplete plan can never publish itself at boot.
                    // Keep the installed version and retry with a fresh manifest.
                }
            }
            // Never collect blobs before every manifest has been read successfully.
            cleanupLaterOnFailure();
            owners.put(dir, new WeakReference<>(this));
        }
    }

    private File[] entries() throws IOException {
        File[] files = dir.listFiles();
        if (files == null) throw new IOException("Недоступна библиотека ТВ");
        return files;
    }

    private static void require(boolean ok, String message) throws Room.Refused {
        if (!ok) throw new Room.Refused(message);
    }

    private void live() throws Room.Refused { require(!retired, "Пульт переподключён. Повтори действие"); }

    private File stage() { return new File(dir, "download.pending"); }

    private File partial(String hash) throws Exception { return new File(file(hash).getPath() + ".part"); }

    private File index(String id) { return new File(dir, id + ".json"); }

    File file(String hash) throws Room.Refused {
        require(hash != null && hash.matches("[a-f0-9]{64}"), "Некорректный файл");
        return new File(dir, hash);
    }

    long free() { return Math.max(0, available.getAsLong()); }

    private static JSONObject copy(JSONObject value) throws Exception {
        return new JSONObject(value.toString());
    }

    synchronized JSONObject get(String id) throws Exception {
        live();
        JSONObject pack = packs.get(id);
        return pack == null ? null : copy(pack);
    }

    private static Map<String, Long> assets(JSONObject pack) throws Exception {
        Map<String, Long> result = new TreeMap<>();
        JSONArray files = pack.getJSONArray("files");
        for (int i = 0; i < files.length(); i++) {
            JSONObject f = files.getJSONObject(i);
            result.put(f.getString("hash"), f.getLong("bytes"));
        }
        return result;
    }

    private Map<String, Integer> references() throws Exception {
        Map<String, Integer> refs = new HashMap<>();
        for (JSONObject pack : packs.values())
            for (String hash : assets(pack).keySet()) refs.merge(hash, 1, Integer::sum);
        return refs;
    }

    synchronized JSONArray list() throws Exception {
        live();
        JSONArray rows = new JSONArray();
        Map<String, Integer> refs = references();
        if (staged != null)
            for (String hash : assets(staged).keySet()) refs.merge(hash, 1, Integer::sum);
        for (JSONObject pack : packs.values()) {
            long bytes = 0, reclaim = 0;
            boolean complete = true;
            for (Map.Entry<String, Long> f : assets(pack).entrySet()) {
                bytes += f.getValue();
                File local = file(f.getKey());
                complete &= local.isFile() && local.canRead() && local.length() == f.getValue();
                if (!damaged() && refs.get(f.getKey()) == 1) reclaim += file(f.getKey()).length();
            }
            rows.put(new JSONObject().put("id", pack.getString("id")).put("title", pack.getString("title"))
                    .put("revision", pack.getInt("revision")).put("count", pack.getJSONArray("questions").length())
                    .put("bytes", bytes).put("reclaim", reclaim).put("complete", complete));
        }
        return rows;
    }

    boolean damaged() { return !damaged.isEmpty(); }

    private static long rounded(long size) { return ((size + BLOCK - 1) / BLOCK) * BLOCK; }

    synchronized JSONObject temporary() throws Exception {
        live();
        if (staged == null) return null;
        long bytes = stage().length();
        Map<String, Integer> refs = references();
        for (String hash : assets(staged).keySet()) {
            bytes += partial(hash).length();
            if (!damaged() && !refs.containsKey(hash)) bytes += file(hash).length();
        }
        return new JSONObject().put("title", staged.getString("title")).put("bytes", bytes)
                .put("id", staged.getString("id")).put("revision", staged.getInt("revision"))
                .put("token", transferId);
    }

    private static long allocated(long bytes) { return bytes / BLOCK * BLOCK; }

    private long required() {
        // Charge only complete blocks of the existing prefix as already paid.
        // Partial file, verified asset and installed index use rename, never copy.
        long total = RESERVE + BLOCK + (staged == pending ? 0 : rounded(manifestBytes));
        for (Map.Entry<String, Long> entry : missing.entrySet())
            total += rounded(entry.getValue()) - allocated(starts.get(entry.getKey()));
        return total;
    }

    private static boolean same(JSONObject a, JSONObject b) {
        return a != null && b != null && (a == b || a.toString().equals(b.toString()));
    }

    private void version(JSONObject proposed) throws Exception {
        require(!damaged.contains(index(proposed.getString("id")).getName()), "Повреждена запись квиза на ТВ");
        JSONObject old = packs.get(proposed.getString("id"));
        require(old == null || proposed.getInt("revision") > old.getInt("revision")
                || old.toString().equals(proposed.toString()), "Для изменений нужна новая версия квиза");
    }

    // Network play needs neither a writable disk for assets nor a full pass
    // over a same-named local edition. Hash only after the user picks download.
    synchronized JSONObject estimate(JSONObject manifest) throws Exception {
        live();
        try { version(manifest); }
        catch (Room.Refused unavailable) {
            return new JSONObject().put("blocked", unavailable.getMessage());
        }
        long bytes = 0, reused = 0, resume = 0;
        long required = RESERVE + BLOCK + (same(staged, manifest) ? 0 :
                rounded(manifest.toString().getBytes(StandardCharsets.UTF_8).length));
        for (Map.Entry<String, Long> f : assets(manifest).entrySet()) {
            File local = file(f.getKey());
            if (!local.isFile() || local.length() != f.getValue()) {
                long start = prefix(f.getKey(), f.getValue());
                bytes += f.getValue() - start;
                resume += start;
                required += rounded(f.getValue()) - allocated(start);
            } else reused += f.getValue();
        }
        long free = free();
        return new JSONObject().put("download", bytes).put("required", required)
                .put("reused", reused).put("resume", resume)
                .put("free", free).put("reserve", RESERVE).put("ready", free >= required);
    }

    private long prefix(String hash, long size) throws Exception {
        File tmp = partial(hash);
        return tmp.isFile() && tmp.length() < size ? tmp.length() : 0;
    }

    synchronized JSONObject plan(JSONObject manifest) throws Exception {
        live();
        PackSpec.validate(manifest);
        version(manifest);
        pending = same(staged, manifest) ? staged : copy(manifest);
        manifestBytes = pending.toString().getBytes(StandardCharsets.UTF_8).length;
        transferId = Room.token();
        missing.clear();
        starts.clear();
        JSONArray hashes = new JSONArray();
        JSONObject offsets = new JSONObject();
        long download = 0, reused = 0, resume = 0;
        for (Map.Entry<String, Long> asset : assets(pending).entrySet()) {
            String hash = asset.getKey();
            long size = asset.getValue();
            File tmp = partial(hash);
            boolean valid = matches(hash, size);
            // Power loss between the last write and rename of the verified file.
            if (!valid && valid(tmp, hash, size)) {
                replace(tmp, file(hash));
                valid = true;
            }
            if (valid) {
                reused += size;
                tmp.delete();
                continue;
            }
            long start = prefix(hash, size);
            if (start == 0) tmp.delete();
            else offsets.put(hash, start);
            hashes.put(hash);
            starts.put(hash, start);
            missing.put(hash, size);
            download += size - start;
            resume += start;
        }
        long free = free(), required = required();
        return new JSONObject().put("missing", hashes).put("download", download)
                .put("reused", reused).put("resume", resume).put("offsets", offsets)
                .put("free", free).put("reserve", RESERVE).put("required", required).put("ready", free >= required);
    }

    private static final String LOW = "На ТВ мало места. Освободи место и повтори загрузку";

    // Must run before opening any remote URL, including a duplicate HTTP request.
    synchronized long offset(String hash) throws Exception {
        live();
        require(pending != null && missing.containsKey(hash), "Файл не запрошен или уже загружен");
        long start = starts.get(hash);
        require(start == partial(hash).length(), "Загрузка прервалась. Повтори загрузку");
        require(free() >= required(), LOW);
        return start;
    }

    synchronized void restartFile(String hash) throws Exception {
        live();
        require(pending != null && missing.containsKey(hash), "Повтори выбор пакета");
        Files.deleteIfExists(partial(hash).toPath());
        starts.put(hash, 0L);
        offset(hash); // The next request will need room for the entire file.
    }

    private void persistPlan() throws Exception {
        if (pending == staged) return;
        require(free() >= required(), LOW);
        File tmp = new File(dir, "manifest.part");
        try {
            byte[] data = pending.toString().getBytes(StandardCharsets.UTF_8);
            try (FileOutputStream out = new FileOutputStream(tmp)) {
                out.write(data);
                out.getFD().sync();
            }
            require(Arrays.equals(data, Files.readAllBytes(tmp.toPath())), "Не удалось проверить квиз");
            replace(tmp, stage());
            staged = pending;
            syncDirectory();
            cleanupLaterOnFailure();
        } catch (IOException e) {
            throw new Room.Refused("Не удалось сохранить квиз. Проверь место на ТВ");
        } finally {
            tmp.delete();
        }
    }

    synchronized void put(String hash, long length, InputStream input) throws Exception {
        long start = offset(hash), total = missing.get(hash);
        require(length == total - start, "Изменился размер файла. Повтори загрузку");
        persistPlan();
        long needed = required();
        require(free() >= needed, LOW);
        File tmp = partial(hash);
        try {
            // HTTP input also has a socket read timeout. Never read past Content-Length.
            long started = System.nanoTime();
            byte[] buf = new byte[64 << 10];
            try (FileOutputStream out = new FileOutputStream(tmp, start > 0)) {
                long written = start, nextCheck = start + (1 << 20);
                while (written < total) {
                    int n = input.read(buf, 0, (int) Math.min(total - written, buf.length));
                    require(n > 0, "Загрузка прервалась. Повтори загрузку");
                    require(System.nanoTime() - started < 300_000_000_000L, "Время загрузки истекло");
                    if (written + n >= nextCheck || written + n == total) {
                        require(free() >= needed - allocated(written) + allocated(start), LOW);
                        nextCheck += 1 << 20;
                    }
                    out.write(buf, 0, n);
                    written += n;
                }
                out.getFD().sync();
            }
            require(free() >= needed - rounded(total) + allocated(start), LOW);
            if (!valid(tmp, hash, total)) {
                tmp.delete();
                throw new Room.Refused("Файл повреждён. Повтори загрузку");
            }
            replace(tmp, file(hash));
            missing.remove(hash);
            starts.remove(hash);
        } catch (IOException e) {
            throw new Room.Refused(free() < RESERVE + BLOCK ? LOW : "Не удалось записать файл. Повтори загрузку");
        } finally {
            if (missing.containsKey(hash)) starts.put(hash, tmp.length());
        }
    }

    private boolean matches(String hash, long length) throws Exception {
        return valid(file(hash), hash, length);
    }

    private static boolean valid(File f, String hash, long length) throws Exception {
        if (!f.isFile() || f.length() != length) return false;
        MessageDigest sha = MessageDigest.getInstance("SHA-256");
        try (FileInputStream in = new FileInputStream(f)) {
            byte[] buf = new byte[64 << 10];
            int n;
            while ((n = in.read(buf)) >= 0) sha.update(buf, 0, n);
        }
        StringBuilder text = new StringBuilder(64);
        for (byte b : sha.digest()) text.append(Integer.toHexString((b & 255) | 256), 1, 3);
        return hash.contentEquals(text);
    }

    synchronized void checkSizes(JSONObject manifest) throws Exception {
        live();
        for (Map.Entry<String, Long> asset : assets(manifest).entrySet()) {
            File f = file(asset.getKey());
            require(f.isFile() && f.canRead() && f.length() == asset.getValue(),
                    "Файл отсутствует или повреждён. Загрузи квиз ещё раз");
        }
    }

    synchronized void verify(JSONObject manifest) throws Exception {
        live();
        PackSpec.validate(manifest);
        for (Map.Entry<String, Long> asset : assets(manifest).entrySet())
            require(matches(asset.getKey(), asset.getValue()), "Файл отсутствует или повреждён. Загрузи квиз ещё раз");
    }

    private static void replace(File src, File dst) throws IOException {
        Files.move(src.toPath(), dst.toPath(), StandardCopyOption.ATOMIC_MOVE, StandardCopyOption.REPLACE_EXISTING);
    }

    private void syncDirectory() throws IOException {
        try (FileChannel metadata = FileChannel.open(dir.toPath(), StandardOpenOption.READ)) {
            metadata.force(true);
        }
    }

    synchronized void commit(JSONObject manifest) throws Exception {
        live();
        PackSpec.validate(manifest);
        version(manifest);
        String id = manifest.getString("id");
        JSONObject old = packs.get(id);
        if (pending == null && old != null && old.toString().equals(manifest.toString())) {
            verify(old);
            finishChange();
            return;
        }
        require(pending != null && pending.toString().equals(manifest.toString()) && missing.isEmpty(),
                "Подготовка не завершена. Повтори загрузку");
        verify(pending);
        persistPlan();
        require(free() >= required(), LOW);
        try {
            require(stage().length() == manifestBytes
                    && Arrays.equals(pending.toString().getBytes(StandardCharsets.UTF_8), Files.readAllBytes(stage().toPath())),
                    "Не удалось проверить квиз. Очисти незавершённую загрузку и повтори");
            syncDirectory(); // Make the newly staged asset names durable first.
            replace(stage(), index(id));
        } catch (IOException e) {
            throw new Room.Refused("Не удалось сохранить квиз. Проверь место на ТВ");
        }
        staged = null;
        packs.put(id, pending);
        pending = null;
        finishChange();
    }

    synchronized void remove(String id) throws Exception {
        live();
        require(packs.containsKey(id), "Квиз не найден");
        try {
            Files.delete(index(id).toPath());
        } catch (IOException e) {
            throw new Room.Refused("Не удалось удалить квиз с ТВ");
        }
        packs.remove(id);
        pause();
        finishChange();
    }

    private void finishChange() throws Exception {
        // Publish the directory entry even if there are no old blobs to collect.
        // On failure keep both sets of media until durability can be established.
        try { syncDirectory(); }
        catch (IOException e) {
            throw new Room.Refused("Не удалось подтвердить запись. Проверь список пакетов");
        }
        cleanupLaterOnFailure();
    }

    synchronized void pause() throws Exception {
        live();
        pending = null;
        missing.clear();
        starts.clear();
    }

    synchronized void clear(String token) throws Exception {
        live();
        require(staged != null && transferId.equals(token), "Обнови список пакетов");
        Files.deleteIfExists(stage().toPath());
        staged = null;
        pause();
        finishChange();
    }

    synchronized void cancel() throws Exception {
        live();
        if (staged != null && pending == staged) clear(transferId);
        else pause();
    }

    private void cleanupLaterOnFailure() throws Exception {
        // After publication never report an update as rejected just because
        // a superseded blob could not be reclaimed. Boot repeats collection.
        try { collect(); } catch (IOException ignored) { }
    }

    private void collect() throws Exception {
        Set<String> keep = new HashSet<>(references().keySet());
        Map<String, Long> progress = staged == null ? new HashMap<>() : assets(staged);
        keep.addAll(progress.keySet());
        boolean synced = false;
        for (File f : entries()) {
            String name = f.getName();
            boolean discard = name.equals("manifest.part") || name.equals("upload.part")
                    || (staged == null && f.equals(stage()));
            if (name.matches("[a-f0-9]{64}\\.part")) {
                Long expected = progress.get(name.substring(0, 64));
                discard = expected == null || f.length() == 0 || f.length() > expected;
            }
            if (discard || (!damaged() && name.matches("[a-f0-9]{64}") && !keep.contains(name))) {
                if (!synced) {
                    syncDirectory();
                    synced = true;
                }
                Files.deleteIfExists(f.toPath());
            }
        }
    }
}
