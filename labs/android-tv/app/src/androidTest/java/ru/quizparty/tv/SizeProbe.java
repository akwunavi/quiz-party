package ru.quizparty.tv;

import android.app.Activity;
import android.app.Instrumentation;
import android.app.usage.StorageStats;
import android.app.usage.StorageStatsManager;
import android.content.Context;
import android.os.Bundle;
import android.os.Process;
import android.os.storage.StorageManager;

import java.util.UUID;

/** Runs only on the disposable emulator, at explicit process boundaries. */
public final class SizeProbe extends Instrumentation {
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
            finish(Activity.RESULT_OK, report);
        } catch (Exception failure) {
            report.putString("failure", failure.getClass().getName());
            finish(Activity.RESULT_CANCELED, report);
        }
    }
}
