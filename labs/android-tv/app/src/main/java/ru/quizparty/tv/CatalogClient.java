package ru.quizparty.tv;

import org.json.JSONObject;
import org.json.JSONArray;
import java.io.*;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import static ru.quizparty.tv.PackSpec.check;

/** Only the TV talks to the publisher. The LAN never sees either bearer token. */
final class CatalogClient {
    private static final String REAL = "https://ivan-quiz-party.ru/tv/v1";
    private static final String HEX = "[a-f0-9]{64}";
    private final String base;
    private final File history, credentials;
    private volatile String secret="", library="";
    private String pending="", pendingCode="";
    private long deadline;

    CatalogClient(String fixture, File folder) {
        base="http://127.0.0.1:17332/manifest.json".equals(fixture)
                ? "http://127.0.0.1:17332/tv/v1" : REAL;
        history=folder;
        credentials=folder==null?null:new File(folder,".tv-library");
        if(credentials!=null && credentials.isFile() && credentials.length()<512)try {
            JSONObject saved=new JSONObject(new String(Files.readAllBytes(credentials.toPath()),StandardCharsets.UTF_8));
            String key=saved.getString("secret"), scope=saved.getString("library");
            if(key.matches("tv_"+HEX)&&scope.matches(HEX)){
                secret=key;
                library=scope;
            }
        }catch(Exception invalid){ /* Device can still open all local quizzes. */ }
    }

    boolean linked(){ return !secret.isEmpty(); }

    private JSONObject json(String endpoint,JSONObject body,String key) throws Exception {
        HttpURLConnection conn=(HttpURLConnection)new URL(base+endpoint).openConnection();
        try{
            conn.setInstanceFollowRedirects(false);
            conn.setUseCaches(false);
            conn.setConnectTimeout(6000);
            conn.setReadTimeout(10000);
            conn.setRequestProperty("Accept-Encoding","identity");
            if(!key.isEmpty())conn.setRequestProperty("Authorization","Bearer "+key);
            if(body!=null){
                byte[] bytes=body.toString().getBytes(StandardCharsets.UTF_8);
                conn.setRequestMethod("POST");
                conn.setDoOutput(true);
                conn.setFixedLengthStreamingMode(bytes.length);
                conn.setRequestProperty("Content-Type","application/json");
                try(OutputStream out=conn.getOutputStream()){out.write(bytes);}
            }
            int code=conn.getResponseCode();
            if(code==401 || code==403)throw new Room.Refused("Подтверди подключение ТВ в редакторе. Если доступ отозван, отвяжи ТВ.");
            if(code==409)throw new Room.Refused("Результат отличается от сохранённой игры. Проверь историю владельца.");
            check(code==200,"Каталог недоступен. Можно открыть пакет с телефона.");
            try(InputStream in=conn.getInputStream()){
                ByteArrayOutputStream data=new ByteArrayOutputStream();
                byte[] buf=new byte[4096];
                for(int n;(n=in.read(buf))!=-1;){
                    check(n+data.size()<=PackSpec.LIMIT,"Каталог слишком большой");
                    data.write(buf,0,n);
                }
                return PackSpec.parse(data.toByteArray());
            }
        }catch(IOException unavailable){
            throw new Room.Refused("Нет связи с каталогом. Сохранённые пакеты доступны без интернета.");
        }finally{conn.disconnect();}
    }

    private void sync() throws IOException {
        try(java.nio.channels.FileChannel d=java.nio.channels.FileChannel.open(history.toPath(),
                java.nio.file.StandardOpenOption.READ)){ d.force(true); }
    }

    private File marker(JSONObject pack) throws Exception {
        String id=pack.getString("id");
        check(id.matches("[a-z0-9][a-z0-9_-]{0,47}"),"Проверь пакет");
        return new File(history,".origin-"+id+"-"+pack.getInt("revision"));
    }

    // Written before activation so an interrupted update cannot leave a
    // playable private edition without a destination for its receipts.
    void remember(JSONObject pack,String url) throws Exception {
        if(!privateUrl(url))return;
        check(history!=null,"Проверь хранилище ТВ");
        Files.createDirectories(history.toPath());
        File tmp=new File(history,".origin-new");
        try{
            try(FileOutputStream file=new FileOutputStream(tmp)){
                file.write(library.getBytes(StandardCharsets.US_ASCII));
                file.getFD().sync();
            }
            Files.move(tmp.toPath(),marker(pack).toPath(),StandardCopyOption.ATOMIC_MOVE,StandardCopyOption.REPLACE_EXISTING);
            sync();
        }finally{tmp.delete();}
    }

    String origin(JSONObject pack,String url) throws Exception {
        if(!url.isEmpty())return privateUrl(url)?library:"";
        if(history==null || pack==null)return "";
        File entry=marker(pack);
        if(!entry.exists())return "";
        check(entry.length()==64,"Проверь источник квиза");
        String scope=new String(Files.readAllBytes(entry.toPath()),StandardCharsets.US_ASCII);
        check(scope.matches(HEX),"Проверь источник квиза");
        return scope;
    }

    private void save(String key,String scope) throws Exception {
        check(credentials!=null,"На ТВ недоступно хранилище");
        Files.createDirectories(history.toPath());
        File tmp=new File(history,".tv-link-new");
        try{
            try(FileOutputStream file=new FileOutputStream(tmp)){
                file.write(new JSONObject().put("secret",key).put("library",scope).toString().getBytes(StandardCharsets.UTF_8));
                file.getFD().sync();
            }
            Files.move(tmp.toPath(),credentials.toPath(),StandardCopyOption.ATOMIC_MOVE,StandardCopyOption.REPLACE_EXISTING);
        }finally{tmp.delete();}
        sync();
        library=scope;
        secret=key;
        pending="";
    }

    JSONObject link() throws Exception {
        check(!linked(),"Сначала отвяжи прежнюю библиотеку");
        long left=deadline-System.nanoTime();
        if(!pending.isEmpty() && left>0)return new JSONObject().put("code",pendingCode)
                .put("seconds",Math.max(1,left/1_000_000_000L));
        JSONObject reply=json("/link",new JSONObject(),"");
        String code=reply.getString("code"), key=reply.getString("secret");
        check(code.matches("[A-Z0-9]{8}")&&key.matches("tv_"+HEX),"Повтори подключение");
        pending=key;
        pendingCode=code;
        deadline=System.nanoTime()+300_000_000_000L;
        return new JSONObject().put("code",code).put("seconds",300);
    }

    JSONObject catalog() throws Exception {
        check(linked() || (!pending.isEmpty() && System.nanoTime()<deadline),"Запроси новый код подключения");
        String key=linked()?secret:pending;
        JSONObject reply=json("/catalog",null,key);
        String scope=reply.getString("library");
        check(scope.matches(HEX)&&(!linked()||scope.equals(library)),"Библиотека сменилась");
        JSONArray items=reply.getJSONArray("items");
        if(!linked())save(key,scope);
        return new JSONObject().put("items",items).put("library",scope);
    }

    JSONObject disconnect() throws Exception {
        String key=secret;
        check(credentials==null || !credentials.exists() || credentials.delete(),"Не удалось отвязать ТВ");
        secret=""; library=""; pending="";
        if(history!=null && history.isDirectory())sync();
        boolean revoked=false;
        if(!key.isEmpty())try {revoked=json("/disconnect",new JSONObject(),key).getBoolean("ok");}
        catch(Exception offline){ /* Local sign out must also work offline. */ }
        return new JSONObject().put("revoked",revoked);
    }

    String manifest(JSONObject request) throws Exception {
        String id=request.getString("id");
        int rev=request.getInt("revision");
        check(linked()&&library.equals(request.getString("library"))&&id.matches("[a-z0-9][a-z0-9_-]{0,47}")
                &&rev>0&&rev<=1_000_000,"Обнови каталог");
        return base+"/published/"+library+"/"+id+"/"+rev+"/manifest.json";
    }

    boolean privateUrl(String url){
        if(!linked())return false;
        String prefix=base+"/published/"+library+"/";
        return url.startsWith(prefix) && url.substring(prefix.length()).matches(
                "[a-z0-9][a-z0-9_-]{0,47}/[0-9]{1,7}/(manifest\\.json|[a-f0-9]{64})");
    }

    void authorize(HttpURLConnection conn,String url) throws Exception {
        if(!url.startsWith(base+"/"))return;
        check(privateUrl(url),"Подключи нужную библиотеку");
        conn.setRequestProperty("Authorization","Bearer "+secret);
    }

    private File confirmation(String id){
        return new File(history,".sent-"+library+"-"+id);
    }

    JSONObject receipts(int offset) throws Exception {
        check(history!=null,"История недоступна");
        JSONObject page=Results.page(history,offset,"",true);
        JSONArray games=page.getJSONArray("games"), data=new JSONArray();
        for(int i=0;i<games.length();i++){
            JSONObject row=games.getJSONObject(i);
            if(row.optBoolean("damaged"))continue;
            String id=row.getString("id");
            String scope=row.optString("_origin","");
            data.put(new JSONObject().put("foreign",!scope.isEmpty()&&!scope.equals(library)).put("title",row.getString("title")).put("id",id)
                    .put("ended",row.getLong("ended")).put("sent",linked()&&confirmation(id).isFile()));
        }
        return new JSONObject().put("items",data).put("count",page.getInt("count"))
                .put("library",library).put("bytes",page.getLong("bytes"));
    }

    JSONObject send(JSONObject request) throws Exception {
        check(history!=null&&linked()&&library.equals(request.getString("library")),"Сначала подключи ТВ");
        String id=request.getString("id");
        JSONObject game=Results.receipt(history,id);
        String scope=game.optString("_origin","");
        check(scope.isEmpty()||scope.equals(library),"Подключи библиотеку, из которой получен квиз");
        game.remove("_origin");
        JSONObject result=json("/results",new JSONObject().put("library",library).put("game",game),secret);
        check(id.equals(result.optString("id"))&&result.optBoolean("ok"),"Сохранение не подтверждено");
        confirmation(id).createNewFile();
        return new JSONObject().put("ok",true);
    }
}
