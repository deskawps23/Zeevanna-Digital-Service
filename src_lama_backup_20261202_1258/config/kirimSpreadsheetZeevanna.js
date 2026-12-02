const ENDPOINT_ZEEVANNA = (import.meta.env.VITE_ZEEVANNA_ENDPOINT || "").trim();

async function kirimKeEndpoint(tipeForm, payload = {}) {
  if (!ENDPOINT_ZEEVANNA) {
    throw new Error("VITE_ZEEVANNA_ENDPOINT belum dikonfigurasi.");
  }

  const body = JSON.stringify({
    tipeForm,
    status: "active",
    ...payload,
  });

  await fetch(ENDPOINT_ZEEVANNA, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body,
  });

  return { ok: true, tipeForm, status: "active" };
}

export function kirimFormPelangganZeevanna(dataPelanggan) {
  return kirimKeEndpoint("FormPelanggan", dataPelanggan);
}

export function kirimFormTimMitraZeevanna(dataMitra) {
  return kirimKeEndpoint("FormTimMitra", dataMitra);
}

export function kirimOrderZeevannaJek(dataJek) {
  return kirimKeEndpoint("ZeevannaJek", dataJek);
}
