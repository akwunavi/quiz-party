package ru.quizparty.tv;

import org.json.JSONObject;
import org.junit.Test;
import static org.junit.Assert.*;

public class RoomTest {
    private static class Memory implements Room.Store {
        String json;
        boolean fail;
        public String read() { return json; }
        public void save(String value) throws Exception {
            if (fail) throw new java.io.IOException();
            json = value;
        }
    }

    private final Memory disk = new Memory();
    private long time = 10_000;
    private Room room;
    private String join;
    private final String host = Room.token();
    private final String one = Room.token();
    private final String two = Room.token();

    private void boot() throws Exception {
        room = new Room("http://192.168.0.10:7331", disk, () -> time);
    }

    private JSONObject action(String id, String action, Object... args) throws Exception {
        JSONObject b = new JSONObject().put("action", action);
        for (int i = 0; i < args.length; i += 2) b.put((String) args[i], args[i + 1]);
        return room.call(id, b);
    }

    private void lobby() throws Exception {
        boot();
        String code = action(room.screen, "state").getString("link").split("=")[1];
        action(host, "pair", "code", code);
        assertThrows(Room.Refused.class, () -> action(two, "pair", "code", code));
        join = action(room.screen, "state").getString("link").split("=")[1];
        action(one, "join", "name", "Первая", "code", join);
        assertThrows(Room.Refused.class, () -> action(two, "join", "name", "первая ", "code", join));
        action(two, "join", "name", "Вторая", "code", join);
        action(host, "start", "rev", 0);
    }

    private JSONObject answer(String id, int choice) throws Exception {
        return action(id, "answer", "index", 0, "choice", choice, "previous", -1, "score", 100,
                "turn", action(id, "state").optString("turn"));
    }

    @Test public void privateAnswersAndDurability() throws Exception {
        lobby();
        assertThrows(Room.Refused.class, () -> action(one, "close", "rev", 1));
        assertThrows(Room.Refused.class, () -> action(one, "reconnect"));
        disk.fail = true;
        assertThrows(java.io.IOException.class, () -> answer(one, 1));
        disk.fail = false;
        assertEquals(-1, action(one, "state").getInt("choice"));
        assertEquals(1, answer(one, 1).getInt("choice"));
        answer(one, 1);
        assertThrows(Room.Refused.class, () -> answer(one, 0));
        boot();
        assertEquals(1, action(one, "state").getInt("choice"));
        JSONObject other = action(two, "state");
        assertEquals(-1, other.getInt("choice"));
        for (String field : new String[]{"correct", "rows", "received", "rev", "link", "qr"})
            assertFalse(other.has(field));
        assertFalse(other.toString().contains(one));
        assertEquals(1, action(host, "state").getInt("received"));
        time += 30_000;
        assertThrows(Room.Refused.class, () -> answer(two, 1));
        assertEquals("closed", action(host, "state").getString("phase"));
        assertFalse(action(one, "state").has("correct"));
        assertEquals(1, action(host, "close", "rev", 1).getInt("correct"));
        assertThrows(Room.Refused.class, () -> action(host, "close", "rev", 1));
        action(host, "next", "rev", 2);
        assertThrows(Room.Refused.class, () -> answer(two, 0));
        action(host, "close", "rev", 3);
        action(host, "next", "rev", 4);
        action(host, "close", "rev", 5);
        action(host, "next", "rev", 6);
        boot();
        assertEquals(1, action(host, "state").getJSONArray("rows").getJSONObject(0).getInt("score"));
        action(host, "again", "rev", 7);
        assertThrows(Room.Refused.class, () -> action(one, "join", "code", join, "name", "Первая"));
    }

    @Test public void pauseAndReplacement() throws Exception {
        lobby();
        time += 12_000;
        action(host, "pause", "rev", 1);
        time += 200_000;
        boot();
        assertEquals(18_000, answer(one, 3).getLong("ms"));
        String next = Room.token();
        String code = action(room.screen, "reconnect").getString("link").split("=")[1];
        assertThrows(Room.Refused.class, () -> action(one, "pair", "code", code));
        action(next, "pair", "code", code);
        assertThrows(Room.Refused.class, () -> action(host, "state"));
        action(next, "resume", "rev", 2);
        time += 17_999;
        answer(two, 1);
        time++;
        assertEquals("closed", action(next, "state").getString("phase"));
    }

    @Test public void bootAndLanChanges() throws Exception {
        lobby();
        answer(one, 1);
        String snapshot = disk.json;
        assertThrows(Room.ChangedNetwork.class, () -> new Room("http://192.168.0.2:7331", disk, () -> 5L));
        assertEquals(snapshot, disk.json);
        room = new Room("http://192.168.0.10:7331", disk, new Room.Clock() {
            public long now() { return 7; }
            public String boot() { return "second boot"; }
        });
        assertEquals("closed", action(host, "state").getString("phase"));
        assertEquals(1, action(one, "state").getInt("choice"));
        assertThrows(Room.Refused.class, () -> answer(two, 1));
    }

    @Test public void hiddenDisplayFreezesClockButNotSubmissions() throws Exception {
        lobby();
        time += 2300;
        room.hideDisplay();
        time += 75_000;
        room.hideDisplay();
        assertEquals(27_700, answer(one, 1).getLong("ms"));
        assertTrue(action(host, "state").getBoolean("hidden"));
        assertThrows(Room.Refused.class, () -> action(host, "resume", "rev", 2));
        assertThrows(Room.Refused.class, () -> action(host, "repeat", "rev", 2));
        room.showDisplay();
        assertEquals(27_700, action(host, "resume", "rev", 2).getLong("ms"));
        time += 27_700;
        assertEquals("closed", action(one, "state").getString("phase"));
    }

    @Test public void noSilentReset() {
        disk.json = "invalid";
        assertThrows(Exception.class, this::boot);
        assertEquals("invalid", disk.json);
    }
}
