package ru.quizparty.tv;

import org.junit.Test;
import org.junit.Assume;
import java.io.File;
import java.io.FileInputStream;
import java.util.concurrent.TimeUnit;
import static org.junit.Assert.*;

/** The same Java listener, assets, tokens and state as the APK. No Android emulator here. */
public class BrowserTest {
    @Test public void offlinePhones() throws Exception {
        run("scripts/tv-pilot/check.cjs");
    }
    @Test public void sharedGame() throws Exception {
        run("scripts/tv-pilot/live/rehearse.cjs");
    }
    @Test public void privateLibrary() throws Exception {
        run("scripts/tv-pilot/catalog-check.cjs");
    }
    private void run(String script) throws Exception {
        String root = System.getenv("QUIZ_TV_TEST_ROOT");
        Assume.assumeTrue(root != null);
        String packed = System.getenv("QUIZ_TV_PACKED");
        File assets = packed == null ? new File(root, "labs/android-tv/app/src/main/assets") : new File(packed);
        File theatre = new File(root, "public/theatre");
        Room.Store disk = new Room.Store() {
            final File archive = java.nio.file.Files.createTempDirectory("results").toFile();
            public File history() { return archive; }
            String state;
            public String read() { return state; }
            public void save(String value) { state = value; }
        };
        if (script.endsWith("catalog-check.cjs")) {
            Results.archive(disk.history(), "{\"id\":\"1766111000000-0123456789abcdef01234567\",\"ended\":1766111000000,"
                    + "\"schema\":2,\"count\":1,\"counted\":[true],\"pack\":\"pilot\",\"title\":\"ТВ\",\"revision\":1,"
                    + "\"teams\":[{\"name\":\"Игроки\",\"points\":[1.5],\"score\":1.5}]}");
            Results.archive(disk.history(), "{\"id\":\"1766110000000-0123456789abcdef01234567\",\"ended\":1766110000000,"
                    + "\"schema\":2,\"count\":1,\"counted\":[true],\"pack\":\"from-other\",\"title\":\"ТВ\",\"revision\":1,"
                    + "\"_origin\":\"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\","
                    + "\"teams\":[{\"name\":\"Игроки\",\"points\":[1],\"score\":1}]}");
        }
        LanServer app = new LanServer("127.0.0.1", 17331, name -> {
            File file = new File(assets, name);
            return new FileInputStream(packed != null || file.exists() ? file : new File(theatre, name));
        }, disk, System::currentTimeMillis,
                new PackShelf(java.nio.file.Files.createTempDirectory("stage").toFile()),
                new RemotePacks("http://127.0.0.1:17332/manifest.json"), (file, type) -> file.isFile());
        app.start(5000, true);
        try {
            ProcessBuilder pb = new ProcessBuilder("node", script);
            pb.directory(new File(root)).inheritIO();
            pb.environment().put("SCREEN_URL", app.screenUrl());
            Process run = pb.start();
            if (!run.waitFor(660, TimeUnit.SECONDS)) {
                run.destroyForcibly();
                fail("Timed out waiting for the TV rehearsal");
            }
            assertEquals(0, run.exitValue());
        } finally {
            app.stop();
        }
    }
}
