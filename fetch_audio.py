import json, os, urllib.parse, urllib.request

meta_url = "https://archive.org/metadata/100_free_royalty_background_music_tracks"
req = urllib.request.Request(meta_url, headers={"User-Agent": "Mozilla/5.0"})
with urllib.request.urlopen(req, timeout=15) as resp:
    data = json.loads(resp.read().decode("utf-8"))

files = [
    f["name"]
    for f in data.get("files", [])
    if f.get("name", "").lower().endswith((".mp3", ".ogg", ".wav"))
][:5]

print("Trek terpilih:", files)
for idx, name in enumerate(files, start=1):
    encoded = urllib.parse.quote(name)
    url = f"https://archive.org/download/100_free_royalty_background_music_tracks/{encoded}"
    out_name = f"track-{idx:02d}{os.path.splitext(name)[1].lower()}"
    out_path = os.path.join("public/audio", out_name)
    print(f"[{idx}/{len(files)}] Mengunduh {name} -> {out_path} ...")
    r = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(r, timeout=25) as audio_resp, open(out_path, "wb") as f_out:
        f_out.write(audio_resp.read())
    print("  Selesai:", os.path.getsize(out_path), "bytes")
