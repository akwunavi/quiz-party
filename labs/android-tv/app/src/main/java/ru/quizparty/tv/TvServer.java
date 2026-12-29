package ru.quizparty.tv;

import android.content.Context;
import android.os.SystemClock;
import android.util.AtomicFile;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;

final class TvServer extends LanServer {
    TvServer(String ip, Context context) throws Exception {
        super(ip, 7331, context.getAssets()::open, new GameFile(context), clock());
    }

    private static Room.Clock clock() {
        long offset = System.currentTimeMillis() - SystemClock.elapsedRealtime();
        return () -> offset + SystemClock.elapsedRealtime();
    }

    private static final class GameFile implements Room.Store {
        private final AtomicFile file;

        GameFile(Context context) {
            file = new AtomicFile(new File(context.getFilesDir(), "pilot.json"));
        }

        public String read() throws Exception {
            try {
                return new String(file.readFully(), StandardCharsets.UTF_8);
            } catch (FileNotFoundException e) {
                if (file.getBaseFile().exists() || new File(file.getBaseFile() + ".bak").exists()) throw e;
                return null;
            }
        }

        public void save(String json) throws Exception {
            FileOutputStream out = file.startWrite();
            try {
                out.write(json.getBytes(StandardCharsets.UTF_8));
                out.getFD().sync();
            } catch (Exception e) {
                file.failWrite(out);
                throw e;
            }
            file.finishWrite(out);
            if (!json.equals(read())) throw new java.io.IOException("Snapshot verification failed");
        }
    }
}
