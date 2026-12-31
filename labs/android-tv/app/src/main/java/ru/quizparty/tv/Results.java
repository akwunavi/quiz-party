package ru.quizparty.tv;

import org.json.JSONArray;
import org.json.JSONObject;
import java.io.File;
import java.io.FileOutputStream;
import java.nio.channels.FileChannel;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.nio.file.StandardOpenOption;
import java.util.Arrays;
import java.util.Collections;

/** One immutable receipt per finished game. No pack dependency, phone IDs or URLs. */
final class Results {
    private static final String NAME = "[0-9]{13}-[0-9a-f]{24}";
    private static final int PAGE = 10;
    private static final int LIMIT = 32 * 1024;

    private static byte[] read(File file) throws Exception {
        if (!file.isFile() || file.length() > LIMIT)
            throw new Room.Refused("Не удалось прочитать результат");
        return Files.readAllBytes(file.toPath());
    }

    private static void require(boolean valid) throws Room.Refused {
        if (!valid) throw new Room.Refused("Запись в истории повреждена");
    }

    private static int value(JSONArray array, int index, int max) throws Exception {
        Object raw = array.get(index);
        require(raw instanceof Integer && (int) raw >= -1 && (int) raw <= max);
        return (int) raw;
    }

    private static JSONObject checked(JSONObject game) throws Exception {
        String id = game.getString("id");
        require(id.matches(NAME) && (game.optInt("schema") == 1 || game.optInt("schema") == 2)
                && game.getString("pack").matches("[a-z0-9][a-z0-9_-]{0,47}")
                && game.getLong("ended") == Long.parseLong(id.substring(0, 13))
                && game.getInt("revision") > 0 && game.getString("title").length() <= 50);
        int n = game.getInt("count");
        JSONArray teams = game.getJSONArray("teams");
        if(game.getInt("schema")==2){
            JSONArray counted=game.getJSONArray("counted");
            require(n>0 && n<=100 && counted.length()==n && teams.length()>0 && teams.length()<=5);
            for(int i=0;i<teams.length();i++){
                JSONObject team=teams.getJSONObject(i);
                JSONArray points=team.getJSONArray("points");
                require(team.getString("name").length()<=20 && points.length()==n);
                double total=0;
                for(int j=0;j<n;j++){
                    double value=points.getDouble(j);
                    require(Double.isFinite(value));
                    if(counted.getBoolean(j))total+=value;
                }
                require(Math.abs(total-team.getDouble("score"))<0.000001);
            }
            return game;
        }
        require(n > 0 && n <= 30 && teams.length() > 0 && teams.length() <= 5);
        for (int i = 0; i < teams.length(); i++) {
            JSONObject t = teams.getJSONObject(i);
            JSONArray answers = t.getJSONArray("answers"), grades = t.getJSONArray("grades"), points = t.getJSONArray("points");
            require(t.getString("name").length() <= 20 && answers.length() == n && grades.length() == n && points.length() == n);
            int total = 0;
            for (int j = 0; j < n; j++) {
                int a = value(answers, j, 3), grade = value(grades, j, 1), point = value(points, j, 1);
                require(point >= 0 && (grade < 0 || grade == point) && (a >= 0 || grade < 0 && point == 0));
                total += point;
            }
            require(t.get("score") instanceof Integer && total == t.getInt("score"));
        }
        return game;
    }

    // Crash between publishing a receipt and replacing the live snapshot:
    // replay must verify the exact bytes, never overwrite another result.
    static synchronized void archive(File folder, String raw) throws Exception {
        String id = checked(new JSONObject(raw)).getString("id");
        byte[] data = raw.getBytes(StandardCharsets.UTF_8);
        if (!id.matches(NAME) || data.length > LIMIT) throw new Room.Refused("Проверь данные игры");
        Files.createDirectories(folder.toPath());
        File result = new File(folder, id);
        if (!result.exists()) {
            File tmp = new File(folder, "pending");
            try {
                try (FileOutputStream stream = new FileOutputStream(tmp)) {
                    stream.write(data);
                    stream.getFD().sync();
                }
                if (!Arrays.equals(data, read(tmp))) throw new java.io.IOException();
                Files.move(tmp.toPath(), result.toPath(), StandardCopyOption.ATOMIC_MOVE);
            } finally { tmp.delete(); }
        }
        if (!Arrays.equals(data, read(result)))
            throw new Room.Refused("Запись в истории отличается. Итоги сохранены в игре");
        for (File entry : new File[]{folder, folder.getParentFile()}) {
            try (FileChannel dir = FileChannel.open(entry.toPath(), StandardOpenOption.READ)) {
                dir.force(true);
            }
        }
    }

    static synchronized JSONObject receipt(File folder,String id) throws Exception {
        require(id.matches(NAME));
        JSONObject row=checked(new JSONObject(new String(read(new File(folder,id)),StandardCharsets.UTF_8)));
        require(id.equals(row.getString("id")));
        return row;
    }

    private static String activeId(String current) {
        if (current.isEmpty()) return "";
        try { return checked(new JSONObject(current)).getString("id"); }
        catch (Exception unreadable) { return "damaged-live"; }
    }

    static synchronized JSONObject page(File folder, int offset, String current) throws Exception {
        return page(folder,offset,current,false);
    }

    static synchronized JSONObject page(File folder,int offset,String current,boolean includeOrigin) throws Exception {
        String active = activeId(current);
        String[] names = folder.exists() ? folder.list((dir,name) ->
                !name.equals(active) && name.matches(NAME)) : new String[0];
        if (names == null) throw new Room.Refused("История недоступна");
        Arrays.sort(names, Collections.reverseOrder());
        int shift = active.isEmpty() ? 0 : 1;
        int count = names.length + shift;
        if (offset < 0 || offset > count) throw new Room.Refused("Обнови историю");
        JSONArray games = new JSONArray();
        for (int i = offset; i < count && i - offset < PAGE; i++) {
            if (i < shift) {
                try { games.put(checked(new JSONObject(current))); }
                catch (Exception bad) { games.put(new JSONObject().put("id", active).put("damaged", true)); }
                continue;
            }
            String name = names[i - shift];
            try {
                JSONObject result = new JSONObject(new String(read(new File(folder, name)), StandardCharsets.UTF_8));
                require(name.equals(result.optString("id")));
                if(!includeOrigin)result.remove("_origin");
                games.put(checked(result));
            } catch (Exception bad) {
                games.put(new JSONObject().put("id", name).put("damaged", true));
            }
        }
        long bytes = current.getBytes(StandardCharsets.UTF_8).length;
        for (String name : names) bytes += new File(folder, name).length();
        return new JSONObject().put("games", games).put("count", count).put("bytes", bytes)
                .put("offset", offset).put("active", active);
    }
}
