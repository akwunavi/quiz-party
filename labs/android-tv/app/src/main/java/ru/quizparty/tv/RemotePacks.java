package ru.quizparty.tv;

import org.json.JSONObject;
import java.io.ByteArrayOutputStream;
import java.io.FilterInputStream;
import java.io.InputStream;
import java.io.IOException;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

import static ru.quizparty.tv.PackSpec.check;

/** Only public, immutable, content-addressed pilot files from configured publishers.
 * The fixture endpoint exists only in the JVM test process. No redirects, user
 * credentials, arbitrary paths from the manifest, or URL parameters. */
final class RemotePacks {
    static final class RangeUnavailable extends Exception { }
    private final String fixture;
    CatalogClient catalog;
    void attach(java.io.File history){catalog=new CatalogClient(fixture,history);}
    RemotePacks() { this(null); }
    RemotePacks(String fixture) { this.fixture = fixture; }

    void validate(String url) throws Exception {
        check(url.length() <= 384 && (url.equals(fixture) || catalog!=null&&catalog.privateUrl(url) || url.matches(
                "https://(ivan-quiz-party\\.ru/|akwunavi\\.github\\.io/quiz-party/)tv-packs/([a-zA-Z0-9_-]+/){1,6}manifest\\.json")),
                "Нужна ссылка на manifest.json из tv-packs");
    }

    private InputStream request(String url, long offset, long count, long total) throws Exception {
        HttpURLConnection conn = (HttpURLConnection) new URL(url).openConnection();
        boolean opened = false;
        try {
            conn.setInstanceFollowRedirects(false);
            conn.setUseCaches(false);
            if(catalog!=null)catalog.authorize(conn,url);
            conn.setConnectTimeout(6000);
            conn.setReadTimeout(8000);
            conn.setRequestProperty("Accept-Encoding", "identity");
            boolean partial = offset != 0 || count != total;
            String slice = offset + "-" + (offset + count - 1);
            if (partial) conn.setRequestProperty("Range", "bytes=" + slice);
            int status = conn.getResponseCode();
            if (partial && (status == 200 || status == 416))
                throw new RangeUnavailable();
            check(status == (partial ? 206 : 200) && (!partial ||
                    ("bytes " + slice + "/" + total).equals(conn.getHeaderField("Content-Range"))),
                    "Источник не отдал файл. Проверь ссылку и сеть");
            long length = conn.getContentLengthLong();
            check(count < 0 ? length <= PackSpec.LIMIT : length == count, "Изменился размер файла");
            InputStream raw = conn.getInputStream();
            opened = true;
            return new FilterInputStream(raw) {
                public void close() throws IOException {
                    try { super.close(); } finally { conn.disconnect(); }
                }
            };
        } catch (IOException e) {
            throw new Room.Refused("Не удалось подключиться. Проверь интернет на ТВ");
        } finally {
            if (!opened) conn.disconnect();
        }
    }

    JSONObject manifest(String url) throws Exception {
        validate(url);
        try (InputStream input = request(url, 0, -1, -1)) {
            ByteArrayOutputStream out = new ByteArrayOutputStream();
            byte[] buf = new byte[4096];
            int n;
            while ((n = input.read(buf)) != -1) {
                check(out.size() + n <= PackSpec.LIMIT, "Слишком большое описание квиза");
                out.write(buf, 0, n);
            }
            return PackSpec.parse(out.toByteArray());
        } catch (IOException e) {
            throw new Room.Refused("Загрузка прервалась. Проверь подключение ТВ");
        }
    }

    // A single reconnect inside one install. The partial file stays on the
    // TV. Both the exact range and final content hash must still match.
    InputStream download(String url, JSONObject file) throws Exception {
        return download(url, file, 0);
    }

    InputStream download(String url, JSONObject file, long startAt) throws Exception {
        long size = file.getLong("bytes");
        check(startAt >= 0 && startAt < size, "Неверная позиция загрузки");
        return new FilterInputStream(open(url, file, startAt, size - startAt)) {
            long offset = startAt;
            boolean retried;
            @Override public int read(byte[] b, int start, int count) throws IOException {
                if (count == 0) return 0;
                if (offset >= size) return -1;
                for (;;) {
                    try {
                        int n = in.read(b, start, (int) Math.min(count, size - offset));
                        if (n <= 0) throw new java.io.EOFException();
                        offset += n;
                        return n;
                    } catch (IOException interrupted) {
                        if (retried || Thread.currentThread().isInterrupted()) throw interrupted;
                        retried = true;
                        try { in.close(); } catch (IOException ignored) {}
                        try { in = open(url, file, offset, size - offset); }
                        catch (Exception failure) { throw new IOException(failure); }
                    }
                }
            }
            @Override public int read() throws IOException {
                byte[] b = new byte[1];
                return read(b, 0, 1) < 0 ? -1 : b[0] & 255;
            }
        };
    }

    InputStream open(String url, JSONObject file, long start, long count) throws Exception {
        validate(url);
        String hash = file.getString("hash");
        check(hash.matches("[a-f0-9]{64}"), "Некорректный файл");
        return request(url.substring(0, url.lastIndexOf('/') + 1) + hash, start, count, file.getLong("bytes"));
    }
}
