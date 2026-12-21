import fs from "node:fs";
import path from "node:path";

const inputArg = process.argv[2] || "my-fullband-songs.json";
const inputPath = path.resolve(process.cwd(), inputArg);
const catalogPath = path.resolve(process.cwd(), "src/data/deskawpsAlbums100.json");

if (!fs.existsSync(inputPath)) {
  console.error("File sumber tidak ditemukan:", inputPath);
  process.exit(1);
}

const raw = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const songs = Array.isArray(raw) ? raw : raw.songs || raw.items || [];
if (!songs.length) {
  console.error("Daftar lagu kosong di:", inputPath);
  process.exit(1);
}

const existing = fs.existsSync(catalogPath)
  ? JSON.parse(fs.readFileSync(catalogPath, "utf8"))
  : [];

const updated = Array.from({ length: 100 }, (_, i) => {
  const s = songs[i % songs.length];
  const prev = existing[i] || {};
  return {
    albumId: i + 1,
    title: String(s.title || prev.title || `Track #${i + 1}`).trim(),
    band: String(s.band || prev.band || "Indie Band").trim(),
    album: String(s.album || prev.album || "Indie Session").trim(),
    genre: String(s.genre || prev.genre || "Indie").trim(),
    durationSec: Number(s.durationSec) > 0 ? Number(s.durationSec) : Number(prev.durationSec) || 210,
    audioUrl: String(s.audioUrl || prev.audioUrl || "").trim(),
  };
});

fs.writeFileSync(catalogPath, JSON.stringify(updated, null, 2));
console.log("Sukses update 100 album dari:", inputArg);
console.log("Contoh album #1:", updated[0]);
