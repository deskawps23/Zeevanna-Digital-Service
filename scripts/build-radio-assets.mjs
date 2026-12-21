import fs from "node:fs";
import path from "node:path";

function writeFullBandWav(filePath, durationSec, baseFreq) {
  const sampleRate = 22050;
  const numSamples = Math.floor(sampleRate * durationSec);
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = numSamples * blockAlign;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write("RIFF", 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write("WAVE", 8);
  buffer.write("fmt ", 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write("data", 36);
  buffer.writeUInt32LE(dataSize, 40);

  const chords = [
    [1, 1.25, 1.5],
    [0.75, 0.9375, 1.125],
    [0.8333, 1.0, 1.25],
    [1.125, 1.4, 1.6667],
  ];

  for (let i = 0; i < numSamples; i += 1) {
    const t = i / sampleRate;
    const bar = Math.floor(t / 2) % chords.length;
    const beatPos = (t % 0.5) / 0.5;
    const bass = Math.sin(2 * Math.PI * baseFreq * 0.5 * chords[bar][0] * t) * 0.25;
    const chord = chords[bar];
    const pad =
      (Math.sin(2 * Math.PI * baseFreq * chord[0] * t) +
        Math.sin(2 * Math.PI * baseFreq * chord[1] * t) +
        Math.sin(2 * Math.PI * baseFreq * chord[2] * t)) *
      0.08;
    const kickEnv = Math.exp(-beatPos * 9);
    const kick = Math.sin(2 * Math.PI * (95 * kickEnv + 38) * t) * kickEnv * 0.22;
    const hat = (((i * 73) % 19) / 19) * 0.025 * Math.exp(-beatPos * 14);
    const fadeIn = Math.min(1, t / 0.4);
    const fadeOut = Math.min(1, (durationSec - t) / 0.6);
    const sample = Math.max(-1, Math.min(1, (bass + pad + kick + hat) * fadeIn * fadeOut));
    buffer.writeInt16LE(Math.floor(sample * 32767), 44 + i * 2);
  }
  fs.writeFileSync(filePath, buffer);
}

const audioFiles = [
  { file: "band-set-1.wav", freq: 220, sec: 18 },
  { file: "band-set-2.wav", freq: 246.94, sec: 18 },
  { file: "band-set-3.wav", freq: 196.0, sec: 18 },
];

for (const item of audioFiles) {
  writeFullBandWav(path.resolve("public/audio", item.file), item.sec, item.freq);
}

const BANDS = [
  { band: "Kala Senja Band", genre: "Indie Rock Band" },
  { band: "Suara Kota Indie", genre: "Alternative Band" },
  { band: "Gema Budaya Collective", genre: "Ethno Pop Band" },
  { band: "Pulosari Groove", genre: "Funk Band" },
  { band: "Ujung Kulon Echo", genre: "Post-Rock Band" },
  { band: "Banten Harmoni", genre: "Pop Band" },
];

const TITLES = [
  "Langkah Pertama di Pandeglang",
  "Cahaya Pagi di Ujung Kulon",
  "Cerita dari Ruang Santai",
  "Angin Sore Majasari",
  "Jejak Nada Nusantara",
  "Senja di Kaki Pulosari",
];

const albums = Array.from({ length: 100 }, (_, idx) => {
  const num = idx + 1;
  const code = String(num).padStart(3, "0");
  const bandInfo = BANDS[idx % BANDS.length];
  return {
    albumId: `ALB-${code}`,
    albumNumber: num,
    album: `Album ${String(num).padStart(2, "0")} - ${bandInfo.genre}`,
    band: bandInfo.band,
    genre: bandInfo.genre,
    title: `${TITLES[idx % TITLES.length]} #${num}`,
    durationSec: 180 + (idx % 45),
    royaltyFree: true,
    audioUrl: `/audio/${audioFiles[idx % audioFiles.length].file}`,
  };
});

fs.writeFileSync(path.resolve("src/data/deskawpsAlbums100.json"), JSON.stringify(albums, null, 2), "utf8");
console.log("Audio lokal & 100 album siap.");
