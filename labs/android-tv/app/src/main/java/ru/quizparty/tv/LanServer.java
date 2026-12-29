package ru.quizparty.tv;

import fi.iki.elonen.NanoHTTPD;
import org.json.JSONException;
import org.json.JSONObject;

import java.io.EOFException;
import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;
import java.util.Map;

/** Private LAN, fixed resources only. Never serve the APK, data files or arbitrary paths. */
class LanServer extends NanoHTTPD {
    interface Assets { InputStream open(String name) throws IOException; }

    private final String origin;
    private final String authority;
    private final Room room;
    private final Assets assets;

    LanServer(String ip, int port, Assets assets, Room.Store disk, Room.Clock clock) throws Exception {
        super(ip, port);
        this.assets = assets;
        authority = ip + ":" + port;
        origin = "http://" + authority;
        room = new Room(origin, disk, clock);
    }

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
        result.addHeader("Content-Security-Policy", "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'");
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
        if (req.getMethod() == Method.GET) {
            switch (path) {
                case "/": return asset("index.html", "text/html; charset=utf-8");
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
        if (req.getMethod() != Method.POST || !path.equals("/api")
                || !"application/json".equalsIgnoreCase(headers.get("content-type"))
                || !headers.containsKey("x-quiz") || headers.containsKey("transfer-encoding")) {
            return error(Response.Status.BAD_REQUEST, "Неверный запрос");
        }
        int size = Integer.parseInt(headers.get("content-length"));
        if (size <= 0 || size > 2048) return error(Response.Status.BAD_REQUEST, "Неверный размер");
        byte[] raw = new byte[size];
        int offset = 0;
        while (offset < size) {
            int read = req.getInputStream().read(raw, offset, size - offset);
            if (read < 0) throw new EOFException();
            offset += read;
        }
        JSONObject body = new JSONObject(new String(raw, StandardCharsets.UTF_8));
        JSONObject view = room.call(headers.get("x-quiz"), body);
        return newFixedLengthResponse(Response.Status.OK, "application/json; charset=utf-8", view.toString());
    }

    private Response asset(String name, String type) throws IOException {
        return newChunkedResponse(Response.Status.OK, type, assets.open(name));
    }

    private Response error(Response.Status status, String message) {
        return newFixedLengthResponse(status, "application/json; charset=utf-8",
                "{\"error\":" + JSONObject.quote(message) + "}");
    }
}
