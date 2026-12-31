package ru.quizparty.tv;

import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import org.json.JSONArray;
import org.json.JSONObject;

import java.security.SecureRandom;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/** Single-room pilot. Only this process holds the question key and clock. */
final class Room {
    interface Store {
        String read() throws Exception;
        // Set only by a physical confirmation in the Android activity.
        default ChangedNetwork networkApproval() { return null; }
        default java.io.File history() { return null; }
        void save(String json) throws Exception;
    }
    interface Clock {
        long now();
        default String boot() { return "fixture"; }
    }
    static final class ChangedNetwork extends Exception {
        final String expected, next;
        private final String joining;
        private final int revision;
        ChangedNetwork(JSONObject state, String origin) throws Exception {
            expected = state.getString("origin");
            next = origin;
            joining = state.getString("join");
            revision = state.getInt("rev");
        }
        boolean approves(JSONObject state, String origin) throws Exception {
            return next.equals(origin) && expected.equals(state.getString("origin"))
                    && joining.equals(state.getString("join")) && revision == state.getInt("rev");
        }
    }
    static final class Refused extends Exception {
        Refused(String reason) { super(reason); }
    }

    private static final String[] TEXT = {
        "Как называется короткий перерыв между действиями спектакля?",
        "Какая планета совершает оборот вокруг Солнца быстрее остальных?",
        "Что объединяет рояль, арфу и скрипку?"
    };
    private static final String[][] OPTIONS = {
        {"Пролог", "Антракт", "Бенефис", "Эпилог"},
        {"Венера", "Земля", "Меркурий", "Марс"},
        {"Струны", "Клавиши", "Смычок", "Педали"}
    };
    private static final int[] KEY = {1, 2, 0};
    private static JSONObject demo() throws Exception {
        JSONArray qs = new JSONArray();
        for (int i = 0; i < TEXT.length; i++) qs.put(new JSONObject().put("text", TEXT[i])
                .put("options", new JSONArray(OPTIONS[i])).put("correct", KEY[i]));
        return new JSONObject().put("id", "demo").put("revision", 1).put("title", "Разминка")
                .put("seconds", 30).put("questions", qs).put("files", new JSONArray());
    }

    private JSONObject pack;
    private String source = "";
    private boolean modifying;
    private boolean hidden;
    private int liveEpoch;
    synchronized int liveEpoch() { return liveEpoch; }
    synchronized boolean hidden() { return hidden; }
    synchronized boolean liveBlocked() { return hidden || !state.optString("pair").isEmpty(); }

    private void suspendLive() throws Exception {
        if (!state.has("live")) return;
        // The WebView can be suspended before its JS receives visibilitychange.
        // Freeze at the system callback and fence all work from the previous epoch.
        liveEpoch++;
        JSONObject draft=new JSONObject(state.toString());
        if(freezeDraft(draft.getJSONObject("live"))){
            commit(draft.toString());
            state=draft;
        }
    }

    private static boolean freezeDraft(JSONObject live) throws Exception {
        if(!live.has("data"))return false;
        JSONObject data=new JSONObject(live.getString("data")), game=data.getJSONObject("session");
        if (!game.isNull("paused_at")||"finale".equals(game.optString("phase"))||"lobby".equals(game.optString("phase")))return false;
        // Android calls displayLost before the new WebView boots. A cold
        // start must freeze at the durable clock mark, not at power-on.
        long wall=System.currentTimeMillis();
        long at=Math.min(wall,Math.max(live.getLong("savedAt"),live.optLong("recoveredAt",wall)));
        String now=java.time.Instant.ofEpochMilli(at).toString();
        game.put("paused_at",now).put("updated_at",now).put("state_rev",game.getLong("state_rev")+1);
        data.put("rev",data.getLong("rev")+1);
        updateLive(live,data.toString(),game);
        return true;
    }

    synchronized void background() throws Exception {
        hidden = true;
        if(state.has("live")){suspendLive();return;}
        long now = clock.now();
        if ("question".equals(phase(state, now)) && state.getLong("paused") == 0) {
            // The same live WebView will resume the same media element.
            JSONObject draft = new JSONObject(state.toString());
            draft.put("paused", remaining(state, now)).put("rev", state.getInt("rev") + 1);
            commit(draft.toString());
            state = draft;
        } else if ("loading".equals(state.getString("phase"))) hideDisplay();
    }

    synchronized void hideDisplay() throws Exception {
        hidden = true;
        if(state.has("live")){suspendLive();return;}
        if ("loading".equals(state.getString("phase")) && !state.optBoolean("pauseOnReady")) {
            JSONObject draft = new JSONObject(state.toString());
            draft.put("pauseOnReady", true).put("rev", state.getInt("rev") + 1);
            commit(draft.toString());
            state = draft;
        } else displayLost();
    }
    synchronized void showDisplay() { hidden = false; }
    private final PackShelf shelf;

    private boolean full() { return pack.optInt("format")==2; }
    private JSONArray questions() throws Exception { return pack.getJSONArray("questions"); }

    synchronized void begin(String id, int rev, boolean allowScreen) throws Exception {
        require(id != null && !id.isEmpty() && (state.getString("host").equals(id)
                || (allowScreen && screen.equals(id))), "Нужен пульт ведущего");
        require(screen.equals(id) || state.getString("pair").isEmpty(), "Сначала вернись к игре");
        require(!state.has("live") && !modifying && "lobby".equals(state.getString("phase")) && rev == state.getInt("rev"),
                "Библиотека доступна только в лобби. Обнови список");
        modifying = true;
    }

    synchronized void release() { modifying = false; }

    synchronized String selected() throws Exception { return pack.getString("id"); }

    synchronized boolean local(String id) throws Exception { return source.isEmpty() && selected().equals(id); }

    synchronized JSONObject catalog() throws Exception {
        JSONObject demo = demo();
        JSONArray items = new JSONArray().put(new JSONObject().put("id", "demo").put("revision", 1)
                .put("title", demo.getString("title")).put("count", TEXT.length).put("bytes", 0).put("reclaim", 0));
        JSONArray local = shelf.list();
        for (int i = 0; i < local.length(); i++) items.put(local.getJSONObject(i));
        return new JSONObject().put("selected", selected()).put("online", !source.isEmpty())
                .put("title", pack.getString("title")).put("items", items)
                .put("damaged", shelf.damaged()).put("free", shelf.free()).put("reserve", PackShelf.RESERVE);
    }

    synchronized void select(JSONObject next, String url) throws Exception {
        select(next,url,"");
    }

    synchronized void select(JSONObject next,String url,String origin) throws Exception {
        require(modifying, "Сначала открой библиотеку");
        if (next == null) next = demo();
        JSONObject draft = new JSONObject(state.toString());
        draft.remove("seconds");
        draft.remove("activeSeconds");
        draft.put("libraryOrigin",origin);
        draft.put("selected", next.getString("id")).put("edition", next.getInt("revision"))
                .put("source", url).put("remote", url.isEmpty() ? null : next).put("rev", state.getInt("rev") + 1);
        commit(draft.toString());
        state = draft;
        source = url;
        pack = next;
    }

    synchronized boolean liveMatch(String game) {
        return state.has("live") && !game.isEmpty() && game.equals(state.optJSONObject("live").optString("id"));
    }
    synchronized String authorizeLive(String user, String game) throws Exception {
        require(liveMatch(game),"Игра сменилась");
        if(screen.equals(user))return "screen";
        require(user!=null && !user.isEmpty(),"Войди по QR-коду");
        if(user.equals(state.getString("host")))return "host";
        JSONObject team=member(state.getJSONArray("teams"),user);
        require(team!=null,"Проверь подключение команды");
        return team.getString("public");
    }
    private static JSONObject liveTeam(JSONObject team,String game) throws Exception {
        return new JSONObject().put("id",team.getString("public")).put("name",team.getString("name"))
                .put("game_id",game).put("color",team.getString("color")).put("icon",JSONObject.NULL);
    }
    synchronized JSONObject bootstrap(String game) throws Exception {
        require(liveMatch(game),"Игра сменилась");
        JSONArray teams=state.getJSONArray("teams"), list=new JSONArray();
        for(int i=0;i<teams.length();i++)list.put(liveTeam(teams.getJSONObject(i),game));
        return new JSONObject().put("live",state.getJSONObject("live")).put("teams",list)
                .put("pack",pack.getJSONObject("game"));
    }
    synchronized void persistLive(String game,String data) throws Exception {
        require(liveMatch(game)&&data.length()<=4*1024*1024,"Не удалось сохранить игру");
        JSONObject draft=new JSONObject(state.toString()), live=draft.getJSONObject("live");
        updateLive(live,data,new JSONObject(data).getJSONObject("session"));
        commit(draft.toString());
        state=draft;
    }

    private static void updateLive(JSONObject live,String data,JSONObject session) throws Exception {
        String phase=session.getString("phase");
        boolean active=session.isNull("paused_at") && !phase.equals("round_intro")
                && !phase.equals("lobby") && !phase.equals("scoreboard") && !phase.equals("finale");
        live.put("seq",live.getInt("seq")+1).put("data",data).put("clock",active)
                .put("savedAt",System.currentTimeMillis());
        live.remove("recoveredAt");
    }
    synchronized JSONObject liveMedia(String path,boolean decoration) throws Exception {
        require(state.has("live"),"Игра завершена");
        String hash=decoration?pack.getJSONObject("decor").optString(path):path.split("[.]",2)[0];
        require(hash.matches("[a-f0-9]{64}"),"Файл недоступен");
        return new JSONObject(PackSpec.find(pack,hash).toString()).put("source",source);
    }
    // The random resource URL appears only in the TV projection, and expires
    // with this turn. No endpoint enumerates future media or answer keys.
    synchronized JSONObject media(String key) throws Exception {
        String p = phase(state, clock.now());
        require(!key.isEmpty() && key.equals(state.optString("mediaKey")) &&
                (p.equals("loading") || p.equals("question")), "Файл недоступен");
        String hash = questions().getJSONObject(state.getInt("index")).getString("media");
        return new JSONObject(PackSpec.find(pack, hash).toString()).put("source", source);
    }
    private static final SecureRandom RANDOM = new SecureRandom();

    static String token() {
        byte[] raw = new byte[24];
        RANDOM.nextBytes(raw);
        String digits = "0123456789abcdef";
        StringBuilder text = new StringBuilder();
        for (byte b : raw) text.append(digits.charAt((b & 255) >> 4)).append(digits.charAt(b & 15));
        return text.toString();
    }

    private final Store disk;
    private boolean storageProblem;
    synchronized boolean storageProblem() { return storageProblem; }

    private void commit(String next) throws Exception {
        try {
            disk.save(next);
            storageProblem = false;
        } catch (Exception failed) {
            storageProblem = true;
            throw failed;
        }
    }
    private final Clock clock;
    private final String origin;
    final String screen = token();
    private JSONObject state;
    private String playback;
    private static final class Qr {
        String link;
        JSONArray matrix;
        void add(JSONObject out, String url) throws Exception {
            if (!url.equals(link)) {
                matrix = encode(url);
                link = url;
            }
            out.put("link", url).put("qr", matrix);
        }
    }
    private final Qr screenCode = new Qr(), phoneCode = new Qr();

    Room(String origin, Store disk, Clock clock) throws Exception {
        this(origin, disk, clock, null);
    }

    Room(String origin, Store disk, Clock clock, PackShelf shelf) throws Exception {
        this.shelf = shelf;
        pack = demo();
        this.origin = origin;
        this.disk = disk;
        this.clock = clock;
        String old = disk.read();
        if (old == null) {
            state = fresh();
            commit(state.toString());
        } else {
            state = new JSONObject(old);
            source = state.optString("source", "");
            String selected = state.optString("selected", "demo");
            if (!"demo".equals(selected)) {
                pack = source.isEmpty() ? shelf.get(selected) : state.getJSONObject("remote");
                PackSpec.validate(pack);
                require(pack.getString("id").equals(selected) &&
                        pack.getInt("revision") == state.getInt("edition"), "Не найдена версия квиза");
            }
            // Never replace an unreadable game with a blank one.
            if (state.getInt("format") != 1 || state.getInt("index") < 0 ||
                    state.getInt("index") >= questions().length()) throw new IllegalStateException("Snapshot format");
            state.getJSONArray("teams");
            state.getString("pair");
            state.getString("join");
            state.getString("host");
            state.getString("phase");
            state.getInt("rev");
            state.getLong("deadline");
            state.getLong("paused");
            // The original pilot could only play questions in order. Preserve
            // those reveals when opening its snapshot on the new navigator.
            if (!state.has("revealed")) {
                JSONArray shown = new JSONArray();
                int count = state.getInt("index");
                if ("reveal".equals(state.getString("phase")) || "final".equals(state.getString("phase"))) count++;
                for (int j = 0; j < count; j++) shown.put(true);
                state.put("revealed", shown);
                if ("question".equals(state.getString("phase")) || "loading".equals(state.getString("phase")))
                    state.put("turn", token()).put("activeSeconds", pack.getInt("seconds"));
            }
            state.getJSONArray("revealed");
            if ("final".equals(state.getString("phase")) && !state.has("result")) {
                state.put("result", result(state).toString());
                commit(state.toString());
            }
            if (state.has("origin") && !origin.equals(state.getString("origin"))) {
                ChangedNetwork approval = disk.networkApproval();
                if (state.getJSONArray("teams").length() > 0 &&
                        (approval == null || !approval.approves(state,origin)))
                    throw new ChangedNetwork(state,origin);
                relocate();
            }
            if ("question".equals(state.getString("phase")) && state.getLong("paused") == 0
                    && !clock.boot().equals(state.optString("boot"))) {
                state.put("phase", "closed").put("deadline", 0L).put("rev", state.getInt("rev") + 1);
                commit(state.toString());
            } else if ("question".equals(phase(state, clock.now())) &&
                    questions().getJSONObject(state.getInt("index")).has("media")) {
                displayLost();
            }
        }
    }

    // Browser credentials belong to one origin. Commit the new origin, frozen
    // turn and invalidation of every old capability as a single transaction.
    // Stable public team UUIDs, answer sheets, hidden bids and results survive.
    private void relocate() throws Exception {
        JSONObject next = new JSONObject(state.toString());
        String current = phase(next, clock.now());
        if (next.has("live")) freezeDraft(next.getJSONObject("live"));
        else if ("question".equals(current) && next.getLong("paused") == 0) {
            if (clock.boot().equals(next.optString("boot"))) {
                long left = remaining(next,clock.now());
                if (left > 0) next.put("paused",left);
                else next.put("phase","closed").put("deadline",0L);
            } else next.put("phase","closed").put("deadline",0L);
        } else if ("loading".equals(current)) next.put("pauseOnReady",true);
        if (!next.optString("turn").isEmpty()) next.put("turn",token());
        if (!next.optString("mediaKey").isEmpty()) {
            next.put("mediaKey",token());
            if ("question".equals(current)) next.put("recovering",true);
        }
        next.remove("move");
        next.remove("privatePair");
        next.put("origin",origin).put("host","").put("pair",token()).put("join",token())
                .put("rev",next.getInt("rev")+1);
        JSONArray teams = next.getJSONArray("teams");
        for (int i=0;i<teams.length();i++) {
            JSONObject t = teams.getJSONObject(i);
            t.put("id",token()).put("awaitingPhone",true);
            t.remove("receipt");
        }
        commit(next.toString());
        state=next;
    }

    // Renderer death can leave the LAN server alive. Freeze immediately,
    // revoking the old media capability before a replacement WebView opens.
    synchronized void displayLost() throws Exception {
        long now = clock.now();
        if (!"question".equals(phase(state, now))) return;
        boolean media = questions().getJSONObject(state.getInt("index")).has("media");
        if (state.getLong("paused") > 0 && (!media || state.optBoolean("recovering"))) return;
        JSONObject draft = new JSONObject(state.toString());
        draft.put("paused", remaining(state, now)).put("rev", state.getInt("rev") + 1);
        if (media) draft.put("recovering", true).put("mediaKey", token()).put("failed", false);
        commit(draft.toString());
        state = draft;
    }

    private static JSONObject fresh() throws Exception {
        return new JSONObject().put("format", 1).put("pair", token()).put("join", token())
                .put("host", "").put("teams", new JSONArray()).put("rev", 0).put("index", 0)
                .put("phase", "lobby").put("deadline", 0L).put("paused", 0L)
                .put("revealed", new JSONArray());
    }

    private static void require(boolean valid, String message) throws Refused {
        if (!valid) throw new Refused(message);
    }

    private static int integer(JSONObject body, String key) throws Refused {
        Object value = body.opt(key);
        require(value instanceof Integer, "Ожидается целое число");
        return (Integer) value;
    }

    private static JSONObject member(JSONArray teams, String id) throws Exception {
        for (int i = 0; i < teams.length(); i++) {
            JSONObject t = teams.getJSONObject(i);
            if (t.getString("id").equals(id)) return t;
        }
        return null;
    }

    // Only the paired host can issue a short-lived, single-team invitation.
    // Invalidate it on any navigation, host change, reboot or new invitation.
    private JSONObject invitation(JSONObject s, long now) throws Exception {
        JSONObject offer = s.optJSONObject("move");
        if (offer == null || !s.getString("pair").isEmpty()
                || !clock.boot().equals(offer.optString("boot"))
                || s.getInt("rev") != offer.optInt("rev")
                || now >= offer.optLong("until") || now < offer.optLong("until") - 90_000L)
            return null;
        return offer;
    }

    private static long remaining(JSONObject s, long now) throws Exception {
        long frozen = s.getLong("paused");
        return frozen > 0 ? frozen : Math.max(0, s.getLong("deadline") - now);
    }

    private static String phase(JSONObject s, long now) throws Exception {
        String p = s.getString("phase");
        return p.equals("question") && remaining(s, now) == 0 ? "closed" : p;
    }

    // One monitor covers the preconditions, mutation and durable commit. State reads
    // and team submissions don't advance the host's revision.
    synchronized JSONObject call(String id, JSONObject body) throws Exception {
        long now = clock.now();
        require(id.matches("[a-f0-9]{48}"), "Подключись по QR-коду");
        String action = body.getString("action");
        if (action.equals("history")) {
            String p = phase(state, now);
            require(id.equals(state.getString("host")) && state.getString("pair").isEmpty()
                    && (p.equals("lobby") || p.equals("final")) && disk.history() != null,
                    "История доступна ведущему в лобби и после игры");
            return Results.page(disk.history(), integer(body,"offset"), state.optString("result", ""));
        }
        // Backgrounded TV: keep accepting answers, never start a timer off screen.
        if (hidden && !action.equals("state") && !action.equals("answer") && !action.equals("join")
                && !action.equals("pair") && !action.equals("reconnect") && !action.equals("cancelPair")
                && !action.equals("takeTeam") && !action.equals("cancelTransfer"))
            throw new Refused("Верни игру на экран ТВ");
        if (action.equals("playing")) {
            require(screen.equals(id) && !state.optString("mediaKey").isEmpty()
                    && state.getString("mediaKey").equals(body.getString("key"))
                    && "question".equals(phase(state, now)), "Вопрос уже сменился");
            playback = body.getString("key");
        } else if (action.equals("ready") && screen.equals(id) && state.optBoolean("privatePair")
                && "loading".equals(state.getString("phase")) && !state.optBoolean("failed")
                && state.getString("mediaKey").equals(body.opt("key"))) {
            // The screen still shows loading while the host transfers privately.
            // Its next poll will acknowledge readiness again after pairing.
            return view(id, now, false);
        } else if (!action.equals("state")) {
            require(!modifying || action.equals("join"), "Дождись завершения работы с пакетом");
            JSONObject draft = new JSONObject(state.toString());
            JSONObject existing = invitation(state, now);
            change(draft, id, action, body, now);
            // The operator may need to stop the clock while the captain
            // scans the QR. Media readiness is not a new question, either.
            if (existing != null && (action.equals("pause") || action.equals("ready") || action.equals("problem")))
                draft.getJSONObject("move").put("rev", draft.getInt("rev"));
            commit(draft.toString());
            state = draft;
        }
        boolean cached = action.equals("state") &&
                Integer.valueOf(state.getInt("rev")).equals(body.opt("knownPreview"));
        return view(id, now, !cached);
    }

    private void change(JSONObject s, String id, String action, JSONObject b, long now) throws Exception {
        JSONArray teams = s.getJSONArray("teams");
        JSONObject team = member(teams, id);
        String p = phase(s, now);
        int q = s.getInt("index");
        boolean host = id.equals(s.getString("host"));
        if (action.equals("pair")) {
            if (host) return; // lost response to our own request
            require(!id.equals(screen) && team == null && s.getString("pair").length() > 0
                    && s.getString("pair").equals(b.getString("code")), "Код уже использован");
            s.remove("move");
            s.put("origin",origin).put("host", id).put("pair", "").remove("privatePair");
            return;
        }
        if (action.equals("reconnect") || action.equals("cancelPair")) {
            require(screen.equals(id) || host, "Нужен пульт ведущего");
            int rev = s.getInt("rev");
            if (host) require(integer(b, "rev") == rev, "Игра уже перешла дальше");
            boolean freeze = false;
            if (action.equals("reconnect")) {
                // Physical recovery revokes a lost phone's transfer code.
                require(s.getString("pair").isEmpty() || (screen.equals(id) && s.optBoolean("privatePair")),
                        "Код уже на экране");
                freeze = p.equals("question") && s.getLong("paused") == 0;
                if (freeze) s.put("paused", remaining(s, now));
                if(s.has("live") && freezeDraft(s.getJSONObject("live"))){
                    liveEpoch++;
                    freeze=true;
                }
                // The old host stays connected until the replacement actually pairs.
                s.put("pair", token()).put("privatePair", host);
            } else {
                require(!s.getString("host").isEmpty() && !s.getString("pair").isEmpty(), "Код уже скрыт");
                s.put("pair", "").remove("privatePair");
            }
            s.remove("move");
            if (host || freeze) s.put("rev", rev + 1);
            return;
        }
        if (action.equals("takeTeam")) {
            String code = b.optString("code");
            // If the reply was lost only the same new phone can retry.
            if (team != null && !code.isEmpty() && code.equals(team.optString("receipt"))) return;
            String previous = b.optString("previousId", "");
            require(previous.isEmpty() || (!previous.equals(s.getString("host")) &&
                    member(teams, previous) == null), "Этот телефон уже в игре. Возьми другой телефон");
            JSONObject offer = invitation(s, now);
            require(!host && !screen.equals(id) && team == null && offer != null &&
                    offer.getString("code").equals(code), "Попроси у ведущего новый QR-код");
            JSONObject target = member(teams, offer.getString("from"));
            require(target != null, "Команда не найдена");
            target.put("id", id).put("receipt", code).remove("awaitingPhone");
            s.remove("move");
            s.put("rev", s.getInt("rev") + 1);
            return;
        }
        if (action.equals("leaveLive")) {
            require(host && !liveBlocked() && liveMatch(b.optString("game")) && integer(b,"rev")==s.getInt("rev"),"Игра сменилась");
            JSONObject live=s.getJSONObject("live");
            if(live.has("data")){
                JSONObject data=new JSONObject(live.getString("data"));
                if(b.has("expected"))require(data.getJSONObject("session").getLong("state_rev")==b.getLong("expected"),
                        "Ход игры изменился");
                if(data.has("result") && disk.history()!=null){
                    JSONObject result=data.getJSONObject("result");
                    result.put("id",result.getLong("ended")+"-"+live.getString("id").replace("-","").substring(0,24))
                          .put("schema",2).put("title",pack.getString("title")).put("pack",selected()).put("revision",pack.getInt("revision"));
                    result.remove("_origin");
                    String scope=s.optString("libraryOrigin","");
                    if(!scope.isEmpty())result.put("_origin",scope);
                    Results.archive(disk.history(),result.toString());
                }
            }
            s.remove("live");
            s.remove("move");
            s.put("join",token()).put("teams",new JSONArray()).put("rev",s.getInt("rev")+1);
            return;
        }
        require(!s.has("live") || action.equals("transfer") || action.equals("cancelTransfer"),"Игра уже началась");
        if(s.has("live"))require(liveMatch(b.optString("game")),"Игра сменилась");
        if (action.equals("join")) {
            require(!host && !screen.equals(id) && s.getString("join").equals(b.getString("code")),
                    "Открой QR-код этой игры");
            if (team != null) return;
            require(p.equals("lobby"), "Регистрация завершена");
            require(teams.length() < 5, "Уже пять команд");
            String name = b.getString("name").trim().replaceAll("\\s+", " ");
            require(!name.isEmpty() && name.length() <= 20 && !name.matches(".*[\\p{Cc}\\p{Cf}].*"),
                    "Введи название до 20 символов");
            for (int i = 0; i < teams.length(); i++)
                require(!teams.getJSONObject(i).getString("name").equalsIgnoreCase(name), "Название занято");
            s.put("origin", origin);
            teams.put(new JSONObject().put("name", name).put("id", id).put("answers", new JSONArray()));
            return;
        }
        if (action.equals("answer")) {
            require(team != null, "Нужна команда");
            require(p.equals("question") && integer(b, "index") == q, "Приём ответов закрыт");
            require(!s.optString("turn").isEmpty() && s.getString("turn").equals(b.opt("turn")),
                    "Вопрос уже сменился");
            int choice = integer(b, "choice");
            require(choice >= 0 && choice < 4, "Выбери вариант");
            JSONArray sheet = team.getJSONArray("answers");
            int previous = sheet.optInt(q, -1);
            if (previous == choice) return;
            require(integer(b, "previous") == previous, "Ответ уже изменился");
            sheet.put(q, choice);
            return;
        }

        if (action.equals("ready") || action.equals("problem")) {
            require(screen.equals(id) && !s.optString("mediaKey").isEmpty() && b.getString("key").equals(s.optString("mediaKey"))
                    && (p.equals("loading") || p.equals("question")), "Вопрос уже сменился");
            if (action.equals("ready")) {
                require(!s.optBoolean("failed"), "Повтори загрузку медиа");
                if (p.equals("question")) {
                    if (!s.optBoolean("recovering")) return;
                    s.put("recovering", false);
                } else {
                    require(s.getString("pair").isEmpty(), "Сначала вернись к вопросу");
                    s.put("phase", "question").put("boot", clock.boot()).put("failed", false)
                            .put("deadline", now + activeSeconds(s) * 1000L);
                    if (s.optBoolean("pauseOnReady")) s.put("paused", activeSeconds(s) * 1000L);
                    s.remove("pauseOnReady");
                }
            } else {
                if (s.optBoolean("failed")) return;
                if (p.equals("question")) s.put("paused", remaining(s, now));
                String reason = b.optString("reason", "");
                s.put("failed", true).put("recovering", false)
                        .put("reason", reason.matches("media[1-4]|timeout|buffering|NotAllowedError|NotSupportedError")
                                ? reason : "unknown");
            }
            s.put("rev", s.getInt("rev") + 1);
            return;
        }
        require(host, "Нужен пульт ведущего");
        int rev = s.getInt("rev");
        require(integer(b, "rev") == rev, "Игра уже перешла дальше");
        require(s.getString("pair").isEmpty(), "Сначала вернись к игре на ТВ");
        boolean atQuestion = p.equals("question") || p.equals("closed") || p.equals("reveal");
        if(full() && (action.equals("intro") || action.equals("start"))) {
            require(teams.length()>0 && p.equals("lobby"),"Ждём команды");
            checkLocal();
            String[] colors={"#D03A5C","#4487CC","#2F9472","#995CBA","#DE892B"};
            for(int i=0;i<teams.length();i++) teams.getJSONObject(i).put("public",java.util.UUID.randomUUID().toString()).put("color",colors[i]);
            s.remove("move");
            s.put("live",new JSONObject().put("id",java.util.UUID.randomUUID().toString())
                    .put("seq",0).put("clock",false).put("savedAt",System.currentTimeMillis()));
            s.put("origin",origin).put("rev",rev+1);
            return;
        }
        require(!full() || action.equals("transfer") || action.equals("cancelTransfer") ||
                action.equals("volume") || action.equals("timing"),"Начни игру в лобби");
        switch (action) {
            case "transfer": {
                require(!p.equals("final"), "Игра завершена");
                JSONObject target = null;
                for (int i = 0; i < teams.length(); i++) {
                    JSONObject row = teams.getJSONObject(i);
                    if (row.getString("name").equals(b.optString("name"))) target = row;
                }
                require(target != null, "Команда не найдена");
                s.put("move", new JSONObject().put("from", target.getString("id"))
                        .put("name", target.getString("name")).put("code", token())
                        .put("rev", rev + 1).put("boot", clock.boot()).put("until", now + 90_000L));
                break;
            }
            case "cancelTransfer":
                s.remove("move");
                break;
            case "intro":
                require(!p.equals("final") && teams.length() > 0, "Ждём команды");
                if (p.equals("lobby")) checkLocal();
                clearQuestion(s, "round_intro", 0);
                break;
            case "back":
                require(atQuestion || p.equals("loading"), "Нужен вопрос");
                if (q == 0) clearQuestion(s, "round_intro", 0);
                else open(s, q - 1, now);
                break;
            case "jump":
                require(atQuestion || p.equals("round_intro"), "Переход сейчас недоступен");
                int target = integer(b, "index");
                require(target >= 0 && target < questions().length(), "Такого вопроса нет");
                open(s, target, now);
                break;
            case "repeat":
                require(p.equals("question") || p.equals("closed"), "Повтор вопроса недоступен");
                open(s, q, now);
                break;
            case "timing":
                int seconds = integer(b, "seconds");
                require(!p.equals("final") && seconds >= 10 && seconds <= 180, "Выбери от 10 до 180 секунд");
                s.put("seconds", seconds);
                break;
            case "volume":
                int volume = integer(b, "value");
                require(volume >= 0 && volume <= 100, "Выбери громкость от 0 до 100");
                s.put("volume", volume);
                break;
            case "shift":
                int delta = integer(b, "delta");
                long left = remaining(s, now);
                require(p.equals("question") && s.getLong("paused") == 0 && left > 3000 &&
                        ((delta == 5 && left + 5000 <= activeSeconds(s) * 1000L) ||
                        (delta == -5 && left > 8000)), "Время уже нельзя изменить на 5 секунд.");
                s.put("deadline", s.getLong("deadline") + delta * 1000L);
                break;
            case "grade":
                require(p.equals("reveal") && q == integer(b, "index"), "Покажи ответ на этот вопрос");
                grade(teams, q, b.optString("name"), integer(b, "value"));
                break;
            case "start":
                require(p.equals("lobby") && teams.length() > 0, "Ждём команды");
                // The selected revision was verified before activation. A
                // missing or unreadable local object still blocks this start.
                checkLocal();
                open(s, 0, clock.now());
                break;
            case "pause":
                require(p.equals("question") && s.getLong("paused") == 0, "Таймер уже остановлен");
                s.put("paused", remaining(s, now));
                break;
            case "retry":
                require((p.equals("loading") || p.equals("question")) && s.optBoolean("failed"),
                        "Медиа уже доступно");
                s.put("failed", false).put("recovering", p.equals("question")).put("mediaKey", token());
                break;
            case "resume":
                require(p.equals("question") && s.getLong("paused") > 0, "Таймер не на паузе");
                require(!s.optBoolean("failed") && !s.optBoolean("recovering") && s.getString("pair").isEmpty(),
                        "Дождись показа вопроса на ТВ");
                s.put("boot", clock.boot()).put("deadline", now + s.getLong("paused")).put("paused", 0L);
                break;
            case "close":
                require(p.equals("question") || p.equals("closed") || p.equals("loading"), "Вопрос уже закрыт");
                s.getJSONArray("revealed").put(q, true);
                clearQuestion(s, "reveal", q);
                break;
            case "next":
                require(p.equals("reveal") || p.equals("round_intro"), "Сначала покажи ответ");
                if (p.equals("round_intro")) open(s, 0, now);
                else if (q + 1 == questions().length()) {
                    clearQuestion(s, "final", q);
                    s.put("result", result(s).toString());
                }
                else open(s, q + 1, now);
                break;
            case "again":
                require(p.equals("final"), "Игра не завершена");
                // The live game stays at final if either write fails.
                if (disk.history() != null) Results.archive(disk.history(), s.getString("result"));
                s.remove("result");
                s.remove("move");
                clearQuestion(s, "lobby", 0);
                s.put("teams", new JSONArray()).put("join", token()).put("revealed", new JSONArray());
                s.remove("seconds");
                s.remove("activeSeconds");
                break;
            default: throw new Refused("Неизвестная команда");
        }
        s.put("rev", rev + 1);
    }

    private void checkLocal() throws Exception {
        if (source.isEmpty() && !"demo".equals(selected())) shelf.checkSizes(pack);
    }

    private int seconds(JSONObject s) throws Exception {
        return s.optInt("seconds", pack.getInt("seconds"));
    }

    // Settings affect the next opening, never the active timer or its shifts.
    private int activeSeconds(JSONObject s) throws Exception {
        return s.optInt("activeSeconds", pack.getInt("seconds"));
    }

    private static void clearQuestion(JSONObject s, String phase, int index) throws Exception {
        s.put("phase", phase).put("index", index).put("deadline", 0L).put("paused", 0L)
                .put("mediaKey", "").put("failed", false).put("recovering", false);
        s.remove("turn");
        s.remove("pauseOnReady");
        s.remove("reason");
        s.remove("activeSeconds");
    }

    private void open(JSONObject s, int index, long now) throws Exception {
        // Back, round restart and jumping may only review a revealed answer.
        if (s.getJSONArray("revealed").optBoolean(index, false)) {
            clearQuestion(s, "reveal", index);
            return;
        }
        boolean waiting = questions().getJSONObject(index).has("media");
        clearQuestion(s, waiting ? "loading" : "question", index);
        s.put("activeSeconds", seconds(s)).put("boot", clock.boot()).put("turn", token())
                .put("deadline", waiting ? 0L : now + activeSeconds(s) * 1000L)
                .put("mediaKey", waiting ? token() : "");
    }

    // An override changes credit only. The original receipt stays intact.
    private static void grade(JSONArray teams, int index, String name, int value) throws Exception {
        require(value >= -1 && value <= 1, "Неверная оценка");
        for (int i = 0; i < teams.length(); i++) {
            JSONObject t = teams.getJSONObject(i);
            if (!name.equals(t.getString("name"))) continue;
            require(t.getJSONArray("answers").optInt(index, -1) >= 0, "У команды нет ответа");
            if (!t.has("grades")) t.put("grades", new JSONArray());
            t.getJSONArray("grades").put(index, value);
            return;
        }
        throw new Refused("Команда не найдена");
    }

    private static int mark(JSONObject team, int index) {
        JSONArray marks = team.optJSONArray("grades");
        return marks == null ? -1 : marks.optInt(index, -1);
    }

    private boolean credited(JSONObject team, int index) throws Exception {
        int override = mark(team, index);
        if (override != -1) return override == 1;
        return team.getJSONArray("answers").optInt(index, -1) ==
                questions().getJSONObject(index).getInt("correct");
    }

    private int score(JSONObject team) throws Exception {
        if(full())return 0;
        int total = 0;
        for (int i = 0; i < questions().length(); i++) if (credited(team, i)) total++;
        return total;
    }

    private JSONObject result(JSONObject game) throws Exception {
        long ended = System.currentTimeMillis();
        String key = String.format(java.util.Locale.ROOT, "%013d", ended) + "-" + token().substring(0, 24);
        JSONArray summary = new JSONArray();
        JSONArray teams = game.getJSONArray("teams");
        for (int i = 0; i < teams.length(); i++) {
            JSONObject t = teams.getJSONObject(i);
            JSONArray answers = new JSONArray(), grades = new JSONArray(), points = new JSONArray();
            for (int q = 0; q < questions().length(); q++) {
                answers.put(t.getJSONArray("answers").optInt(q, -1));
                grades.put(mark(t, q));
                points.put(credited(t, q) ? 1 : 0);
            }
            summary.put(new JSONObject().put("name", t.getString("name")).put("answers", answers)
                    .put("grades", grades).put("points", points).put("score", score(t)));
        }
        return new JSONObject().put("schema", 1).put("id", key).put("ended", ended)
                .put("pack", selected()).put("revision", pack.getInt("revision"))
                .put("title", pack.getString("title")).put("count", questions().length())
                .put("teams", summary);
    }

    private JSONArray preview() throws Exception {
        JSONArray list = new JSONArray();
        JSONArray shown = state.getJSONArray("revealed");
        for (int i = 0; i < questions().length(); i++) {
            JSONObject question = questions().getJSONObject(i);
            int k = question.getInt("correct");
            String answer = "АБВГ".charAt(k) + " · " + question.getJSONArray("options").getString(k);
            list.put(new JSONObject().put("text", question.getString("text"))
                    .put("answer", answer).put("revealed", shown.optBoolean(i, false)));
        }
        return list;
    }

    private void transferView(JSONObject out,long now) throws Exception {
        JSONObject offer = invitation(state, now);
        if (offer != null) {
            out.put("moving", offer.getString("name")).put("expires", (offer.getLong("until") - now + 999) / 1000);
            phoneCode.add(out, origin + "/#team=" + offer.getString("code"));
        }
    }

    private JSONObject view(String id, long now, boolean includePreview) throws Exception {
        JSONArray teams = state.getJSONArray("teams");
        JSONObject mine = member(teams, id);
        boolean tv = screen.equals(id);
        boolean host = state.getString("host").equals(id);
        require(tv || host || mine != null, "Подключись по QR-коду заново");
        String p = phase(state, now);
        int q = state.getInt("index");
        boolean lobby = p.equals("lobby"), end = p.equals("final"), reveal = p.equals("reveal");
        JSONObject out = new JSONObject().put("role", tv ? "screen" : host ? "host" : "player")
                .put("index", q).put("total", questions().length())
                .put("packTitle", pack.getString("title")).put("online", !source.isEmpty()).put("phase", p).put("count", teams.length());
        boolean showing = !lobby && !end && !p.equals("round_intro");
        if (state.has("turn") && showing && !tv) out.put("turn", state.getString("turn"));
        if (host || tv) out.put("rev", state.getInt("rev")).put("packId", selected())
                .put("volume", state.optInt("volume", 100));
        boolean pairing = !state.getString("pair").isEmpty();
        boolean privatePair = pairing && state.optBoolean("privatePair");
        if (host && storageProblem) out.put("storageProblem",true);
        if (host && !end) {
            JSONArray waiting = new JSONArray();
            for (int i = 0; i < teams.length(); i++) {
                JSONObject t = teams.getJSONObject(i);
                if (t.optBoolean("awaitingPhone")) waiting.put(t.getString("name"));
            }
            if (waiting.length() != 0) out.put("awaitingPhones",waiting);
        }
        if(state.has("live")){
            String game=state.getJSONObject("live").getString("id");
            out.put("live",game);
            if(mine!=null)out.put("team",liveTeam(mine,game));
            if(host) {
                JSONArray names=new JSONArray();
                for(int i=0;i<teams.length();i++) names.put(teams.getJSONObject(i).getString("name"));
                out.put("names",names).put("hidden",hidden);
                transferView(out,now);
                if(privatePair) phoneCode.add(out, origin + "/#host=" + state.getString("pair"));
                out.put("privatePair",privatePair);
            }
            if(tv && pairing && !privatePair){
                out.put("pairing",true);
                screenCode.add(out, origin + "/#host=" + state.getString("pair"));
            }
            return out;
        }
        if (host) {
            out.put("hidden", hidden).put("pairing", pairing).put("seconds", seconds(state))
                    .put("activeSeconds", state.optInt("activeSeconds", seconds(state)));
            if (includePreview) out.put("preview", full() ? new JSONArray() : preview());
            if (privatePair) phoneCode.add(out, origin + "/#host=" + state.getString("pair"));
            transferView(out,now);
            if (lobby) out.put("joinLink", origin + "/#join=" + state.getString("join"));
        }
        if (tv) {
            boolean showHost = pairing && !privatePair;
            out.put("hidden", hidden).put("pairing", showHost).put("paired", !state.getString("host").isEmpty());
            if (showHost) screenCode.add(out, origin + "/#host=" + state.getString("pair"));
            else if (lobby) screenCode.add(out, origin + "/#join=" + state.getString("join"));
        }
        if (showing) {
            JSONObject item = questions().getJSONObject(q);
            out.put("failed", state.optBoolean("failed")).put("recovering", state.optBoolean("recovering"))
                    .put("ms", remaining(state, now))
                    .put("paused", state.getLong("paused") > 0);
            if (!p.equals("loading") || tv || host)
                out.put("text", item.getString("text")).put("options", item.getJSONArray("options"));
            if ((host || tv) && item.has("media")) {
                out.put("played", state.optString("mediaKey").equals(playback));
                if (state.optBoolean("failed")) out.put("reason", state.optString("reason", "unknown"));
            }
            if (tv && item.has("media") && (p.equals("loading") || p.equals("question"))) {
                String mime = PackSpec.find(pack, item.getString("media")).getString("mime");
                out.put("media", new JSONObject().put("key", state.getString("mediaKey")).put("mime", mime));
            }
            if (reveal) out.put("correct", item.getInt("correct"));
        }
        if (mine != null) {
            out.put("name", mine.getString("name"))
                    .put("choice", showing ? mine.getJSONArray("answers").optInt(q, -1) : -1);
            if (reveal) out.put("credited", credited(mine, q));
        }
        int received = 0;
        JSONArray status = new JSONArray();
        List<JSONObject> rows = new ArrayList<>();
        for (int i = 0; i < teams.length(); i++) {
            JSONObject team = teams.getJSONObject(i);
            JSONArray answers = team.getJSONArray("answers");
            int choice = showing ? answers.optInt(q, -1) : -1;
            if (choice >= 0) received++;
            if (host) status.put(new JSONObject().put("name", team.getString("name"))
                    .put("choice", choice).put("done", choice >= 0).put("score", score(team))
                    .put("grade", showing ? mark(team, q) : -1).put("correct", showing && credited(team, q)));
            if (end || (lobby && (tv || host))) {
                JSONObject row = new JSONObject().put("name", team.getString("name"));
                if (end) row.put("score", score(team));
                rows.add(row);
            }
        }
        if (host) out.put("teamStatus", status);
        if (tv || host) out.put("received", received);
        if (end) Collections.sort(rows, (a, b) -> b.optInt("score") - a.optInt("score"));
        if (!rows.isEmpty()) out.put("rows", new JSONArray(rows));
        return out;
    }

    // ZXing adds the four-module quiet zone. No QR service or CDN.
    private static JSONArray encode(String url) throws Exception {
        BitMatrix bits = new QRCodeWriter().encode(url, BarcodeFormat.QR_CODE, 1, 1,
                Collections.singletonMap(EncodeHintType.MARGIN, 4));
        JSONArray result = new JSONArray();
        for (int y = 0; y < bits.getHeight(); y++) {
            StringBuilder line = new StringBuilder();
            for (int x = 0; x < bits.getWidth(); x++) line.append(bits.get(x, y) ? '1' : '0');
            result.put(line.toString());
        }
        return result;
    }
}
