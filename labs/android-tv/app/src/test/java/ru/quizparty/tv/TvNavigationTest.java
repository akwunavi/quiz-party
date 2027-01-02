package ru.quizparty.tv;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Before;
import org.junit.Test;

import static org.junit.Assert.*;

/** The same ordinary round must be safe from a phone, including offline restores. */
public class TvNavigationTest {
    private static class Memory implements Room.Store {
        String json;
        boolean fail;
        public String read() { return json; }
        public void save(String s) throws Exception {
            if (fail) throw new java.io.IOException();
            json = s;
        }
    }

    private final Memory disk = new Memory();
    private final String host = Room.token(), team = Room.token(), other = Room.token();
    private Room room;
    private long time = 25_000;

    private void boot() throws Exception {
        room = new Room("http://tv", disk, () -> time);
    }

    private JSONObject call(String id, String action, Object... fields) throws Exception {
        JSONObject body = new JSONObject().put("action", action);
        for (int i = 0; i < fields.length; i += 2) body.put((String) fields[i], fields[i + 1]);
        return room.call(id, body);
    }

    private JSONObject get(String id) throws Exception { return call(id, "state"); }

    private JSONObject control(String action, Object... fields) throws Exception {
        JSONObject body = new JSONObject().put("action", action).put("rev", get(host).getInt("rev"));
        for (int i = 0; i < fields.length; i += 2) body.put((String) fields[i], fields[i + 1]);
        return room.call(host, body);
    }

    private JSONObject answer(String turn, int index, int previous, int value) throws Exception {
        return call(team, "answer", "index", index, "previous", previous, "choice", value, "turn", turn);
    }

    private JSONObject grade(String name, int index, int value) throws Exception {
        return control("grade", "index", index, "name", name, "value", value);
    }

    @Before public void init() throws Exception {
        boot();
        String code = get(room.screen).getString("link").split("=")[1];
        JSONObject linked = call(host, "pair", "code", code);
        assertEquals(get(room.screen).getString("link"), linked.getString("joinLink"));
        String join = linked.getString("joinLink").split("=")[1];
        call(team, "join", "name", "А", "code", join);
        call(other, "join", "name", "Б", "code", join);
    }

    @Test public void previewIsPrivateAndNavigationPreservesAnswers() throws Exception {
        JSONObject info = get(host);
        assertEquals("Б · Антракт", info.getJSONArray("preview").getJSONObject(0).getString("answer"));
        assertFalse(info.toString().contains(team));
        assertEquals("round_intro", control("intro").getString("phase"));
        for (String id : new String[]{team, room.screen}) {
            JSONObject view = get(id);
            for (String key : new String[]{"text", "options", "correct", "preview", "teamStatus", "joinLink"})
                assertFalse(view.has(key));
            assertThrows(Room.Refused.class, () -> call(id, "jump", "index", 0, "rev", 1));
        }
        String first = control("next").getString("turn");
        assertThrows(Room.Refused.class, () -> call(team, "answer", "index", 0, "previous", -1, "choice", 0));
        answer(first, 0, -1, 1);
        assertFalse(get(other).has("credited"));
        assertFalse(get(room.screen).has("correct"));
        assertFalse(get(team).has("preview"));
        String second = control("repeat").getString("turn");
        assertNotEquals(first, second);
        assertThrows(Room.Refused.class, () -> answer(first, 0, 1, 0));
        assertEquals(1, get(team).getInt("choice"));
        assertEquals("round_intro", control("back").getString("phase"));
        assertEquals(1, control("next").getInt("received"));
        control("close");
        control("next");
        assertEquals(1, get(team).getInt("index"));
        assertEquals("reveal", control("back").getString("phase"));
        assertThrows(Room.Refused.class, () -> control("repeat"));
        assertThrows(Room.Refused.class, () -> answer(second, 0, 1, 3));
        assertEquals("reveal", control("jump", "index", 0).getString("phase"));
        control("intro");
        boot();
        assertEquals("reveal", control("next").getString("phase"));
        assertEquals("question", control("next").getString("phase"));
        assertThrows(Room.Refused.class, () -> control("jump", "index", -1));
        assertThrows(Room.Refused.class, () -> control("jump", "index", 3));
    }

    @Test public void oldSnapshotsKeepAlreadyRevealedQuestionsLocked() throws Exception {
        control("start");
        control("close");
        control("next");
        JSONObject old = new JSONObject(disk.json);
        old.remove("turn");
        old.remove("activeSeconds");
        old.remove("revealed");
        disk.json = old.toString();
        boot();
        answer(get(team).getString("turn"), 1, -1, 2);
        assertEquals("reveal", control("back").getString("phase"));
        assertEquals("question", control("next").getString("phase"));
        assertEquals(2, get(team).getInt("choice"));
    }

    @Test public void clockSettingsApplyOnNextOpeningAndShiftsAreGuarded() throws Exception {
        control("volume", "value", 37);
        assertEquals(37, get(room.screen).getInt("volume"));
        assertFalse(get(team).has("volume"));
        assertThrows(Room.Refused.class, () -> control("volume", "value", 101));
        assertThrows(Room.Refused.class, () -> control("timing", "seconds", 9));
        control("timing", "seconds", 15);
        assertEquals(15000L, control("start").getLong("ms"));
        JSONObject hold = control("timing", "seconds", 40);
        assertEquals(15, hold.getInt("activeSeconds"));
        assertEquals(40, hold.getInt("seconds"));
        assertThrows(Room.Refused.class, () -> control("shift", "delta", 5));
        time += 5000;
        int old = get(host).getInt("rev");
        assertEquals(15000L, control("shift", "delta", 5).getLong("ms"));
        assertThrows(Room.Refused.class, () -> call(host, "shift", "rev", old, "delta", -5));
        assertEquals(10000L, control("shift", "delta", -5).getLong("ms"));
        time += 2000;
        assertThrows(Room.Refused.class, () -> control("shift", "delta", -5));
        control("pause");
        assertThrows(Room.Refused.class, () -> control("shift", "delta", 5));
        control("resume");
        time += 5000;
        assertThrows(Room.Refused.class, () -> control("shift", "delta", 5));
        time += 3000;
        assertEquals("closed", get(host).getString("phase"));
        boot();
        assertEquals(40000L, control("repeat").getLong("ms"));
    }

    @Test public void reviewOverridesAreDurableAtomicAndDoNotChangeReceipts() throws Exception {
        control("intro");
        String turn = control("jump", "index", 2).getString("turn");
        answer(turn, 2, -1, 3);
        assertThrows(Room.Refused.class, () -> grade("А", 2, 1));
        int rev = control("close").getInt("rev");
        assertThrows(Room.Refused.class, () -> grade("Б", 2, 1));
        assertThrows(Room.Refused.class, () -> grade("А", 1, 1));
        assertThrows(Room.Refused.class, () -> grade("А", 2, 2));
        disk.fail = true;
        assertThrows(java.io.IOException.class, () -> grade("А", 2, 1));
        disk.fail = false;
        assertFalse(get(team).getBoolean("credited"));
        JSONObject row = grade("А", 2, 1).getJSONArray("teamStatus").getJSONObject(0);
        assertTrue(row.getBoolean("done"));
        assertEquals(3, row.getInt("choice"));
        assertEquals(1, row.getInt("score"));
        assertEquals(1, row.getInt("grade"));
        assertThrows(Room.Refused.class, () -> call(host, "grade", "rev", rev, "index", 2, "name", "А", "value", 0));
        grade("А", 2, -1);
        assertFalse(get(team).getBoolean("credited"));
        grade("А", 2, 1);
        boot();
        assertTrue(get(team).getBoolean("credited"));
        assertEquals(3, get(team).getInt("choice"));
        assertEquals("question", control("back").getString("phase"));
        assertEquals("reveal", control("jump", "index", 2).getString("phase"));
        assertEquals(1, control("next").getJSONArray("rows").getJSONObject(0).getInt("score"));
        JSONObject fresh = control("again");
        assertFalse(fresh.getJSONArray("preview").getJSONObject(2).getBoolean("revealed"));
        assertEquals(0, fresh.getJSONArray("teamStatus").length());
        assertThrows(Room.Refused.class, () -> get(team));
    }

    @Test public void phoneCanPairAndCancelWithoutAllowingTheOldHostToAdvance() throws Exception {
        control("start");
        time += 4000;
        JSONObject frozen = control("reconnect");
        assertTrue(frozen.getBoolean("pairing"));
        assertTrue(frozen.getBoolean("paused"));
        assertThrows(Room.Refused.class, () -> control("close"));
        assertThrows(Room.Refused.class, () -> call(team, "cancelPair", "rev", frozen.getInt("rev")));
        String old = frozen.getString("link").split("=")[1];
        assertTrue(frozen.getJSONArray("qr").length() > 0);
        assertFalse(get(room.screen).has("link"));
        assertFalse(get(room.screen).has("qr"));
        assertFalse(get(room.screen).getBoolean("pairing"));
        assertFalse(get(team).toString().contains(old));
        assertFalse(control("cancelPair").getBoolean("pairing"));
        String replacement = Room.token();
        assertThrows(Room.Refused.class, () -> call(replacement, "pair", "code", old));
        String code = control("reconnect").getString("link").split("=")[1];
        boot();
        assertEquals(code, get(host).getString("link").split("=")[1]);
        assertFalse(get(room.screen).has("link"));
        time += 40000;
        JSONObject linked = call(replacement, "pair", "code", code);
        assertThrows(Room.Refused.class, () -> get(host));
        assertFalse(linked.has("link"));
        assertFalse(linked.getBoolean("pairing"));
        assertEquals(26000L, call(replacement, "resume", "rev", linked.getInt("rev")).getLong("ms"));
    }

    @Test public void privateLobbyTransferNeverReplacesThePlayersCodeAndCanBeRevokedFromTheTv() throws Exception {
        JSONObject initial = get(room.screen);
        JSONObject mobile = control("reconnect");
        String secret = mobile.getString("link").split("=")[1];
        JSONObject screen = get(room.screen);
        assertEquals(initial.getString("link"), screen.getString("link"));
        assertEquals(initial.getJSONArray("qr").toString(), screen.getJSONArray("qr").toString());
        assertFalse(screen.getBoolean("pairing"));
        assertFalse(screen.toString().contains(secret));
        assertFalse(get(team).has("qr"));
        assertThrows(Room.Refused.class, () -> room.begin(host, mobile.getInt("rev"), false));
        JSONObject backup = call(room.screen, "reconnect");
        assertTrue(backup.getBoolean("pairing"));
        String recovery = backup.getString("link").split("=")[1];
        assertNotEquals(secret, recovery);
        assertTrue(get(host).getBoolean("pairing"));
        assertFalse(get(host).has("qr"));
        assertFalse(get(host).has("link"));
        assertThrows(Room.Refused.class, () -> call(Room.token(), "pair", "code", secret));
        control("cancelPair");
        assertThrows(Room.Refused.class, () -> call(Room.token(), "pair", "code", recovery));
        assertEquals(initial.getString("link"), get(room.screen).getString("link"));
    }

    @Test public void onlyFreshHostStateMayReuseThePreview() throws Exception {
        int rev = get(host).getInt("rev");
        assertFalse(call(host, "state", "knownPreview", rev).has("preview"));
        assertTrue(call(host, "state", "knownPreview", Integer.toString(rev)).has("preview"));
        assertTrue(get(host).has("preview"));
        assertTrue(control("intro", "knownPreview", rev + 1).has("preview"));
        assertTrue(call(host, "state", "knownPreview", rev).has("preview"));
        assertFalse(call(team, "state", "knownPreview", rev).has("preview"));
        assertFalse(call(room.screen, "state", "knownPreview", rev).has("preview"));
    }

    @Test public void repeatOrJumpRevokesPreviouslyOpenedMedia() throws Exception {
        String hash = "b".repeat(64);
        JSONObject q = new JSONObject().put("text", "Вопрос").put("correct", 0)
                .put("options", new JSONArray(new String[]{"А", "Б", "В", "Г"})).put("media", hash);
        JSONObject quiz = new JSONObject().put("format", 1).put("id", "sample").put("revision", 1)
                .put("title", "Раунд").put("seconds", 30).put("questions", new JSONArray().put(q))
                .put("files", new JSONArray().put(new JSONObject().put("hash", hash).put("bytes", 100)
                        .put("mime", "audio/wav")));
        room.begin(host, 0, false);
        try {
            room.select(quiz, "https://ivan-quiz-party.ru/tv-packs/demo/v1/manifest.json");
        } finally { room.release(); }
        control("intro");
        control("next");
        String key = get(room.screen).getJSONObject("media").getString("key");
        control("reconnect");
        assertEquals("loading", call(room.screen, "ready", "key", key).getString("phase"));
        assertFalse(get(room.screen).has("link"));
        control("cancelPair");
        assertEquals("question", call(room.screen, "ready", "key", key).getString("phase"));
        control("repeat");
        assertThrows(Room.Refused.class, () -> room.media(key));
        assertThrows(Room.Refused.class, () -> call(room.screen, "ready", "key", key));
        String next = get(room.screen).getJSONObject("media").getString("key");
        assertNotEquals(key, next);
        call(room.screen, "ready", "key", next);
        control("jump", "index", 0);
        assertThrows(Room.Refused.class, () -> room.media(next));
    }
}
