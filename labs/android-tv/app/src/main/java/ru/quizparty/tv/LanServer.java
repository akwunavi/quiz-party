package ru.quizparty.tv;

import fi.iki.elonen.NanoHTTPD;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.EOFException;
import java.io.IOException;
import java.io.InputStream;
import java.util.Map;

/** Private LAN, fixed resources only. Never serve the APK, data files or arbitrary paths. */
class LanServer extends NanoHTTPD {
    interface Assets { InputStream open(String name) throws IOException; }

    private final String origin;
    private final String authority;
    private final Room room;
    private final Assets assets;
    private final PackLibrary library;
    private final LiveBridge live;

    LanServer(String ip, int port, Assets assets, Room.Store disk, Room.Clock clock) throws Exception {
        this(ip, port, assets, disk, clock, null, null, null);
    }

    LanServer(String ip, int port, Assets assets, Room.Store disk, Room.Clock clock, PackShelf shelf,
              RemotePacks remote, PackLibrary.Probe probe) throws Exception {
        super(ip, port);
        this.assets = assets;
        authority = ip + ":" + port;
        origin = "http://" + authority;
        room = new Room(origin, disk, clock, shelf);
        live = new LiveBridge(room);
        if(remote!=null)remote.attach(disk.history());
        library = shelf == null ? null : new PackLibrary(room, shelf, remote, probe);
    }

    void displayLost() throws Exception { room.hideDisplay(); }
    void background() throws Exception { room.background(); }
    void displayReady() { room.showDisplay(); }

    String screenUrl() { return origin + "/#screen=" + room.screen; }

    @Override public Response serve(IHTTPSession request) {
        Response result;
        try {
            result = route(request);
        } catch (Room.Refused e) {
            result = error(Response.Status.CONFLICT, e.getMessage());
        } catch (JSONException | NumberFormatException e) {
            result = error(Response.Status.BAD_REQUEST, "Неверные данные");
        } catch (Exception e) {
            result = error(Response.Status.INTERNAL_ERROR, "Не удалось сохранить игру. Проверь место на ТВ");
        }
        result.addHeader("Cache-Control", "no-store");
        result.addHeader("X-Content-Type-Options", "nosniff");
        result.addHeader("Referrer-Policy", "no-referrer");
        result.addHeader("Content-Security-Policy", "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'" +
                ("/game".equals(request.getUri()) ? "; connect-src 'self' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; media-src 'self' blob:; font-src 'self' data:" : ""));
        result.closeConnection(true);
        return result;
    }

    private Response route(IHTTPSession req) throws Exception {
        Map<String, String> headers = req.getHeaders();
        String path = req.getUri();
        if (!authority.equals(headers.get("host")) ||
                (headers.containsKey("origin") && !origin.equals(headers.get("origin")))) {
            return error(Response.Status.FORBIDDEN, "Неверный адрес");
        }
        if (library != null && path.startsWith("/media/") &&
                (req.getMethod() == Method.GET || req.getMethod() == Method.HEAD)) {
            return media(room.media(path.substring(7)), headers.get("range"), req.getMethod() == Method.HEAD);
        }
        if (library != null && (req.getMethod()==Method.GET || req.getMethod()==Method.HEAD)
                && (path.startsWith("/api/media/") || path.startsWith("/quiz-party/"))) {
            boolean art = path.startsWith("/quiz-party/");
            String key = path.substring(art?12:11);
            if ("theatre/house.webp".equals(key))return asset("house.webp","image/webp");
            if (key.matches("theatre/lora-(latin|cyrillic)-[67]00-normal.woff2"))
                return asset(key.substring(8).replace("-600-","-700-"),"font/woff2");
            try { return media(room.liveMedia(key,art),headers.get("range"),req.getMethod()==Method.HEAD); }
            catch(Room.Refused missing){return error(Response.Status.NOT_FOUND,"Нет такого файла");}
        }
        if (req.getMethod() == Method.GET) {
            switch (path) {
                case "/game": return newFixedLengthResponse(Response.Status.OK, "text/html; charset=utf-8", LIVE_HTML);
                case "/live.js": case "/engine.js": return asset(path.substring(1),"application/javascript; charset=utf-8");
                case "/live.css": return asset("live.css","text/css; charset=utf-8");
                case "/": return asset("index.html", "text/html; charset=utf-8");
                case "/remote.css": return asset("remote.css", "text/css; charset=utf-8");
                case "/remote.js": return asset("remote.js", "application/javascript; charset=utf-8");
                case "/library.js": return asset("library.js", "application/javascript; charset=utf-8");
                case "/poster.svg": return newFixedLengthResponse(Response.Status.OK, "image/svg+xml",
                        "<svg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/>");
                case "/app.js": return asset("app.js", "application/javascript; charset=utf-8");
                case "/app.css": return asset("app.css", "text/css; charset=utf-8");
                case "/house.webp": return asset("house.webp", "image/webp");
                case "/lora-cyrillic-700-normal.woff2":
                case "/lora-latin-700-normal.woff2":
                    return asset(path.substring(1), "font/woff2");
                case "/favicon.ico": return newFixedLengthResponse(Response.Status.NO_CONTENT, "image/x-icon", "");
                default: return error(Response.Status.NOT_FOUND, "Нет такого экрана");
            }
        }
        if (req.getMethod() != Method.POST || !headers.containsKey("x-quiz")
                || !headers.containsKey("content-length") || headers.containsKey("transfer-encoding")) {
            return error(Response.Status.BAD_REQUEST, "Неверный запрос");
        }
        int size = Integer.parseInt(headers.get("content-length"));
        String user = headers.get("x-quiz");
        if (library != null && path.startsWith("/file/") && size > 0 &&
                "application/octet-stream".equalsIgnoreCase(headers.get("content-type"))) {
            library.upload(user, headers.get("x-plan"), path.substring(6), size, req.getInputStream());
            return newFixedLengthResponse(Response.Status.OK, "application/json", "{\"ok\":true}");
        }
        boolean catalog = path.equals("/library") && library != null;
        boolean command = path.equals("/live"), engine = path.equals("/engine");
        if(engine && !room.screen.equals(user))return error(Response.Status.FORBIDDEN,"Нужен экран ТВ");
        if ((!catalog && !path.equals("/api") && !command && !engine) || !"application/json".equalsIgnoreCase(headers.get("content-type")))
            return error(Response.Status.BAD_REQUEST, "Неверный запрос");
        if (size <= 0 || size > (engine ? 6*1024*1024 : command ? 512*1024 : catalog ? PackSpec.LIMIT + 512 : 2048)) return error(Response.Status.BAD_REQUEST, "Неверный размер");
        byte[] raw = new byte[size];
        int offset = 0;
        while (offset < size) {
            int read = req.getInputStream().read(raw, offset, size - offset);
            if (read < 0) throw new EOFException();
            offset += read;
        }
        JSONObject body = PackSpec.parse(raw);
        JSONObject view = command ? live.submit(user,body) : engine ? live.tick(user,body) :
                catalog ? library.call(user, body) : room.call(user, body);
        return newFixedLengthResponse(Response.Status.OK, "application/json; charset=utf-8", view.toString());
    }

    private static final String LIVE_HTML = "<!doctype html><html lang='ru'><head><meta charset='utf-8'>"
        + "<meta name='qp-local' content='1'><meta name='viewport' content='width=device-width,initial-scale=1,viewport-fit=cover'>"
        + "<title>Quiz Party TV</title><link rel='stylesheet' href='/live.css'><script defer src='/live.js'></script></head>"
        + "<body><div id='root'></div><div id='status' role='status'>Подключаемся…</div>"
        + "<section id='tv-pair' hidden><strong>Вход ведущего</strong><canvas></canvas></section>"
        + "<section id='tv-menu' hidden><button id='keep'>Назад</button><select id='captain' aria-label='Выбери команду'></select>"
        + "<button id='move'>Сменить телефон</button><button id='presenter'>Сменить ведущего</button>"
        + "<span id='who'></span><canvas hidden></canvas><button id='save'>Сохранить результаты</button>"
        + "<button id='leave'>Завершить игру</button></section></body></html>";

    private Response media(JSONObject file, String range, boolean head) throws Exception {
        long total = file.getLong("bytes");
        long start = 0, end = total - 1;
        if (range != null) {
            if (!range.matches("bytes=[0-9]{1,10}-[0-9]{0,10}"))
                return error(Response.Status.BAD_REQUEST, "Некорректный диапазон");
            int dash = range.indexOf('-');
            start = Long.parseLong(range.substring(6, dash));
            if (dash + 1 < range.length()) end = Math.min(end, Long.parseLong(range.substring(dash + 1)));
            if (start > end) {
                Response out = error(Response.Status.RANGE_NOT_SATISFIABLE, "Запрос вне файла");
                out.addHeader("Content-Range", "bytes */" + total);
                return out;
            }
        }
        long length = end - start + 1;
        InputStream input = head ? new java.io.ByteArrayInputStream(new byte[0]) : library.stream(file, start, length);
        Response out = newFixedLengthResponse(range == null ? Response.Status.OK : Response.Status.PARTIAL_CONTENT,
                file.getString("mime"), input, length);
        out.addHeader("Accept-Ranges", "bytes");
        if (range != null) out.addHeader("Content-Range", "bytes " + start + "-" + end + "/" + total);
        return out;
    }

    private Response asset(String name, String type) throws IOException {
        return newChunkedResponse(Response.Status.OK, type, assets.open(name));
    }

    private Response error(Response.Status status, String message) {
        return newFixedLengthResponse(status, "application/json; charset=utf-8",
                "{\"error\":" + JSONObject.quote(message) + "}");
    }
}
