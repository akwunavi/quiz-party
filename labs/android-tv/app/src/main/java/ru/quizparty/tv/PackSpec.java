package ru.quizparty.tv;

import org.json.JSONArray;
import org.json.JSONObject;

import java.nio.charset.StandardCharsets;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Iterator;
import java.util.Set;

/** Format 1 remains readable. Format 2 carries a web snapshot, never executable code. */
final class PackSpec {
    static final int LIMIT = 1 << 20;

    static void check(boolean ok, String message) throws Room.Refused {
        if (!ok) throw new Room.Refused(message);
    }

    private static void keys(JSONObject obj, String... allowed) throws Exception {
        Iterator<String> names = obj.keys();
        while (names.hasNext())
            check(Arrays.asList(allowed).contains(names.next()), "Неподдерживаемые поля пакета");
    }

    private static long integer(JSONObject obj, String key, long min, long max) throws Exception {
        Object value = obj.get(key);
        check(value instanceof Integer || value instanceof Long, "Нужно целое число");
        long n = ((Number) value).longValue();
        check(n >= min && n <= max, "Число вне допустимых границ");
        return n;
    }

    private static String text(Object obj, int length) throws Exception {
        check(obj instanceof String, "Нужен текст");
        String s = (String) obj;
        check(!s.trim().isEmpty() && s.equals(s.trim()) && s.length() <= length
                && !s.matches("(?s).*[\\p{Cc}].*"), "Проверь длину и формат текста");
        return s;
    }

    static JSONObject parse(byte[] raw) throws Exception {
        String json = new String(raw, StandardCharsets.UTF_8);
        // Keep even unauthenticated, malformed LAN input away from deep recursion.
        int depth = 0;
        boolean quoted = false;
        for (int i = 0; i < json.length(); i++) {
            char c = json.charAt(i);
            if (quoted && c == '\\') { i++; continue; }
            if (c == '"') quoted = !quoted;
            if (quoted) continue;
            if (c == '[' || c == '{') depth++;
            if (c == ']' || c == '}') depth--;
            check(depth >= 0 && depth <= 32 && c != '\'' && c != '/', "Неверные данные квиза");
        }
        check(!quoted && depth == 0, "Неверные данные квиза");
        check(json.trim().startsWith("{"), "Нужен объект пакета");
        try { return new JSONObject(json); }
        catch (org.json.JSONException invalid) { throw new Room.Refused("Неверные данные квиза"); }
    }

    static void validate(JSONObject m) throws Exception {
        check(m != null && m.toString().getBytes(StandardCharsets.UTF_8).length <= LIMIT,
                "Слишком большое описание квиза");
        boolean full = integer(m, "format", 1, 2) == 2;
        if (full) keys(m, "format", "id", "revision", "title", "seconds", "questions", "files", "game", "decor");
        else {
            check(m.toString().getBytes(StandardCharsets.UTF_8).length <= 65536, "Описание превышает 64 КиБ");
            keys(m, "format", "id", "revision", "title", "seconds", "questions", "files");
        }
        String id = text(m.get("id"), 48);
        check(!"demo".equals(id) && id.matches("[a-z0-9][a-z0-9_-]*"), "Некорректный код пакета");
        integer(m, "revision", 1, 1_000_000);
        integer(m, "seconds", 10, 180);
        text(m.get("title"), 50);
        JSONArray questions = m.getJSONArray("questions"), files = m.getJSONArray("files");
        check(questions.length() > 0 && questions.length() <= (full ? 1000 : 30) && files.length() <= (full ? 1000 : 30),
                full ? "До 1 000 вопросов и файлов" : "Поддерживается от 1 до 30 вопросов");
        Set<String> used = new HashSet<>(), hashes = new HashSet<>();
        long size = 0;
        for (int i = 0; i < files.length(); i++) {
            JSONObject f = files.getJSONObject(i);
            keys(f, "hash", "mime", "bytes");
            String hash = text(f.get("hash"), 64);
            check(hash.matches("[a-f0-9]{64}") && hashes.add(hash), "Некорректный список файлов");
            String mime = text(f.get("mime"), 20);
            check(mime.matches("image/(png|webp|jpeg)|audio/(mpeg|wav|ogg|mp4)|video/(mp4|webm)"),
                    "Неизвестный формат медиа");
            size += integer(f, "bytes", 1, (mime.startsWith("image/") ? 6 : 128) * 1024L * 1024);
        }
        check(size <= 1024L * 1024 * 1024, "Медиа превышают 1 ГиБ");
        if (full) {
            FullPack.validate(m, hashes);
            return;
        }
        for (int i = 0; i < questions.length(); i++) {
            JSONObject q = questions.getJSONObject(i);
            keys(q, "text", "correct", "options", "media");
            text(q.get("text"), 180);
            JSONArray options = q.getJSONArray("options");
            check(options.length() == 4, "Нужно четыре варианта");
            for (int j = 0; j < options.length(); j++) text(options.get(j), 52);
            integer(q, "correct", 0, 3);
            if (q.has("media")) used.add(text(q.get("media"), 64));
        }
        check(used.equals(hashes), "Состав медиа не совпадает с вопросами");
    }

    static JSONObject find(JSONObject m, String hash) throws Exception {
        JSONArray files = m.getJSONArray("files");
        for (int i = 0; i < files.length(); i++) {
            JSONObject f = files.getJSONObject(i);
            if (f.getString("hash").equals(hash)) return f;
        }
        throw new Room.Refused("Нет такого файла в пакете");
    }
}
