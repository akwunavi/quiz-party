package ru.quizparty.tv;

import org.json.JSONObject;
import java.util.concurrent.*;
import static ru.quizparty.tv.PackSpec.check;

/**
 * HTTP clients enqueue commands. Only the paired TV WebView can run the web
 * room reducer. A new renderer fences the old one before reading the snapshot.
 * The monitor is never held while waiting for a phone, worker or network.
 */
final class LiveBridge {
    private static final class Job {
        final String user, game, actor, id=Room.token();
        final int epoch;
        final JSONObject request;
        final CompletableFuture<JSONObject> result=new CompletableFuture<>();
        final long until=System.nanoTime()+TimeUnit.SECONDS.toNanos(4);
        Job(String user, String game, JSONObject request, Room room) throws Exception {
            this.user=user; this.game=game; this.request=request;
            synchronized (room) {
                actor=room.authorizeLive(user,game);
                epoch=room.liveEpoch();
            }
        }
        void verify(Room room) throws Exception {
            check(epoch==room.liveEpoch() && actor.equals(room.authorizeLive(user,game)),
                    "Пульт или команда уже сменились");
            if(room.liveBlocked() && !"GET".equals(request.optString("method")) &&
                    (actor.equals("host")||actor.equals("screen"))) throw new Room.Refused("Верни игру на экран ТВ и подключи ведущего");
        }
    }
    private final Room room;
    private final BlockingQueue<Job> queue=new ArrayBlockingQueue<>(48);
    private Job pending;
    private String lease="";
    private int epoch;
    LiveBridge(Room room) { this.room=room; }

    JSONObject submit(String user, JSONObject request) throws Exception {
        String game=request.getString("game");
        // Same contract as the web server's GET /api/server-now. The
        // Android wall clock is also the source of the renderer's Date.now().
        // Reading it must not wait behind WebView startup or a slow frame.
        if ("GET".equals(request.optString("method")) && "/api/server-now".equals(request.optString("path"))) {
            synchronized(room) {
                room.authorizeLive(user,game);
                return new JSONObject().put("status",200)
                        .put("body",new JSONObject().put("now",System.currentTimeMillis()));
            }
        }
        Job j=new Job(user,game,request,room);
        synchronized (this) {
            check(queue.offer(j),"Дождись ответа ТВ");
            notifyAll();
        }
        try { return j.result.get(5,TimeUnit.SECONDS); }
        catch(ExecutionException | TimeoutException lost){
            if (room.storageProblem()) throw new Room.Refused("Не удалось сохранить игру. Проверь место на ТВ");
            if(lost.getCause() instanceof Room.Refused)throw (Room.Refused)lost.getCause();
            if(lost instanceof TimeoutException)throw new Room.Refused("ТВ не ответил вовремя. Проверь экран игры");
            throw new Room.Refused("Обнови подключение к ТВ");
        }
        finally { queue.remove(j); }
    }

    private void fail() {
        if(pending!=null)pending.result.completeExceptionally(new IllegalStateException());
        pending=null;
    }

    JSONObject tick(String user, JSONObject message) throws Exception {
        String game=message.getString("game");
        check(room.screen.equals(user),"Нужен экран ТВ");
        String key=message.optString("lease");
        synchronized(this) {
            if(message.optBoolean("open")){
                JSONObject init;
                synchronized(room) {
                    init=room.bootstrap(game);
                    epoch=room.liveEpoch();
                }
                fail();
                lease=Room.token();
                notifyAll();
                return init.put("lease",lease);
            }
            check(!lease.isEmpty()&&lease.equals(key),"Экран сменился");
            try {
              synchronized(room) {
                check(epoch==room.liveEpoch(),"Экран приостановлен");
                if(pending!=null){
                    check(System.nanoTime()<pending.until,"Срок запроса истёк");
                    check(pending.id.equals(message.optString("done"))&&pending.game.equals(game),"Ход уже сменился");
                    pending.verify(room);
                    message.getJSONObject("result");
                } else check(!message.has("done"),"Экран сменился");
                if(message.has("data"))room.persistLive(game,message.getString("data"));
                if(pending!=null){
                    pending.result.complete(message.getJSONObject("result"));
                    pending=null;
                }
              }
            } catch(Exception failure){
                fail(); lease=""; throw failure;
            }
        }
        // A retiring renderer may still be waiting for its previous poll.
        // Recheck the lease BEFORE removing a job so it cannot steal and
        // discard the first request that belongs to the new renderer.
        synchronized(this) {
            long until=System.nanoTime()+TimeUnit.MILLISECONDS.toNanos(600);
            for(;;){
                if(!lease.equals(key)||pending!=null)return new JSONObject().put("stop",true);
                Job next=queue.poll();
                if(next==null){
                    long left=until-System.nanoTime();
                    if(left<=0)return new JSONObject().put(room.liveMatch(game)?"idle":"stop",true);
                    TimeUnit.NANOSECONDS.timedWait(this,left);
                    continue;
                }
                try {
                    check(game.equals(next.game)&&System.nanoTime()<next.until,"Срок запроса истёк");
                    synchronized (room) {
                        next.verify(room);
                        check(epoch==room.liveEpoch(),"Экран приостановлен");
                    }
                    pending=next;
                    return next.request.put("actor",next.actor).put("id",next.id);
                } catch(Exception expired){next.result.completeExceptionally(expired);}
            }
        }
    }
}
