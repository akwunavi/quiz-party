package ru.quizparty.tv;

import org.json.JSONArray;
import org.json.JSONObject;
import java.util.*;
import static ru.quizparty.tv.PackSpec.check;

/** Validate before activation, including again on cold start. */
final class FullPack {
    static final List<String> MECHANICS = Arrays.asList("standard","test_stop","rebus","jeopardy",
        "stakes_unique","stakes_free","thematic_x2","crossword","sprint","melody","race","blitz",
        "four_pics","anagram","melody_duel","wager","spy","maze");

    static void validate(JSONObject m, Set<String> hashes) throws Exception {
        JSONObject game = m.getJSONObject("game"), decor = m.getJSONObject("decor");
        check(game.getString("id").equals(m.getString("id")) && !"constructor".equals(game.getString("id"))
                && !game.getString("name").trim().isEmpty(), "Проверь название и код пакета");
        check(Arrays.asList("classic","theatre","ny_book","enchanted_forest").contains(game.getString("theme")),
                "Неизвестная тема");
        check(!"paper".equals(game.getJSONObject("settings").optString("play_mode")), "Для этого пакета нужны телефоны");
        JSONArray rounds = game.getJSONArray("rounds"), ids = m.getJSONArray("questions");
        Set<String> used = new HashSet<>(), unique = new HashSet<>();
        check(rounds.length() > 0 && rounds.length() <= 100, "Нужно от 1 до 100 раундов");
        int count = 0;
        for (int i=0;i<rounds.length();i++) {
            JSONObject r = rounds.getJSONObject(i);
            String key = r.getString("mechanic");
            check(MECHANICS.contains(key) && unique.add("r:"+r.getString("id")), "Проверь тип и номер раунда");
            r.getJSONObject("settings");
            r.getJSONArray("title_lines");
            JSONArray list = r.getJSONArray("questions");
            if ("race".equals(key)) check(decor.has("bulldog/pups/race/run.webp"), "Нет декораций гонки");
            if (!Arrays.asList("race","melody","jeopardy").contains(key)) check(list.length()>0, "Пустой раунд");
            for (int j=0;j<list.length();j++) {
                JSONObject q = list.getJSONObject(j);
                check(!q.optBoolean("hidden") && unique.add("q:"+q.getString("id"))
                        && q.getString("id").equals(ids.getString(count++)), "Проверь порядок вопросов");
                q.getJSONObject("answer").getString("mode");
                q.getJSONObject("media");
                q.getJSONObject("service");
            }
        }
        check(count==ids.length() || (count==0 && ids.length()==1 && "board".equals(ids.getString(0))),"Неверный список вопросов");
        for (Iterator<String> it=decor.keys();it.hasNext();) {
            String name=it.next();
            check(name.matches("(bulldog|arena|theatre|ny-book)/[a-zA-Z0-9_./-]{1,140}\\.(png|webp|jpe?g)") && !name.contains(".."),
                    "Неизвестная декорация");
            used.add(decor.getString(name));
        }
        collect(game, used);
        check(hashes.equals(used), "Не совпадают файлы и содержимое квиза");
    }
    private static void collect(Object v, Set<String> used) throws Exception {
        if (v instanceof JSONArray) {
            JSONArray a=(JSONArray)v;
            for(int i=0;i<a.length();i++)collect(a.get(i),used);
        } else if (v instanceof JSONObject) {
            JSONObject obj=(JSONObject)v;
            for(Iterator<String> it=obj.keys();it.hasNext();) {
                String k=it.next();
                check(!k.equals("__proto__")&&!k.equals("prototype")&&!k.equals("constructor"),"Недопустимый ключ");
                collect(obj.get(k),used);
            }
        } else if (v instanceof String) {
            String s=(String)v;
            if (s.length()>64 && s.charAt(64)=='.' && s.matches("[a-f0-9]{64}\\.[a-zA-Z0-9]{2,6}"))
                used.add(s.substring(0,64));
        }
    }
}
