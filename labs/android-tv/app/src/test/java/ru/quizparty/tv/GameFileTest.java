package ru.quizparty.tv;

import org.json.JSONObject;
import org.junit.Rule;
import org.junit.Test;
import org.junit.rules.TemporaryFolder;

import java.io.File;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;

import static org.junit.Assert.*;

/** Real files, simulated TV power cycles. No network, Android device or cloud. */
public class GameFileTest {
    @Rule public final TemporaryFolder dir = new TemporaryFolder();
    private long time = 10_000;
    private String epoch = "old";
    private final Room.Clock clock = new Room.Clock() {
        public long now() { return time; }
        public String boot() { return epoch; }
    };
    private final String host = Room.token();
    private final String captain = Room.token();
    private GameFile disk;
    private Room room;

    @Test public void coldDisplayUsesRecoveredTimeBeforeStartingWorker() throws Exception {
        start();
        GameFile writer = store();
        JSONObject lobby = new JSONObject(writer.read());
        long stamp = System.currentTimeMillis() - 90_000L;
        JSONObject session = new JSONObject().put("phase","question")
                .put("paused_at",JSONObject.NULL).put("state_rev",4);
        JSONObject data = new JSONObject().put("session",session).put("rev",8);
        JSONObject live = new JSONObject().put("id","game").put("seq",3)
                .put("savedAt",stamp-4000).put("recoveredAt",stamp).put("data",data.toString());
        writer.save(lobby.put("live",live).toString());
        start();
        room.hideDisplay();
        room.showDisplay();
        room.hideDisplay();
        JSONObject after = new JSONObject(store().read()).getJSONObject("live");
        JSONObject paused = new JSONObject(after.getString("data")).getJSONObject("session");
        assertEquals(stamp,java.time.Instant.parse(paused.getString("paused_at")).toEpochMilli());
        assertEquals(5,paused.getInt("state_rev"));
        assertFalse(after.getBoolean("clock"));
    }

    private File path(String name) { return new File(dir.getRoot(), "pilot." + name); }
    private GameFile store() { return new GameFile(dir.getRoot(), clock); }
    private void start() throws Exception {
        disk = store();
        room = new Room("http://192.168.0.10:7331", disk, clock);
        disk.ready();
    }
    private JSONObject call(String id, String action, Object... args) throws Exception {
        JSONObject body = new JSONObject().put("action", action);
        for (int i = 0; i < args.length; i += 2) body.put((String) args[i], args[i + 1]);
        return room.call(id, body);
    }
    private String link() throws Exception {
        return call(room.screen, "state").getString("link").split("=")[1];
    }
    private void game() throws Exception {
        start();
        call(host, "pair", "code", link());
        call(captain, "join", "name", "Сосны", "code", link());
        call(host, "start", "rev", 0);
    }
    private JSONObject answer(int choice) throws Exception {
        return call(captain, "answer", "index", 0, "choice", choice, "previous", -1,
                "turn", call(captain, "state").getString("turn"));
    }
    private void powerCycle() throws Exception {
        epoch += "!";
        time = 12;
        start();
    }

    @Test public void newRouterAfterPowerCutPreservesLastTimerAndPhoneRecovery() throws Exception {
        game();
        answer(1);
        time += 12_345;
        disk.checkpoint();
        epoch = "second";
        time = 12;
        String next = "http://192.168.1.4:7331";
        Room.ChangedNetwork move = assertThrows(Room.ChangedNetwork.class, () -> new Room(next,store(),clock));
        disk = new GameFile(dir.getRoot(),clock,move);
        room = new Room(next,disk,clock);
        disk.ready();
        String presenter = Room.token();
        call(presenter,"pair","code",link());
        // A second restart between host and captain pairing must not revert
        // the change, silently claim any team or consume the frozen clock.
        epoch = "third";
        disk = store();
        room = new Room(next,disk,clock);
        disk.ready();
        JSONObject current = call(presenter,"state");
        assertEquals(17_655L,current.getLong("ms"));
        assertEquals("Сосны",current.getJSONArray("awaitingPhones").getString(0));
        assertThrows(Room.Refused.class, () -> call(host,"state"));
        assertThrows(Room.Refused.class, () -> call(captain,"state"));
        String code = call(presenter,"transfer","rev",current.getInt("rev"),"name","Сосны")
                .getString("link").split("=")[1];
        JSONObject restored = call(Room.token(),"takeTeam","code",code);
        assertEquals(1,restored.getInt("choice"));
        assertTrue(restored.getBoolean("paused"));
        assertFalse(call(presenter,"state").has("awaitingPhones"));
    }

    @Test public void forceStoppedAppDoesNotSpendGameTimeWhileItIsOffline() throws Exception {
        game();
        answer(2);
        time += 6_000;
        disk.checkpoint();
        time += 80_000;
        start();
        assertTrue(call(host,"state").getBoolean("paused"));
        assertEquals(24_000,call(host,"state").getLong("ms"));
        assertEquals(2,call(captain,"state").getInt("choice"));
        time += 80_000;
        start();
        assertEquals(24_000,call(host,"state").getLong("ms"));
    }

    @Test public void activeTimerAndAnswerSurvivePowerLoss() throws Exception {
        game();
        answer(1);
        GameFile old = disk;
        String oldScreen = room.screen;
        time += 12_345;
        disk.checkpoint();
        assertTrue(path("clock").length() <= 56);
        powerCycle();
        assertNotEquals(oldScreen, room.screen);
        JSONObject restored = call(host, "state");
        assertEquals("question", restored.getString("phase"));
        assertTrue(restored.getBoolean("paused"));
        assertEquals(17_655L, restored.getLong("ms"));
        assertEquals(1, call(captain, "state").getInt("choice"));
        assertThrows(IOException.class, old::checkpoint);
        assertThrows(IOException.class, () -> old.save("{}"));
        assertThrows(Room.Refused.class, () -> call(host, "close", "rev", 1));
        time += 500_000;
        assertEquals(17_655L, call(host, "resume", "rev", restored.getInt("rev")).getLong("ms"));
        time += 17_656;
        disk.checkpoint();
        powerCycle();
        assertEquals("closed", call(host, "state").getString("phase"));
        assertEquals(1, call(captain, "state").getInt("choice"));
    }

    @Test public void interruptedWriteNeverAcknowledgesAndBadCopyIsRepaired() throws Exception {
        game();
        assertTrue(path("second").mkdir());
        assertThrows(IOException.class, () -> answer(1));
        assertEquals(-1, call(captain, "state").getInt("choice"));
        start();
        assertEquals(-1, call(captain, "state").getInt("choice"));
        answer(1);
        byte[] frame = Files.readAllBytes(path("json").toPath());
        frame[frame.length - 7] ^= 0x40; // gzip trailer CRC
        Files.write(path("json").toPath(), frame);
        start();
        assertEquals(1, call(captain, "state").getInt("choice"));
        assertArrayEquals(Files.readAllBytes(path("json").toPath()), Files.readAllBytes(path("mirror").toPath()));
        Files.write(path("mirror").toPath(), new byte[]{1});
        start();
        assertEquals(1, call(captain, "state").getInt("choice"));
        Files.write(path("json").toPath(), new byte[]{1});
        Files.write(path("mirror").toPath(), new byte[]{2});
        assertThrows(GameFile.Damaged.class, this::start);
        assertEquals(1, path("json").length());
        assertEquals(1, path("mirror").length());
    }

    @Test public void interruptedReplacementCannotRollBackNewerAnswer() throws Exception {
        game();
        byte[] previous = Files.readAllBytes(path("mirror").toPath());
        answer(2);
        Files.write(path("mirror").toPath(), previous);
        start();
        assertEquals(2, call(captain, "state").getInt("choice"));
        assertArrayEquals(Files.readAllBytes(path("json").toPath()), Files.readAllBytes(path("mirror").toPath()));
    }

    @Test public void missingCountdownFailsClosedAndNoAnswerIsLost() throws Exception {
        game();
        answer(1);
        Files.write(path("clock").toPath(), new byte[]{0});
        powerCycle();
        assertEquals("closed", call(host, "state").getString("phase"));
        assertEquals(1, call(captain, "state").getInt("choice"));
    }

    @Test public void atomicFileMigrationPrefersBackupAndPreservesPause() throws Exception {
        game();
        time += 4_000;
        call(host, "pause", "rev", 1);
        String previous = store().read();
        Files.write(path("json.bak").toPath(), previous.getBytes(StandardCharsets.UTF_8));
        Files.write(path("json").toPath(), new byte[]{'{'});
        Files.delete(path("mirror").toPath());
        powerCycle();
        assertEquals(26_000, call(host, "state").getLong("ms"));
        assertFalse(path("json.bak").exists());
        assertTrue(path("mirror").isFile());
        assertEquals(1, answer(1).getInt("choice"));
    }

    @Test public void liveRecoveryUsesTheLastTickOnlyOnceAndKeepsTheOpaqueState() throws Exception {
        start();
        GameFile writer = store();
        JSONObject lobby = new JSONObject(writer.read());
        JSONObject live = new JSONObject().put("savedAt", 1_000L).put("seq", 7)
                .put("data", "{\"round\":3,\"score\":[0,1]}");
        writer.save(lobby.put("live", live).toString());
        long before = System.currentTimeMillis();
        time += 5_000;
        writer.checkpoint();
        GameFile reload = store();
        JSONObject first = new JSONObject(reload.read());
        reload.ready();
        JSONObject recovered = first.getJSONObject("live");
        assertEquals(live.getString("data"), recovered.getString("data"));
        assertEquals(7, recovered.getInt("seq"));
        long stamp = recovered.getLong("recoveredAt");
        assertTrue(stamp >= before && stamp <= System.currentTimeMillis());
        assertThrows(IOException.class, writer::checkpoint);
        time += 45_000;
        reload.checkpoint();
        GameFile next = store();
        assertEquals(stamp, new JSONObject(next.read()).getJSONObject("live").getLong("recoveredAt"));
        next.ready();
        recovered.remove("recoveredAt");
        recovered.put("seq", 8).put("savedAt", 3_000L);
        next.save(first.toString());
        Files.delete(path("clock").toPath());
        JSONObject fallback = new JSONObject(store().read()).getJSONObject("live");
        assertEquals(3_000L, fallback.getLong("recoveredAt"));
        assertEquals(8, fallback.getInt("seq"));
    }
}
