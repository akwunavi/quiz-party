package ru.quizparty.tv;

import org.json.JSONObject;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.DataInputStream;
import java.io.DataOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.RandomAccessFile;
import java.nio.ByteBuffer;
import java.nio.channels.FileChannel;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.nio.file.StandardOpenOption;
import java.util.Arrays;
import java.util.zip.CRC32;
import java.util.zip.GZIPInputStream;
import java.util.zip.GZIPOutputStream;

/**
 * Two bounded, independently readable copies of the latest acknowledged game.
 * Keep the LAN capabilities and future questions in private application storage.
 * Never replace an unrecoverable game with a new room.
 */
final class GameFile implements Room.Store {
    static final int TICK_MS = 1000;
    private static final int LIMIT = 6 * 1024 * 1024;
    private static final int MAGIC = 0x51505431;
    private static final int SLOT = 28;
    private static GameFile current;
    private final File dir, primary, mirror, timer, legacy;
    private final Room.Clock clock;
    private final Room.ChangedNetwork approval;
    private boolean opened, ticking, wrote;
    private long generation, deadline;
    private String pending;

    static final class Damaged extends IOException { }

    public Room.ChangedNetwork networkApproval() { return approval; }

    GameFile(File dir, Room.Clock clock) { this(dir,clock,null); }
    GameFile(File dir, Room.Clock clock, Room.ChangedNetwork approval) {
        this.approval=approval;
        this.dir = dir;
        this.clock = clock;
        primary = new File(dir, "pilot.json");
        mirror = new File(dir, "pilot.mirror");
        timer = new File(dir, "pilot.clock");
        legacy = new File(dir, "pilot.json.bak");
    }

    public File history() { return new File(dir, "history"); }

    private static final class Frame {
        long generation;
        String json;
    }

    private static Frame decode(File file, boolean plain) {
        if (!file.isFile() || file.length() == 0 || file.length() > LIMIT + 65536) return null;
        try {
            byte[] data = Files.readAllBytes(file.toPath());
            Frame frame = new Frame();
            if (plain && data[0] == '{') {
                // The original AtomicFile contained an uncompressed JSONObject.
                frame.json = new String(data, StandardCharsets.UTF_8);
            } else {
                try (DataInputStream in = new DataInputStream(new GZIPInputStream(new ByteArrayInputStream(data)))) {
                    if (in.readInt() != MAGIC) return null;
                    frame.generation = in.readLong();
                    int length = in.readInt();
                    if (frame.generation <= 0 || length < 1 || length > LIMIT) return null;
                    byte[] raw = new byte[length];
                    in.readFully(raw);
                    if (in.read() != -1) return null; // verify the gzip trailer, including generation
                    frame.json = new String(raw, StandardCharsets.UTF_8);
                }
            }
            return frame;
        } catch (IOException damaged) { return null; }
    }

    private static byte[] encode(long generation, String json) throws IOException {
        byte[] raw = json.getBytes(StandardCharsets.UTF_8);
        if (raw.length > LIMIT) throw new IOException("Game too large");
        ByteArrayOutputStream dst = new ByteArrayOutputStream();
        try (DataOutputStream out = new DataOutputStream(new GZIPOutputStream(dst))) {
            out.writeInt(MAGIC);
            out.writeLong(generation);
            out.writeInt(raw.length);
            out.write(raw);
        }
        return dst.toByteArray();
    }

    private void fence() throws IOException {
        if (current != this) throw new IOException("Stale listener");
    }

    public String read() throws Exception {
        synchronized (GameFile.class) {
            if (opened) throw new IOException("Already opened");
            opened = true;
            current = this;
            File staged = new File(dir, "pilot.json.new");
            if (!primary.exists() && !mirror.exists() && !legacy.exists()) {
                if (staged.exists() || timer.exists()) throw new Damaged();
                return null;
            }
            Frame a = decode(primary, !mirror.exists()), b = decode(mirror, false);
            if (legacy.exists() && !mirror.exists() && (a == null || a.generation == 0))
                a = decode(legacy, true); // pre-Android 11 AtomicFile rollback
            Frame best = a == null || b != null && b.generation > a.generation ? b : a;
            if (best == null) throw new Damaged();
            if (a != null && b != null && a.generation == b.generation && !a.json.equals(b.json))
                throw new Damaged();
            generation = best.generation;
            JSONObject state;
            try {
                state = new JSONObject(best.json);
                if (state.getInt("format") != 1) throw new Damaged();
            } catch (org.json.JSONException invalid) { throw new Damaged(); }
            boolean repaired = a == null || b == null || a.generation != b.generation;
            boolean recovered = recover(state);
            String json = recovered ? state.toString() : best.json;
            // TvServer commits only after Room checked the pack, roster and LAN origin.
            if (repaired || recovered) pending = json;
            return json;
        }
    }

    void ready() throws Exception {
        synchronized (GameFile.class) {
            fence();
            if (pending != null) save(pending);
            else {
                // Power may have failed while staging an unacknowledged change.
                File probe = new File(dir, "pilot.first");
                probe.delete();
                new File(dir, "pilot.second").delete();
                // A clean read alone says nothing about write access. Verify
                // the staging path before letting the first phone connect.
                if (!wrote) {
                    try { stage(probe,new byte[1]); }
                    finally { probe.delete(); }
                }
            }
        }
    }

    private static void stage(File file, byte[] bytes) throws IOException {
        try (FileOutputStream stream = new FileOutputStream(file)) {
            stream.write(bytes);
            stream.getFD().sync();
        }
        if (!Arrays.equals(bytes, Files.readAllBytes(file.toPath()))) throw new IOException("Snapshot verification");
    }

    private static void replace(File file, File target) throws IOException {
        Files.move(file.toPath(), target.toPath(), StandardCopyOption.ATOMIC_MOVE, StandardCopyOption.REPLACE_EXISTING);
    }

    public void save(String json) throws Exception {
        synchronized (GameFile.class) {
            fence();
            JSONObject next = new JSONObject(json);
            if (next.getInt("format") != 1) throw new Damaged();
            long until = next.getLong("paused") == 0 && "question".equals(next.getString("phase"))
                    && clock.boot().equals(next.optString("boot")) ? next.getLong("deadline") : 0;
            JSONObject live = next.optJSONObject("live");
            boolean active = until > 0 || live != null && live.optBoolean("clock", true) && !live.has("recoveredAt");
            long version = generation + 1;
            byte[] data = encode(version, json);
            File one = new File(dir, "pilot.first"), two = new File(dir, "pilot.second");
            try {
                // Reserve and verify both writes before either published copy changes.
                stage(one, data);
                stage(two, data);
                if (active) tick(version, clock.now());
                replace(one, primary);
                try {
                    replace(two, mirror);
                    legacy.delete();
                    new File(dir, "pilot.json.new").delete();
                    try (FileChannel folder = FileChannel.open(dir.toPath(), StandardOpenOption.READ)) {
                        folder.force(true);
                    }
                } catch (IOException uncertain) {
                    // The new copy may already exist. Never commit a stale in-memory draft over it.
                    current = null;
                    throw uncertain;
                }
            } finally {
                one.delete();
                two.delete();
            }
            generation = version;
            wrote = true;
            deadline = until;
            ticking = active;
            pending = null;
        }
    }

    // Only the two short clock slots change between gameplay actions. An idle TV
    // writes nothing. A checkpoint belongs to exactly one committed snapshot.
    void checkpoint() throws IOException {
        synchronized (GameFile.class) {
            fence();
            if (!ticking) return;
            long now = clock.now();
            tick(generation, now);
            if (deadline > 0 && now >= deadline) ticking = false;
        }
    }

    private static int checksum(byte[] bytes) {
        CRC32 crc = new CRC32();
        crc.update(bytes, 0, SLOT - 4);
        return (int) crc.getValue();
    }

    private void tick(long version, long now) throws IOException {
        ByteBuffer slot = ByteBuffer.allocate(SLOT);
        slot.putLong(version).putLong(now).putLong(System.currentTimeMillis());
        slot.putInt(checksum(slot.array()));
        try (RandomAccessFile file = new RandomAccessFile(timer, "rw")) {
            file.seek((version & 1L) * SLOT);
            file.write(slot.array());
            file.getFD().sync();
        }
    }

    private ByteBuffer lastTick() {
        if (generation == 0 || !timer.isFile()) return null;
        try (RandomAccessFile file = new RandomAccessFile(timer, "r")) {
            file.seek((generation & 1L) * SLOT);
            ByteBuffer slot = ByteBuffer.allocate(SLOT);
            file.readFully(slot.array());
            return slot.getLong(0) == generation && slot.getInt(SLOT - 4) == checksum(slot.array()) ? slot : null;
        } catch (IOException invalid) { return null; }
    }

    private boolean recover(JSONObject state) throws Exception {
        JSONObject live = state.optJSONObject("live");
        if (live != null) {
            if (live.has("recoveredAt")) return false;
            ByteBuffer slot = lastTick();
            long saved = live.getLong("savedAt");
            live.put("recoveredAt", slot == null ? saved : Math.max(saved, slot.getLong(16)));
            return true;
        }
        if (!"question".equals(state.getString("phase")) || state.getLong("paused") > 0) return false;
        // A killed process on a running TV loses its renderer just like
        // a power cut. Wall time while the app was down is not play time.
        ByteBuffer slot = lastTick();
        // Missing or damaged clock, and the final uncertain second, fail closed.
        // Old snapshots still retain every confirmed answer.
        long left = slot == null ? 0 : state.getLong("deadline") - slot.getLong(8);
        state.remove("move");
        state.put("rev", state.getInt("rev") + 1);
        if (left > TICK_MS) state.put("paused", left);
        else state.put("phase", "closed").put("deadline", 0L);
        return true;
    }
}
