package ru.quizparty.tv;

import org.json.JSONObject;
import org.json.JSONArray;
import org.junit.Rule;
import org.junit.Test;
import org.junit.rules.TemporaryFolder;

import java.nio.charset.StandardCharsets;
import static org.junit.Assert.*;

public class PackLibraryTest {
    @Rule public TemporaryFolder temp = new TemporaryFolder();

    private static JSONObject quiz() throws Exception {
        return new JSONObject().put("id", "sample").put("revision", 2).put("title", "Лето")
                .put("format", 1).put("seconds", 10).put("files", new JSONArray())
                .put("questions", new JSONArray().put(new JSONObject().put("text", "Какой месяц?")
                        .put("options", new JSONArray(new String[]{"Июнь", "Июль", "Май", "Март"}))
                        .put("correct", 0)));
    }

    private static JSONObject command(String action, int rev) throws Exception {
        return new JSONObject().put("action", action).put("rev", rev);
    }

    @Test public void publisherAndInputLimits() throws Exception {
        RemotePacks source = new RemotePacks();
        source.validate("https://ivan-quiz-party.ru/tv-packs/demo/v1/manifest.json");
        for (String invalid : new String[]{"http://127.0.0.1:17332/manifest.json",
                "https://ivan-quiz-party.ru/tv-packs/../manifest.json",
                "https://ivan-quiz-party.ru/tv-packs/a/manifest.json?file=1",
                "https://ivan-quiz-party.ru.example.com/tv-packs/a/manifest.json",
                "https://user@ivan-quiz-party.ru/tv-packs/a/manifest.json"})
            assertThrows(Room.Refused.class, () -> source.validate(invalid));
        assertThrows(Room.Refused.class, () -> PackSpec.parse("[[[[[[[[[[[]]]]]]]]]]]".getBytes(StandardCharsets.UTF_8)));
        assertThrows(Room.Refused.class, () -> PackSpec.validate(quiz().put("seconds", "30")));
        assertThrows(Room.Refused.class, () -> PackSpec.validate(quiz().put("id", "../a")));
        assertThrows(Room.Refused.class, () -> PackSpec.validate(quiz().put("notes", "hidden")));
    }

    @Test public void mediaRequiresReadyAndNeverRestartsAClockOnRecovery() throws Exception {
        final long[] now = {1000};
        Room.Store disk = new Room.Store() {
            String state;
            public String read() { return state; }
            public void save(String value) { state = value; }
        };
        PackShelf shelf = new PackShelf(temp.newFolder(), () -> 2L << 30);
        Room room = new Room("http://tv", disk, () -> now[0], shelf);
        String host = Room.token(), team = Room.token();
        room.call(host, command("pair", 0).put("code", new JSONObject(disk.read()).getString("pair")));
        room.call(team, command("join", 0).put("code", new JSONObject(disk.read()).getString("join")).put("name", "А"));
        String hash = "a".repeat(64);
        JSONObject pack = quiz();
        pack.getJSONArray("questions").getJSONObject(0).put("media", hash);
        pack.getJSONArray("files").put(new JSONObject().put("hash", hash).put("mime", "video/webm").put("bytes", 100));
        room.begin(host, 0, false);
        try {
            room.select(pack, "https://ivan-quiz-party.ru/tv-packs/demo/v1/manifest.json");
        } finally { room.release(); }
        assertEquals("loading", room.call(host, command("start", 1)).getString("phase"));
        now[0] += 16000;
        JSONObject waiting = room.call(team, command("state", 2));
        for (String field : new String[]{"text", "options", "correct", "media", "source", "remote", "packId"})
            assertFalse(waiting.has(field));
        String key = room.call(room.screen, command("state", 2)).getJSONObject("media").getString("key");
        assertThrows(Room.Refused.class, () -> room.call(team, command("ready", 2).put("key", key)));
        assertEquals(10000L, room.call(room.screen, command("ready", 2).put("key", key)).getLong("ms"));
        now[0] += 3000;
        assertTrue(room.call(room.screen, command("problem", 3).put("key", key)).getBoolean("failed"));
        now[0] += 20000;
        assertEquals(7000L, room.call(team, command("answer", 4).put("index", 0).put("turn", waiting.getString("turn"))
                .put("previous", -1).put("choice", 0)).getLong("ms"));
        room.call(host, command("retry", 4));
        assertThrows(Room.Refused.class, () -> room.call(host, command("resume", 5)));
        assertThrows(Room.Refused.class, () -> room.call(room.screen, command("ready", 5).put("key", key)));
        assertThrows(Room.Refused.class, () -> room.media(key));
        String fresh = room.call(room.screen, command("state", 5)).getJSONObject("media").getString("key");
        assertTrue(room.call(room.screen, command("ready", 5).put("key", fresh)).getBoolean("paused"));
        room.call(host, command("resume", 6));
        now[0] += 1000;
        assertTrue(room.call(room.screen, command("reconnect", 7)).getBoolean("paused"));
        assertThrows(Room.Refused.class, () -> room.call(host, command("resume", 8)));
        room.call(room.screen, command("cancelPair", 8));
        assertEquals(6000L, room.call(host, command("resume", 8)).getLong("ms"));
        now[0] += 1500;
        Room restored = new Room("http://tv", disk, () -> now[0], shelf);
        JSONObject still = restored.call(team, command("state", 0));
        assertTrue(still.getBoolean("paused"));
        assertTrue(still.getBoolean("recovering"));
        assertEquals(0, still.getInt("choice"));
        assertEquals(4500L, still.getLong("ms"));
        JSONObject screen = restored.call(restored.screen, command("state", 0));
        String oldKey = screen.getJSONObject("media").getString("key");
        JSONObject ready = restored.call(restored.screen, command("ready", 0).put("key", oldKey));
        restored.call(host, command("resume", ready.getInt("rev")));
        now[0] += 500;
        restored.background();
        now[0] += 4000;
        JSONObject warm = restored.call(restored.screen, command("state", 0));
        assertEquals(oldKey, warm.getJSONObject("media").getString("key"));
        assertTrue(warm.getBoolean("paused") && !warm.getBoolean("recovering"));
        assertEquals(4000L, warm.getLong("ms"));
        restored.showDisplay();
        restored.call(host, command("resume", warm.getInt("rev")));
        restored.displayLost();
        now[0] += 12000;
        restored.displayLost();
        assertThrows(Room.Refused.class, () -> restored.media(oldKey));
        JSONObject paused = restored.call(team, command("state", 0));
        assertEquals(4000L, paused.getLong("ms"));
        assertTrue(paused.getBoolean("paused") && paused.getBoolean("recovering"));
    }

    @Test public void onlyHostCanInstallAndNoEditsAfterStart() throws Exception {
        PackShelf shelf = new PackShelf(temp.newFolder(), () -> 2L << 30);
        Room.Store disk = new Room.Store() {
            String state;
            public String read() { return state; }
            public void save(String value) { state = value; }
        };
        Room room = new Room("http://tv", disk, () -> 1000, shelf);
        PackLibrary lib = new PackLibrary(room, shelf, new RemotePacks(), (file, type) -> true);
        String user = Room.token(), team = Room.token();
        room.call(user, command("pair", 0).put("code", new JSONObject(disk.read()).getString("pair")));
        room.call(team, command("join", 0).put("code", new JSONObject(disk.read()).getString("join")).put("name", "А"));
        JSONObject plan = command("plan", 0).put("manifest", quiz());
        assertThrows(Room.Refused.class, () -> lib.call(team, plan));
        assertThrows(Room.Refused.class, () -> lib.call(room.screen, plan));
        String old = lib.call(user, plan).getString("ticket");
        String nonce = lib.call(user, plan).getString("ticket");
        assertThrows(Room.Refused.class, () -> lib.call(user, command("commit", 0).put("ticket", old)));
        assertThrows(Room.Refused.class, () -> lib.call(user, command("online", 0).put("ticket", nonce)));
        lib.call(user, command("commit", 0).put("ticket", nonce));
        lib.call(user, command("select", 0).put("id", "sample").put("revision", 2));
        assertThrows(Room.Refused.class, () -> lib.call(user, command("remove", 1).put("id", "sample").put("revision", 2)));
        JSONObject check = command("verify", 1).put("id","sample").put("revision",2);
        assertThrows(Room.Refused.class, () -> lib.call(team, check));
        assertEquals(0, lib.call(user, check).getInt("files"));
        JSONObject first = room.call(user, command("start", 1));
        assertEquals(10000L, first.getLong("ms"));
        assertThrows(Room.Refused.class, () -> lib.call(user, command("plan", 2).put("manifest", quiz())));
        Room restored = new Room("http://tv", disk, () -> 2000, shelf);
        JSONObject state = restored.call(team, command("state", 2));
        assertEquals("Лето", state.getString("packTitle"));
        assertFalse(state.has("correct"));
        assertEquals(9000L, state.getLong("ms"));
    }
}
