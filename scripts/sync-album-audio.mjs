import fs from "node:fs";
import path from "node:path";

const audioDir = path.resolve(process.cwd(), "public/audio");
const catalogPath = path.resolve(process.cwd(), "src/data/deskawpsAlbums100.json");

const files = fs.existsSync(audioDir)
  ? fs
      .readdirSync(audioDir)
      .filter((f) => /\.(mp3|wav|ogg|m4a|aac|webm)$/i.test(f))
      .sort()
  : [];

if (!files.length) {
  console.warn("Peringatan: Tidak ada file audio di public/audio/.");
  process.exit(0);
}

const albums = fs.existsSync(catalogPath)
  ? JSON.parse(fs.readFileSync(catalogPath, "utf8"))
  : [];

const total = Math.max(100, albums.length);
const synced = Array.from({ length: total }, (_, i) => {
  const item = albums[i] || {
    albumId: i + 1,
    title: `Track #${i + 1}`,
    band: "Indie Band",
    album: "Indie Session",
    genre: "Indie",
    durationSec: 210,
  };
  return {
    ...item,
    albumId: i + 1,
    audioUrl: `/audio/${files[i % files.length]}`,
  };
});

fs.writeFileSync(catalogPath, JSON.stringify(synced, null, 2));
console.log(`Sinkron ${synced.length} slot album dengan ${files.length} file di public/audio/:`, files);
