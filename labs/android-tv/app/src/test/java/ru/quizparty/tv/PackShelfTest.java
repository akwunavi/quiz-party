package ru.quizparty.tv;

import org.json.JSONArray;
import org.json.JSONObject;
import org.junit.Before;
import org.junit.Rule;
import org.junit.Test;
import org.junit.rules.TemporaryFolder;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.nio.file.Files;
import java.security.MessageDigest;

import static org.junit.Assert.*;

/** Real files, controlled free-space readings. Media decoding is a separate layer. */
public class PackShelfTest {
    @Rule public TemporaryFolder temp = new TemporaryFolder();
    private final byte[] a = {1, 2, 3}, b = {4, 5, 6, 7};
    private File dir;
    private PackShelf shelf;
    private long free = 2L << 30;

    @Before public void init() throws Exception {
        dir = temp.newFolder();
        reopen();
    }

    private void reopen() throws Exception {
        shelf = new PackShelf(dir, () -> free);
    }

    private static String hash(byte[] bytes) throws Exception {
        StringBuilder text = new StringBuilder();
        for (byte value : MessageDigest.getInstance("SHA-256").digest(bytes))
            text.append(String.format("%02x", value & 255));
        return text.toString();
    }

    private static JSONObject pack(String id, int revision, byte[]... items) throws Exception {
        JSONArray files = new JSONArray(), questions = new JSONArray();
        for (byte[] bytes : items) {
            files.put(new JSONObject().put("hash", hash(bytes)).put("bytes", bytes.length)
                    .put("mime", "image/png"));
            questions.put(new JSONObject().put("text", "Вопрос " + (questions.length() + 1))
                    .put("options", new JSONArray(new String[]{"Январь", "Март", "Май", "Июль"}))
                    .put("correct", 0).put("media", hash(bytes)));
        }
        return new JSONObject().put("format", 1).put("id", id).put("title", "Квиз " + id)
                .put("seconds", 30).put("revision", revision).put("questions", questions).put("files", files);
    }

    private void put(byte[] bytes) throws Exception {
        shelf.put(hash(bytes), bytes.length, new ByteArrayInputStream(bytes));
    }

    private void installFirst() throws Exception {
        JSONObject first = pack("alpha", 1, a);
        assertTrue(shelf.plan(first).getBoolean("ready"));
        put(a);
        shelf.commit(first);
    }

    @Test public void sharedMediaAndMetadataOnlyUpdate() throws Exception {
        installFirst();
        JSONObject renamed = pack("alpha", 2, a).put("title", "Другое название");
        assertEquals(0, shelf.plan(renamed).getLong("download"));
        shelf.commit(renamed);
        shelf.commit(renamed);
        JSONObject second = pack("beta", 1, a, b);
        assertEquals(b.length, shelf.plan(second).getLong("download"));
        put(b);
        shelf.commit(second);
        reopen();
        assertEquals(2, shelf.list().length());
        assertEquals(0, shelf.list().getJSONObject(0).getLong("reclaim"));
        assertEquals(b.length, shelf.list().getJSONObject(1).getLong("reclaim"));
        shelf.remove("alpha");
        assertNull(shelf.get("alpha"));
        shelf.verify(shelf.get("beta"));
        assertEquals(a.length + b.length, shelf.list().getJSONObject(0).getLong("reclaim"));
        shelf.remove("beta");
        assertFalse(shelf.file(hash(a)).exists());
        assertFalse(shelf.file(hash(b)).exists());
    }

    @Test public void partialRetryCancelAndRestart() throws Exception {
        installFirst();
        JSONObject update = pack("alpha", 2, b);
        shelf.plan(update);
        assertThrows(Room.Refused.class, () -> put(a));
        assertThrows(Room.Refused.class, () -> shelf.put(hash(b), b.length, new ByteArrayInputStream(a)));
        assertThrows(Room.Refused.class, () -> shelf.put(hash(b), b.length, new ByteArrayInputStream(new byte[4])));
        // A second full upload cannot accidentally append to the saved prefix.
        assertEquals(3L, shelf.offset(hash(b)));
        assertThrows(Room.Refused.class, () -> shelf.put(hash(b), 1, new ByteArrayInputStream(new byte[1])));
        assertFalse(new File(dir, hash(b) + ".part").exists());
        assertEquals(0L, shelf.offset(hash(b)));
        assertThrows(Room.Refused.class, () -> shelf.commit(update));
        put(b);
        assertEquals(0, shelf.plan(update).getJSONArray("missing").length());
        shelf.cancel();
        assertFalse(shelf.file(hash(b)).exists());
        shelf.plan(update);
        put(b);
        PackShelf stale = shelf;
        reopen();
        assertThrows(Room.Refused.class, () -> stale.commit(update));
        assertEquals(1, shelf.get("alpha").getInt("revision"));
        assertTrue(shelf.file(hash(b)).exists());
        shelf.verify(shelf.get("alpha"));
        assertEquals(0, shelf.plan(update).getLong("download"));
        shelf.cancel();
        assertFalse(shelf.file(hash(b)).exists());
        assertNull(shelf.temporary());
    }

    @Test public void noDowngradeNoTamperingAndNoOrphans() throws Exception {
        installFirst();
        JSONObject next = pack("alpha", 2, b);
        assertThrows(Room.Refused.class, () -> shelf.file("../pilot.json"));
        assertThrows(Room.Refused.class, () -> shelf.plan(pack("alpha", 1, b)));
        shelf.plan(next);
        put(b);
        shelf.verify(next);
        Files.write(shelf.file(hash(b)).toPath(), new byte[b.length]);
        assertThrows(Room.Refused.class, () -> shelf.commit(next));
        shelf.verify(shelf.get("alpha"));
        assertEquals(1, shelf.get("alpha").getInt("revision"));
        assertEquals(b.length, shelf.plan(next).getLong("download"));
        put(b);
        shelf.commit(next);
        assertFalse(shelf.file(hash(a)).exists());
        assertThrows(Room.Refused.class, () -> shelf.plan(pack("alpha", 1, a)));
        assertThrows(Room.Refused.class, () -> shelf.plan(pack("alpha", 2, b).put("title", "Подмена")));
        shelf.get("alpha").put("revision", 200);
        assertEquals(2, shelf.get("alpha").getInt("revision"));
    }

    @Test public void reserveAtPlanUploadAndPublication() throws Exception {
        installFirst();
        JSONObject next = pack("alpha", 2, b);
        long peak = shelf.plan(next).getLong("required");
        assertTrue(peak >= (512L << 20) + b.length);
        free = peak - 1;
        assertFalse(shelf.plan(next).getBoolean("ready"));
        assertThrows(Room.Refused.class, () -> put(b));
        free = peak;
        assertTrue(shelf.plan(next).getBoolean("ready"));
        put(b);
        free = PackShelf.RESERVE;
        assertThrows(Room.Refused.class, () -> shelf.commit(next));
        reopen();
        assertEquals(1, shelf.get("alpha").getInt("revision"));
        assertArrayEquals(a, Files.readAllBytes(shelf.file(hash(a)).toPath()));
    }

    @Test public void estimateLargePackAgainstTwoGigabytesAndExtraFiles() throws Exception {
        JSONObject heavy = pack("film", 1, a);
        JSONArray files = heavy.getJSONArray("files");
        JSONArray questions = heavy.getJSONArray("questions");
        for (int i = 0; i < 8; i++) {
            String id = hash(new byte[]{(byte) i});
            files.put(i, new JSONObject().put("hash", id).put("bytes", 128L << 20).put("mime", "video/mp4"));
            questions.put(i, new JSONObject(questions.getJSONObject(0).toString()).put("media", id));
        }
        PackSpec.validate(heavy);
        JSONObject estimate = shelf.estimate(heavy);
        assertEquals(1L << 30, estimate.getLong("download"));
        assertTrue(estimate.getBoolean("ready"));
        assertTrue(estimate.getLong("required") > (1536L << 20));
        assertEquals(estimate.getLong("required"), shelf.plan(heavy).getLong("required"));
        free = 1536L << 20;
        assertFalse(shelf.estimate(heavy).getBoolean("ready"));
        assertFalse(shelf.plan(heavy).getBoolean("ready"));
        assertEquals(0, dir.listFiles().length);
    }

    @Test public void exactPeakWithFragmentedReads() throws Exception {
        JSONObject q = pack("x", 1, a);
        free = shelf.plan(q).getLong("required");
        shelf.put(hash(a), a.length, new ByteArrayInputStream(a) {
            @Override public int read(byte[] dst, int off, int len) {
                if (pos == 1) free -= 4096;
                return super.read(dst, off, 1);
            }
        });
        shelf.commit(q);
        shelf.verify(shelf.get("x"));
    }

    @Test public void spaceCanDisappearDuringLastWrite() throws Exception {
        final int[] checks = {0};
        shelf = new PackShelf(dir, () -> ++checks[0] >= 3 ? PackShelf.RESERVE : free);
        JSONObject q = pack("x", 1, a);
        shelf.plan(q);
        checks[0] = 0;
        assertThrows(Room.Refused.class, () -> shelf.put(hash(a), a.length, new ByteArrayInputStream(a)));
        assertFalse(new File(dir, "upload.part").exists());
        assertFalse(shelf.file(hash(a)).exists());
    }

    @Test public void brokenIndexNeverTriggersCollection() throws Exception {
        installFirst();
        File index = new File(dir, "alpha.json");
        Files.write(index.toPath(), new byte[]{'{'});
        reopen();
        assertTrue(shelf.damaged());
        assertNull(shelf.get("alpha"));
        assertThrows(Room.Refused.class, () -> shelf.plan(pack("alpha", 1, a)));
        JSONObject other = pack("beta", 1, b);
        shelf.plan(other);
        put(b);
        shelf.commit(other);
        reopen();
        shelf.verify(shelf.get("beta"));
        assertArrayEquals(a, Files.readAllBytes(shelf.file(hash(a)).toPath()));
        assertArrayEquals(new byte[]{'{'}, Files.readAllBytes(index.toPath()));
    }
    @Test public void resumeAfterPowerLossChargesOnlyTailAndProtectsInstalledGame() throws Exception {
        installFirst();
        byte[] large = new byte[192 * 1024 + 19];
        new java.util.Random(99).nextBytes(large);
        int prefix = 64 * 1024 + 5;
        String hash = hash(large);
        JSONObject next = pack("alpha", 2, a, large);
        long peak = shelf.plan(next).getLong("required");
        assertThrows(Room.Refused.class, () -> shelf.put(hash, large.length,
                new ByteArrayInputStream(large, 0, prefix)));
        reopen();
        shelf.verify(shelf.get("alpha"));
        assertEquals(1, shelf.get("alpha").getInt("revision"));
        JSONObject preview = shelf.estimate(next);
        assertEquals(prefix, preview.getLong("resume"));
        assertEquals(large.length - prefix, preview.getLong("download"));
        String stale = shelf.temporary().getString("token");
        JSONObject again = shelf.plan(next);
        assertEquals(a.length, again.getLong("reused"));
        assertEquals(prefix, again.getJSONObject("offsets").getLong(hash));
        assertEquals(preview.getLong("required"), again.getLong("required"));
        assertTrue(again.getLong("required") <= peak - 64 * 1024);
        assertThrows(Room.Refused.class, () -> shelf.clear(stale));
        free = again.getLong("required") - 1;
        assertThrows(Room.Refused.class, () -> shelf.offset(hash));
        free++;
        shelf.put(hash, large.length - prefix, new ByteArrayInputStream(large, prefix, large.length - prefix));
        assertThrows(Room.Refused.class, () -> shelf.offset(hash));
        shelf.commit(next);
        reopen();
        assertEquals(2, shelf.get("alpha").getInt("revision"));
        shelf.verify(shelf.get("alpha"));
        assertNull(shelf.temporary());
        assertEquals(3, dir.listFiles().length);
    }

    @Test public void recoveryChecksCompletePrefixAndClearsOnlyUnpublishedBytes() throws Exception {
        installFirst();
        JSONObject beta = pack("beta", 3, a, b);
        shelf.plan(beta);
        put(b);
        // Power cut after the last byte reached disk but before the asset rename.
        Files.move(shelf.file(hash(b)).toPath(), new File(dir, hash(b) + ".part").toPath());
        reopen();
        assertNull(shelf.get("beta"));
        assertEquals(0L, shelf.plan(beta).getLong("download"));
        shelf.pause();
        shelf.clear(shelf.temporary().getString("token"));
        assertFalse(shelf.file(hash(b)).exists());
        shelf.verify(shelf.get("alpha"));
        assertEquals(2, dir.listFiles().length);
    }

    @Test public void invalidResumeMetadataCannotReplaceOrDeleteInstalledFiles() throws Exception {
        installFirst();
        JSONObject next = pack("alpha", 2, b);
        shelf.plan(next);
        put(b);
        Files.write(new File(dir, "download.pending").toPath(), new byte[]{'{'});
        assertThrows(Room.Refused.class, () -> shelf.commit(next));
        reopen();
        assertNull(shelf.temporary());
        assertEquals(1, shelf.get("alpha").getInt("revision"));
        shelf.verify(shelf.get("alpha"));
        assertFalse(shelf.file(hash(b)).exists());
    }
}
