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
