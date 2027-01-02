package ru.quizparty.tv;

import android.content.Context;
import android.os.SystemClock;
import android.provider.Settings;

import java.io.File;
import java.io.IOException;

final class TvServer extends LanServer {
    private final GameFile game;

    TvServer(String ip, Context context) throws Exception {
        this(ip, context, null);
    }

    TvServer(String ip, Context context, Room.ChangedNetwork approval) throws Exception {
        this(ip, context, clock(context), approval);
    }

    private TvServer(String ip, Context context, Room.Clock clock, Room.ChangedNetwork approval) throws Exception {
        this(ip, context, clock, new GameFile(context.getFilesDir(), clock, approval));
    }

    private TvServer(String ip, Context context, Room.Clock clock, GameFile file) throws Exception {
        super(ip, 7331, context.getAssets()::open, file, clock,
                new PackShelf(new File(context.getFilesDir(), "packs")), new RemotePacks(), TvServer::recognizes);
        game = file;
        game.ready();
    }

    void checkpoint() throws IOException { game.checkpoint(); }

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
}
