// Pemanggil Gemini. Key dibaca dari import.meta.env.VITE_GEMINI_KEY.
// Jangan pernah log nilai key.

const MODEL = "gemini-3.8-flash";

export async function callGeminiAi(prompt = "", context = [], opts = {}) {
  const key = (import.meta.env.VITE_GEMINI_KEY || "").trim();
  if (!key) throw new Error("VITE_GEMINI_KEY belum ada di .env");

  const ctxText = Array.isArray(context) ? context.filter(Boolean).join("\n") : String(context || "");
  const system =
    opts.system ||
    "Anda AI Admin Zeevanna. Jawab singkat dalam bahasa Indonesia.";
  const mode = opts.mode || "admin";
  const temperature = typeof opts.temperature === "number" ? opts.temperature : 0.7;
  const maxOutputTokens = opts.maxOutputTokens || 1024;

  const text = [
    system,
    "Konteks Data:",
    ctxText || "-",
    `Mode: ${mode}`,
    "Permintaan Owner:",
    prompt || "Berikan ringkasan dan rekomendasi.",
  ].join("\n\n");

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": key,
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text }] }],
        generationConfig: { temperature, maxOutputTokens },
      }),
    }
  );

  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.error?.message || `Gemini HTTP ${res.status}`);

  const reply =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "Tidak ada respons dari Gemini.";
  return { reply, model: MODEL };
}
