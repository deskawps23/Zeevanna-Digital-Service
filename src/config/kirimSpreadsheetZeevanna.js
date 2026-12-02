const ENDPOINT_ZEEVANNA = (import.meta.env.VITE_ZEEVANNA_ENDPOINT || "").trim();

function rapikanPayloadFoto(payload = {}) {
  const { fotoHasil, ...sisaPayload } = payload || {};
  const adaFoto = Boolean(fotoHasil && (fotoHasil.dataUrl || fotoHasil.namaFile));
  const dataUrlMentah = adaFoto && typeof fotoHasil.dataUrl === "string" ? fotoHasil.dataUrl : "";
  // Batas aman sel Google Sheets adalah 50.000 karakter
  const fotoHasilDataUrl =
    dataUrlMentah.length <= 48000 ? dataUrlMentah : dataUrlMentah.slice(0, 48000);

  return {
    ...sisaPayload,
    statusFotoHasil: adaFoto ? "Ada Lampiran Foto" : "Tidak Ada Foto",
    namaFileFotoHasil: adaFoto ? fotoHasil.namaFile || "foto-hasil.jpg" : "-",
    fotoHasilDataUrl,
    fotoHasil: adaFoto
      ? {
          namaFile: fotoHasil.namaFile || "foto-hasil.jpg",
          tipe: fotoHasil.tipe || "image/jpeg",
          ukuranByte: fotoHasil.ukuranByte || dataUrlMentah.length,
          dataUrl: fotoHasilDataUrl,
        }
      : null,
  };
}

async function kirimKeEndpoint(tipeForm, payload = {}) {
  if (!ENDPOINT_ZEEVANNA) {
    throw new Error("VITE_ZEEVANNA_ENDPOINT belum dikonfigurasi.");
  }

  const payloadRapi = rapikanPayloadFoto(payload);

  const body = JSON.stringify({
    tipeForm,
    entitas: "Zeevanna Digital & Service",
    status: "active",
    ...payloadRapi,
  });

  await fetch(ENDPOINT_ZEEVANNA, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body,
  });

  return {
    ok: true,
    tipeForm,
    status: "active",
    statusFotoHasil: payloadRapi.statusFotoHasil,
    namaFileFotoHasil: payloadRapi.namaFileFotoHasil,
  };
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
