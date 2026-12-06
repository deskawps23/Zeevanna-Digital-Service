import json
import os
import urllib.error
import urllib.request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
HISTORY_FILE = os.path.join(BASE_DIR, "chat_history.json")
API_KEY = (
    os.environ.get("PYRELFLY_API_KEY")
    or os.environ.get("GEMINI_API_KEY")
    or ""
).strip()
MODEL = os.environ.get("GEMINI_MODEL", "gemini-2.5-flash").strip()

def load_history():
    if not os.path.exists(HISTORY_FILE):
        return []
    try:
        with open(HISTORY_FILE, "r", encoding="utf-8") as f:
            return json.load(f)
    except Exception:
        return []

def save_history(history):
    with open(HISTORY_FILE, "w", encoding="utf-8") as f:
        json.dump(history[-30:], f, ensure_ascii=False, indent=2)

def ask_model(history):
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent?key={API_KEY}"
    contents = [
        {"role": item["role"], "parts": [{"text": item["text"]}]}
        for item in history[-12:]
    ]
    req = urllib.request.Request(
        url,
        data=json.dumps({"contents": contents}).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    parts = data.get("candidates", [{}])[0].get("content", {}).get("parts", [])
    return "".join(p.get("text", "") for p in parts).strip() or "(Respons kosong)"

def main():
    history = load_history()
    print("Chat Python siap. Ketik 'exit' untuk keluar atau 'reset' untuk hapus riwayat.")
    while True:
        try:
            msg = input("Anda> ").strip()
        except (EOFError, KeyboardInterrupt):
            print("\nKeluar.")
            break
        if not msg:
            continue
        if msg.lower() in ("exit", "quit"):
            break
        if msg.lower() == "reset":
            history = []
            save_history(history)
            print("[Riwayat dihapus]\n")
            continue

        history.append({"role": "user", "text": msg})
        if not API_KEY:
            reply = f"[Mode lokal - API key belum diset] Pesan: {msg}"
        else:
            try:
                reply = ask_model(history)
            except urllib.error.HTTPError as e:
                reply = f"[HTTP {e.code}] {e.read().decode('utf-8', errors='ignore')}"
            except Exception as e:
                reply = f"[Error] {e}"

        print(f"\nAsisten> {reply}\n")
        history.append({"role": "model", "text": reply})
        save_history(history)

if __name__ == "__main__":
    main()
