package ru.quizparty.tv;

import android.content.Context;
import android.os.SystemClock;
import android.provider.Settings;
import android.util.AtomicFile;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.nio.charset.StandardCharsets;

final class TvServer extends LanServer {
    TvServer(String ip, Context context) throws Exception {
        super(ip, 7331, context.getAssets()::open, new GameFile(context), clock(context));
    }

    private static Room.Clock clock(Context context) {
        int count;
        try {
            count = Settings.Global.getInt(context.getContentResolver(), Settings.Global.BOOT_COUNT, -1);
        } catch (SecurityException unavailable) {
            count = -1;
        }
        String epoch = count < 0 ? Room.token() : "boot-" + count;
        return new Room.Clock() {
            public long now() { return SystemClock.elapsedRealtime(); }
            public String boot() { return epoch; }
        };
    }

    private static final class GameFile implements Room.Store {
        private final AtomicFile file;
        private static GameFile current;
        private boolean opened;

        GameFile(Context context) {
            file = new AtomicFile(new File(context.getFilesDir(), "pilot.json"));
        }

        public String read() throws Exception {
            synchronized (GameFile.class) {
                if (!opened) {
                    // Drain any previous save, then fence stale HTTP handlers
                    // before the new listener reads its first snapshot.
                    current = this;
                    opened = true;
                }
                return readLocked();
            }
        }

        private String readLocked() throws Exception {
            try {
                return new String(file.readFully(), StandardCharsets.UTF_8);
            } catch (FileNotFoundException e) {
                if (file.getBaseFile().exists() || new File(file.getBaseFile() + ".bak").exists()) throw e;
                return null;
            }
        }

        public void save(String json) throws Exception {
            synchronized (GameFile.class) {
                if (current != this) throw new java.io.IOException("Stale listener");
                writeLocked(json);
            }
        }

        private void writeLocked(String json) throws Exception {
            FileOutputStream out = file.startWrite();
            try {
                out.write(json.getBytes(StandardCharsets.UTF_8));
                out.getFD().sync();
            } catch (Exception e) {
                file.failWrite(out);
                throw e;
            }
            file.finishWrite(out);
            if (!json.equals(readLocked())) throw new java.io.IOException("Snapshot verification failed");
        }
    }
}
