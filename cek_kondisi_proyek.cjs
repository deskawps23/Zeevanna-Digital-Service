const fs = require("fs");

const files = [
  "src/components/PublicLanding.jsx",
  "src/components/RuangSantaiLive.jsx"
];

for (const file of files) {
  console.log("\n=== " + file + " ===");
  if (!fs.existsSync(file)) {
    console.log("FILE TIDAK ADA");
    continue;
  }
  const text = fs.readFileSync(file, "utf8");
  console.log("Panjang karakter:", text.length);
  console.log("Baris pertama:", text.split("\n")[0]);
  console.log("Ada vannaPayOpen?:", text.includes("vannaPayOpen"));
  console.log("Ada RuangSantaiLive?:", text.includes("RuangSantaiLive"));
}
