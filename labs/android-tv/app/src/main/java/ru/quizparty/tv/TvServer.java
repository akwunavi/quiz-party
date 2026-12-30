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
        super(ip, 7331, context.getAssets()::open, new GameFile(context), clock(context),
                new PackShelf(new File(context.getFilesDir(), "packs")), new RemotePacks(), TvServer::recognizes);
    }

    private static boolean recognizes(File file, String type) {
        try {
            if (type.startsWith("image/")) {
                android.graphics.BitmapFactory.Options info = new android.graphics.BitmapFactory.Options();
                info.inJustDecodeBounds = true;
                android.graphics.BitmapFactory.decodeFile(file.getPath(), info);
                return type.equals(info.outMimeType) && info.outWidth > 0 && info.outHeight > 0
                        && (long) info.outWidth * info.outHeight <= 16_777_216;
            }
            android.media.MediaExtractor extractor = new android.media.MediaExtractor();
            try {
                extractor.setDataSource(file.getPath());
                boolean video = false, audio = false;
                for (int i = 0; i < extractor.getTrackCount(); i++) {
                    String mime = extractor.getTrackFormat(i).getString(android.media.MediaFormat.KEY_MIME);
                    video |= mime != null && mime.startsWith("video/");
                    audio |= mime != null && mime.startsWith("audio/");
                }
                return type.startsWith("video/") ? video : audio && !video;
            } finally { extractor.release(); }
        } catch (Exception unsupported) { return false; }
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

        public File history() { return new File(file.getBaseFile().getParentFile(), "history"); }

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
