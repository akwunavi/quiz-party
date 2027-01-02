package ru.quizparty.tv;

import org.json.JSONObject;
import org.junit.Test;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.Future;
import java.util.concurrent.TimeUnit;
import static org.junit.Assert.*;

public class RoomTest {
    private static class Memory implements Room.Store {
        String json;
        boolean fail;
        Room.ChangedNetwork approval;
        public Room.ChangedNetwork networkApproval() { return approval; }
        java.io.File history;
        public java.io.File history() { return history; }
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
        assertTrue(action(host, "state").getBoolean("storageProblem"));
        assertFalse(action(one, "state").has("storageProblem"));
        disk.fail = false;
        assertEquals(-1, action(one, "state").getInt("choice"));
        assertEquals(1, answer(one, 1).getInt("choice"));
        assertFalse(action(host, "state").has("storageProblem"));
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

    @Test public void routerReplacementRequiresLocalConfirmationAndIndividualCodes() throws Exception {
        lobby();
        String next = "http://192.168.10.3:7331";
        String oldTurn = answer(one,1).getString("turn");
        disk.approval = assertThrows(Room.ChangedNetwork.class, () -> new Room(next,disk,()->time));
        String oldCode = offer();
        // Another command changed the roster revision since the dialog opened.
        disk.approval = assertThrows(Room.ChangedNetwork.class, () -> new Room(next,disk,()->time));
        assertThrows(Room.ChangedNetwork.class, () -> new Room("http://192.168.10.4:7331",disk,()->time));
        String before = disk.json;
        time += 7000;
        disk.fail = true;
        assertThrows(java.io.IOException.class, () -> new Room(next,disk,()->time));
        assertEquals(before,disk.json);
        disk.fail = false;
        room = new Room(next,disk,()->time);
        disk.approval = null;
        for(String previous:new String[]{host,one,two}) {
            assertThrows(Room.Refused.class,()->action(previous,"state"));
            assertFalse(disk.json.contains(previous));
        }
        assertFalse(disk.json.contains(join));
        assertThrows(Room.Refused.class,()->action(Room.token(),"takeTeam","code",oldCode));
        String link = action(room.screen,"state").getString("link");
        assertTrue(link.startsWith(next+"/#host="));
        String presenter=Room.token(), first=Room.token(), second=Room.token();
        JSONObject setup = action(presenter,"pair","code",link.split("=")[1]);
        assertEquals(2,setup.getJSONArray("awaitingPhones").length());
        assertTrue(setup.getBoolean("paused"));
        assertEquals(23000,setup.getLong("ms"));
        String a = action(presenter,"transfer","rev",setup.getInt("rev"),"name","Первая")
                .getString("link").split("=")[1];
        assertFalse(action(room.screen,"state").toString().contains(a));
        JSONObject restored = action(first,"takeTeam","code",a);
        assertEquals(1,restored.getInt("choice"));
        assertNotEquals(oldTurn,restored.getString("turn"));
        assertFalse(restored.has("awaitingPhones"));
        assertThrows(Room.Refused.class,()->action(first,"answer","index",0,"turn",oldTurn,
                "previous",1,"choice",0));
        assertThrows(Room.Refused.class,()->action(second,"takeTeam","code",a));
        JSONObject current = action(presenter,"state");
        assertEquals("Вторая",current.getJSONArray("awaitingPhones").getString(0));
        String b = action(presenter,"transfer","rev",current.getInt("rev"),"name","Вторая")
                .getString("link").split("=")[1];
        assertNotEquals(a,b);
        assertEquals(-1,action(second,"takeTeam","code",b).getInt("choice"));
        time += 90000;
        current = action(presenter,"state");
        assertFalse(current.has("awaitingPhones"));
        assertEquals(23000,action(presenter,"resume","rev",current.getInt("rev")).getLong("ms"));
    }

    @Test public void publicTeamAndLiveGameSurviveNetworkChange() throws Exception {
        lobby();
        JSONObject state = new JSONObject(disk.json).put("phase","lobby");
        for (int i=0;i<2;i++) state.getJSONArray("teams").getJSONObject(i)
                .put("public","public-"+i).put("color","#4487CC");
        long stamp=System.currentTimeMillis()-90_000;
        JSONObject session=new JSONObject().put("phase","question").put("paused_at",JSONObject.NULL).put("state_rev",4);
        JSONObject data=new JSONObject().put("session",session).put("rev",8)
                .put("answers",new org.json.JSONArray().put(new JSONObject().put("team_id","public-0").put("stake",3)));
        disk.json=state.put("live",new JSONObject().put("id","game").put("seq",3)
                .put("savedAt",stamp-4000).put("recoveredAt",stamp).put("data",data.toString())).toString();
        String next="http://10.23.1.4:7331";
        disk.approval=assertThrows(Room.ChangedNetwork.class,()->new Room(next,disk,()->time));
        room=new Room(next,disk,()->time);
        assertThrows(Room.Refused.class,()->room.authorizeLive(one,"game"));
        assertThrows(Room.Refused.class,()->room.authorizeLive(host,"game"));
        String presenter=Room.token(), captain=Room.token();
        String code=action(room.screen,"state").getString("link").split("=")[1];
        JSONObject setup=action(presenter,"pair","code",code);
        assertEquals("game",setup.getString("live"));
        assertEquals(2,setup.getJSONArray("awaitingPhones").length());
        String offer=action(presenter,"transfer","rev",setup.getInt("rev"),"name","Первая","game","game")
                .getString("link").split("=")[1];
        assertEquals("public-0",action(captain,"takeTeam","code",offer).getJSONObject("team").getString("id"));
        assertEquals("public-0",room.authorizeLive(captain,"game"));
        JSONObject saved=new JSONObject(new JSONObject(disk.json).getJSONObject("live").getString("data"));
        assertEquals(stamp,java.time.Instant.parse(saved.getJSONObject("session").getString("paused_at")).toEpochMilli());
        assertEquals(5,saved.getJSONObject("session").getInt("state_rev"));
        assertEquals(data.getJSONArray("answers").toString(),saved.getJSONArray("answers").toString());
    }

    @Test public void clockDoesNotNeedRendererAndOldPollCannotSwallowNextCommand() throws Exception {
        boot();
        action(host,"pair","code",action(room.screen,"state").getString("link").split("=")[1]);
        action(one,"join","name","Первая","code",action(room.screen,"state").getString("link").split("=")[1]);
        room.begin(host,0,false);
        room.select(new JSONObject().put("format",2).put("id","test").put("revision",1)
                .put("title","Игра").put("seconds",30).put("game",new JSONObject())
                .put("questions",new org.json.JSONArray().put(new JSONObject())),"https://example.invalid");
        room.release();
        String game=action(host,"start","rev",1).getString("live");
        LiveBridge bridge=new LiveBridge(room);
        JSONObject clock=new JSONObject().put("game",game).put("method","GET").put("path","/api/server-now");
        assertThrows(Room.Refused.class,()->bridge.submit(Room.token(),clock));
        assertThrows(Room.Refused.class,()->bridge.submit(host,new JSONObject(clock.toString()).put("game","stale")));
        long before=System.currentTimeMillis();
        long now=bridge.submit(one,clock).getJSONObject("body").getLong("now");
        assertTrue(now>=before && now<=System.currentTimeMillis());
        JSONObject init=new JSONObject().put("game",game).put("open",true);
        String old=bridge.tick(room.screen,init).getString("lease");
        JSONObject previous=new JSONObject().put("game",game).put("lease",old);
        ExecutorService pool=Executors.newFixedThreadPool(2);
        try {
            java.util.concurrent.atomic.AtomicReference<Thread> waiter=new java.util.concurrent.atomic.AtomicReference<>();
            Future<JSONObject> retired=pool.submit(()->{
                waiter.set(Thread.currentThread());
                return bridge.tick(room.screen,previous);
            });
            long end=System.nanoTime()+TimeUnit.SECONDS.toNanos(2);
            while ((waiter.get()==null || waiter.get().getState()!=Thread.State.TIMED_WAITING)
                    && System.nanoTime()<end && !retired.isDone()) Thread.sleep(2);
            String key=bridge.tick(room.screen,init).getString("lease");
            Future<JSONObject> sent=pool.submit(()->bridge.submit(host,
                    new JSONObject().put("game",game).put("method","PATCH").put("path","/api/session")));
            JSONObject poll=new JSONObject().put("game",game).put("lease",key);
            JSONObject task=bridge.tick(room.screen,poll);
            assertTrue(retired.get(2,TimeUnit.SECONDS).optBoolean("stop"));
            assertEquals("PATCH",task.getString("method"));
            bridge.tick(room.screen,poll.put("done",task.getString("id"))
                    .put("result",new JSONObject().put("status",200)));
            assertEquals(200,sent.get(2,TimeUnit.SECONDS).getInt("status"));
        } finally {pool.shutdownNow();}
    }

    @Test public void inFlightActionCannotCommitAfterPresenterTransfer() throws Exception {
        boot();
        action(host,"pair","code",action(room.screen,"state").getString("link").split("=")[1]);
        action(one,"join","name","Первая","code",action(room.screen,"state").getString("link").split("=")[1]);
        // Select a small in-memory web game. No network request is made.
        room.begin(host,0,false);
        room.select(new JSONObject().put("format",2).put("id","test").put("revision",1)
                .put("title","Игра").put("seconds",30).put("game",new JSONObject())
                .put("questions",new org.json.JSONArray().put(new JSONObject())),"https://example.invalid");
        room.release();
        String game=action(host,"start","rev",1).getString("live");
        LiveBridge bridge=new LiveBridge(room);
        JSONObject open=bridge.tick(room.screen,new JSONObject().put("game",game).put("open",true));
        JSONObject poll=new JSONObject().put("game",game).put("lease",open.getString("lease"));
        ExecutorService pool=Executors.newSingleThreadExecutor();
        try {
            Future<JSONObject> sent=pool.submit(()->bridge.submit(host,
                    new JSONObject().put("game",game).put("method","PATCH").put("path","/api/session")));
            JSONObject task=bridge.tick(room.screen,poll);
            for (int i=0;i<3 && task.optBoolean("idle");i++) task=bridge.tick(room.screen,poll);
            assertEquals("host",task.getString("actor"));
            String code=action(room.screen,"reconnect").getString("link").split("=")[1];
            assertThrows(Room.Refused.class,()->action(host,"leaveLive","rev",2,"game",game));
            String newHost=Room.token();
            action(newHost,"pair","code",code);
            String after=disk.json;
            JSONObject forged=new JSONObject().put("session",new JSONObject().put("phase","finale"));
            poll.put("done",task.getString("id")).put("result",new JSONObject().put("status",200))
                    .put("data",forged.toString());
            assertThrows(Room.Refused.class,()->bridge.tick(room.screen,poll));
            assertThrows(ExecutionException.class,()->sent.get(2,TimeUnit.SECONDS));
            assertEquals(after,disk.json);
            assertEquals("host",room.authorizeLive(newHost,game));
            assertThrows(Room.Refused.class,()->room.authorizeLive(host,game));
        } finally { pool.shutdownNow(); }
    }

    private String offer() throws Exception {
        int rev = action(host, "state").getInt("rev");
        return action(host, "transfer", "name", "Первая", "rev", rev).getString("link").split("=")[1];
    }

    @Test public void handoffIsPrivateAtomicAndIdempotent() throws Exception {
        lobby();
        answer(one, 1);
        action(host,"pause","rev",1);
        String code = offer(), fresh = Room.token();
        assertFalse(action(room.screen,"state").toString().contains(code));
        assertFalse(action(two,"state").toString().contains(code));
        for (String id : new String[]{one, two, room.screen, host})
            assertThrows(Room.Refused.class, () -> action(id, "takeTeam", "code", code));
        assertThrows(Room.Refused.class, () -> action(one, "transfer", "name", "Вторая", "rev", 3));
        disk.fail = true;
        assertThrows(java.io.IOException.class, () -> action(fresh, "takeTeam", "code", code));
        disk.fail = false;
        assertEquals(1, action(one, "state").getInt("choice"));
        String turn = action(one, "state").getString("turn");
        time += 12_000;
        JSONObject success = action(fresh, "takeTeam", "code", code);
        assertEquals(1, success.getInt("choice"));
        assertTrue(success.getBoolean("paused"));
        assertEquals(30_000, success.getLong("ms"));
        boot();
        assertEquals("Первая", action(fresh, "takeTeam", "code", code).getString("name"));
        assertThrows(Room.Refused.class, () -> action(Room.token(), "takeTeam", "code", code));
        assertThrows(Room.Refused.class, () -> action(one, "answer", "index", 0, "turn", turn,
                "previous", 1, "choice", 0));
        assertFalse(action(host,"state").has("moving"));
        JSONObject reveal = action(host,"close","rev",4);
        assertEquals(2, reveal.getInt("count"));
        action(host,"grade","rev",5,"index",0,"name","Первая","value",0);
        String next = Room.token();
        JSONObject handoff = action(next,"takeTeam","code",offer());
        assertFalse(handoff.getBoolean("credited"));
        assertEquals(1, handoff.getInt("choice"));
        assertEquals(0, action(host,"state").getJSONArray("teamStatus").getJSONObject(0).getInt("score"));
    }

    @Test public void handoffSurvivesPauseAndPreservesAnExistingPhoneRole() throws Exception {
        lobby();
        String code = offer();
        action(host,"pause","rev",2);
        for (String id : new String[]{one, two, host}) {
            assertThrows(Room.Refused.class, () -> action(Room.token(),"takeTeam","code",code,"previousId",id));
        }
        assertTrue(action(Room.token(),"takeTeam","code",code,"previousId",Room.token()).getBoolean("paused"));
        assertEquals("Вторая", action(two,"state").getString("name"));
    }

    @Test public void handoffCanExpireOrBeCancelledAndDoesNotSurviveHostChanges() throws Exception {
        lobby();
        action(host, "pause", "rev", 1);
        String cancelled = offer();
        action(host,"cancelTransfer","rev",3);
        assertThrows(Room.Refused.class, () -> action(Room.token(),"takeTeam","code",cancelled));
        String expired = offer();
        time += 90_000;
        assertFalse(action(host, "state").has("moving"));
        assertThrows(Room.Refused.class, () -> action(Room.token(),"takeTeam","code",expired));
        String superseded = offer();
        String last = offer();
        assertThrows(Room.Refused.class, () -> action(Room.token(),"takeTeam","code",superseded));
        String replacement = action(room.screen, "reconnect").getString("link").split("=")[1];
        action(Room.token(),"pair","code",replacement);
        assertThrows(Room.Refused.class, () -> action(Room.token(),"takeTeam","code",last));
        assertEquals(2, action(one,"state").getInt("count"));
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

    @Test public void finalAndHistorySurviveFailedResetWithoutDuplicatingOrLeaking() throws Exception {
        disk.history = java.nio.file.Files.createTempDirectory("games").toFile();
        lobby();
        answer(one, 1);
        action(host,"close","rev",1);
        action(host,"grade","rev",2,"index",0,"name","Первая","value",0);
        action(host,"jump","rev",3,"index",2);
        action(host,"close","rev",4);
        action(host,"next","rev",5);
        for (String id : new String[]{room.screen, one, two, Room.token()})
            assertThrows(Room.Refused.class, () -> action(id,"history","offset",0));
        JSONObject game = action(host,"history","offset",0).getJSONArray("games").getJSONObject(0);
        for (String secret : new String[]{host, one, two, join, "mediaKey", "receipt", "correct"})
            assertFalse(game.toString().contains(secret));
        JSONObject first = game.getJSONArray("teams").getJSONObject(0);
        assertEquals(0, first.getInt("score"));
        assertEquals(1, first.getJSONArray("answers").getInt(0));
        assertEquals(-1, first.getJSONArray("answers").getInt(1));
        assertEquals(0, first.getJSONArray("grades").getInt(0));
        disk.fail = true;
        assertThrows(java.io.IOException.class, () -> action(host,"again","rev",6));
        disk.fail = false;
        boot();
        assertEquals("final", action(host, "state").getString("phase"));
        assertEquals(1, action(host,"history","offset",0).getInt("count"));
        action(host,"again","rev",6);
        boot();
        JSONObject page = action(host,"history","offset",0);
        assertEquals(1, page.getInt("count"));
        assertEquals(game.getString("id"), page.getJSONArray("games").getJSONObject(0).getString("id"));
        assertEquals(0, action(host,"state").getInt("count"));
        assertThrows(Room.Refused.class, () -> Results.archive(disk.history,game.put("count",99).toString()));
        assertEquals(3, action(host,"history","offset",0).getJSONArray("games").getJSONObject(0).getInt("count"));
        org.json.JSONArray partial = Results.page(disk.history,0,"{").getJSONArray("games");
        assertEquals(2, partial.length());
        assertTrue(partial.getJSONObject(0).getBoolean("damaged"));
        assertEquals(game.getString("id"), partial.getJSONObject(1).getString("id"));
        java.io.File file = new java.io.File(disk.history, game.getString("id"));
        game.put("count",3);
        first.put("score", 1);
        java.nio.file.Files.write(file.toPath(), game.toString().getBytes(java.nio.charset.StandardCharsets.UTF_8));
        assertTrue(action(host,"history","offset",0).getJSONArray("games").getJSONObject(0).getBoolean("damaged"));
        game.getJSONArray("teams").put(0,JSONObject.NULL);
        java.nio.file.Files.write(file.toPath(), game.toString().getBytes(java.nio.charset.StandardCharsets.UTF_8));
        assertTrue(action(host,"history","offset",0).getJSONArray("games").getJSONObject(0).getBoolean("damaged"));
    }

    @Test public void noSilentReset() {
        disk.json = "invalid";
        assertThrows(Exception.class, this::boot);
        assertEquals("invalid", disk.json);
    }
}
