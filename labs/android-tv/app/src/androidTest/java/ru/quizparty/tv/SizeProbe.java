package ru.quizparty.tv;

import android.app.Activity;
import android.app.Instrumentation;
import android.app.usage.StorageStats;
import android.app.usage.StorageStatsManager;
import android.content.Context;
import android.os.Bundle;
import android.os.Process;
import android.os.storage.StorageManager;

import android.system.ErrnoException;
import android.system.Os;
import java.io.File;
import java.util.UUID;

/** Runs only on the disposable emulator, at explicit process boundaries. */
public final class SizeProbe extends Instrumentation {
    // Breakdown for testing only. No path, token or game content leaves the TV.
    private static long allocated(File file, long[] metrics) throws ErrnoException {
        if (!file.exists()) return 0L;
        long bytes = Os.lstat(file.getAbsolutePath()).st_blocks * 512L;
        if (file.isDirectory()) {
            File[] children = file.listFiles();
            if (children != null)
                for (File child : children) bytes += allocated(child, metrics);
        } else if (file.getName().endsWith(".pma")) {
            metrics[0] += bytes;
        }
        return bytes;
    }

    @Override public void onCreate(Bundle args) {
        super.onCreate(args);
        start();
    }

    @Override public void onStart() {
        Context target = getTargetContext();
        Bundle report = new Bundle();
        try {
            UUID volume = target.getSystemService(StorageManager.class)
                    .getUuidForPath(target.getDataDir());
            StorageStats stats = target.getSystemService(StorageStatsManager.class)
                    .queryStatsForPackage(volume, target.getPackageName(), Process.myUserHandle());
            report.putLong("appBytes", stats.getAppBytes());
            report.putLong("dataBytes", stats.getDataBytes());
            report.putLong("cacheBytes", stats.getCacheBytes());
            long[] metrics = new long[1];
            report.putLong("webviewDisk", allocated(new File(target.getDataDir(), "app_webview"), metrics));
            report.putLong("webviewMetrics", metrics[0]);
            long gameDisk = 0;
            File[] files = target.getFilesDir().listFiles();
            if (files != null) {
                for (File file : files) {
                    if (file.getName().startsWith("pilot.")) gameDisk += allocated(file, new long[1]);
                }
            }
            report.putLong("gameDisk", gameDisk);
            report.putLong("historyDisk", allocated(new File(target.getFilesDir(), "history"), new long[1]));
            report.putLong("packsDisk", allocated(new File(target.getFilesDir(), "packs"), new long[1]));
            android.os.StatFs fs = new android.os.StatFs(target.getFilesDir().getAbsolutePath());
            report.putLong("blockSize", fs.getBlockSizeLong());
            report.putLong("freeDisk", fs.getAvailableBytes());
            finish(Activity.RESULT_OK, report);
        } catch (Exception failure) {
            report.putString("failure", failure.getClass().getName());
            finish(Activity.RESULT_CANCELED, report);
        }
    }
}
