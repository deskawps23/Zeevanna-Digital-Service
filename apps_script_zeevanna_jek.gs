const ZVN_SPREADSHEET_ID = '1CEMACd79hPIYmgAVay4AQHKmG0_ZFAN7-FknVn99Tu8';

function getZvnSpreadsheet_() {
  return SpreadsheetApp.openById(ZVN_SPREADSHEET_ID);
}

function setupZeevannaJekSheets() {
  const ss = getZvnSpreadsheet_();

  const driverHeaders = [
    'id_driver',
    'tanggal_daftar',
    'nama_lengkap',
    'no_wa',
    'kecamatan_zona_1',
    'alamat_domisili',
    'jenis_kendaraan',
    'plat_nomor',
    'dokumen_verifikasi',
    'status_mitra',
    'catatan_admin'
  ];

  const tripHeaders = [
    'id_trip',
    'tanggal_trip',
    'jam_trip',
    'id_driver',
    'nama_driver',
    'kecamatan_zona_1',
    'jarak_km',
    'tarif_dasar',
    'biaya_jarak',
    'total_tarif',
    'bagian_driver',
    'bagian_kas_admin',
    'metode_bayar',
    'status_rekap_20wib',
    'saldo_tunai_driver',
    'status_pencairan'
  ];

  const jekOrderHeaders = [
    'timestamp',
    'referensi',
    'layanan',
    'nama',
    'kontak',
    'koordJemput',
    'koordTujuan',
    'patokanJemput',
    'patokanTujuan',
    'jarak',
    'estimasiTarif',
    'catatan',
    'zona',
    'status',
    'raw_json'
  ];

  const layananOrderHeaders = [
    'timestamp',
    'referensi',
    'layanan',
    'tipeLayanan',
    'nama',
    'kontak',
    'kecamatan',
    'alamatDetail',
    'catatan',
    'zona',
    'status',
    'raw_json'
  ];

  ensureSheetWithHeaders_(ss, 'Mitra_Driver', driverHeaders);
  ensureSheetWithHeaders_(ss, 'Zeevanna_Jek_Trip', tripHeaders);
  ensureSheetWithHeaders_(ss, 'Zeevanna_Jek_Order', jekOrderHeaders);
  ensureSheetWithHeaders_(ss, 'Order_Layanan_Zeevanna', layananOrderHeaders);
}

function updateZeevannaJekPayoutColumns() {
  const ss = getZvnSpreadsheet_();
  const sh = ss.getSheetByName('Zeevanna_Jek_Trip');
  if (!sh) return;

  const extraHeaders = [
    'batas_tunai_driver',
    'status_kliring_harian',
    'nominal_transfer_non_tunai',
    'tanggal_kliring',
    'catatan_kliring'
  ];

  const lastCol = Math.max(sh.getLastColumn(), 1);
  const currentHeaders = sh.getRange(1, 1, 1, lastCol).getValues()[0];

  extraHeaders.forEach((h) => {
    if (currentHeaders.indexOf(h) === -1) {
      const nextCol = sh.getLastColumn() + 1;
      sh.getRange(1, nextCol).setValue(h);
    }
  });
}

function ensureSheetWithHeaders_(ss, name, headers) {
  let sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
  }
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, headers.length).setValues([headers]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    const action = String(data.action || '').trim();
    const referensi = String(data.referensi || '').trim();

    if (action === 'register_driver') {
      return jsonResponse_(handleDriverRegistration_(data));
    }

    if (referensi.indexOf('JEK-') === 0 || (data.koordJemput && data.koordTujuan)) {
      return jsonResponse_(handleJekOrder_(data, raw));
    }

    if (referensi.indexOf('PDG-') === 0 || data.tipeLayanan || data.layanan) {
      return jsonResponse_(handleLayananOrder_(data, raw));
    }

    return jsonResponse_({
      ok: false,
      message: 'Payload atau aksi tidak dikenali: ' + (action || referensi || 'kosong')
    });
  } catch (err) {
    return jsonResponse_({
      ok: false,
      message: err && err.message ? err.message : String(err)
    });
  }
}

function handleJekOrder_(data, raw) {
  setupZeevannaJekSheets();
  const ss = getZvnSpreadsheet_();
  const sh = ss.getSheetByName('Zeevanna_Jek_Order');
  const tz = Session.getScriptTimeZone() || 'Asia/Jakarta';
  const timestamp = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');
  const status = String(data.status || 'active').trim().toLowerCase() === 'active' ? 'active' : String(data.status || 'active').trim();

  sh.appendRow([
    timestamp,
    String(data.referensi || '').trim(),
    String(data.layanan || '').trim(),
    String(data.nama || '').trim(),
    String(data.kontak || '').trim(),
    String(data.koordJemput || '').trim(),
    String(data.koordTujuan || '').trim(),
    String(data.patokanJemput || '-').trim(),
    String(data.patokanTujuan || '-').trim(),
    String(data.jarak || '').trim(),
    String(data.estimasiTarif || '').trim(),
    String(data.catatan || '').trim(),
    String(data.zona || 'Zeevanna Jek • Koordinat Pandeglang').trim(),
    status,
    raw
  ]);

  return {
    ok: true,
    sheet: 'Zeevanna_Jek_Order',
    referensi: String(data.referensi || '').trim(),
    status: status,
    message: 'Order Zeevanna Jek berhasil dicatat.'
  };
}

function handleLayananOrder_(data, raw) {
  setupZeevannaJekSheets();
  const ss = getZvnSpreadsheet_();
  const sh = ss.getSheetByName('Order_Layanan_Zeevanna');
  const tz = Session.getScriptTimeZone() || 'Asia/Jakarta';
  const timestamp = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');
  const status = String(data.status || 'active').trim().toLowerCase() === 'active' ? 'active' : String(data.status || 'active').trim();

  sh.appendRow([
    timestamp,
    String(data.referensi || '').trim(),
    String(data.layanan || '').trim(),
    String(data.tipeLayanan || '').trim(),
    String(data.nama || '').trim(),
    String(data.kontak || '').trim(),
    String(data.kecamatan || '').trim(),
    String(data.alamatDetail || '-').trim(),
    String(data.catatan || '').trim(),
    String(data.zona || 'Pilot Zona 1 (Kab. Pandeglang)').trim(),
    status,
    raw
  ]);

  return {
    ok: true,
    sheet: 'Order_Layanan_Zeevanna',
    referensi: String(data.referensi || '').trim(),
    status: status,
    message: 'Order layanan Zeevanna berhasil dicatat.'
  };
}

function handleDriverRegistration_(data) {
  setupZeevannaJekSheets();
  const ss = getZvnSpreadsheet_();
  const sh = ss.getSheetByName('Mitra_Driver');

  const lastRow = sh.getLastRow();
  const nextNum = Math.max(1, lastRow);
  const idDriver = 'DRV-ZVN-' + String(nextNum).padStart(3, '0');
  const tz = Session.getScriptTimeZone() || 'Asia/Jakarta';
  const tanggalDaftar = Utilities.formatDate(new Date(), tz, 'yyyy-MM-dd HH:mm:ss');

  const nama = String(data.nama_lengkap || '').trim();
  const noWa = String(data.no_wa || '').trim();
  const kec = String(data.kecamatan_zona_1 || '').trim();
  const alamat = String(data.alamat_domisili || '').trim();
  const kendaraan = String(data.jenis_kendaraan || '').trim();
  const plat = String(data.plat_nomor || '').trim();
  const statusMitra = 'Menunggu Verifikasi';

  sh.appendRow([
    idDriver,
    tanggalDaftar,
    nama,
    noWa,
    kec,
    alamat,
    kendaraan,
    plat,
    'Pending',
    statusMitra,
    'Input via web form Zona 1 (rekap 20.00 WIB, batas tunai Rp100.000)'
  ]);

  return {
    ok: true,
    id_driver: idDriver,
    status_mitra: statusMitra,
    message: 'Pendaftaran mitra driver berhasil disimpan.'
  };
}

function jsonResponse_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
function setupRekapInternalKeuangan() {
  const ss = getZvnSpreadsheet_();
  const headers = [
    'id_rekap', 'tanggal_transaksi', 'referensi_order', 'unit_layanan',
    'wilayah_operasional', 'status', 'pendapatan_kotor', 'biaya_operasional_langsung',
    'pendapatan_bersih', 'persen_mitra', 'nominal_mitra', 'persen_perusahaan',
    'nominal_kas_zeevanna', 'metode_pembayaran', 'status_kliring_harian',
    'mutasi_setoran_transfer', 'verifikator_cfo', 'catatan_audit'
  ];
  const sh = ensureSheetWithHeaders_(ss, 'Rekap_Internal_Keuangan', headers);
  sh.getRange('I2').setFormula('=ARRAYFORMULA(IF(LEN(G2:G)=0, "", IF(LOWER(TRIM(F2:F))="batal", 0, MAX(0, N(G2:G) - N(H2:H)))))');
  sh.getRange('K2').setFormula('=ARRAYFORMULA(IF(LEN(G2:G)=0, "", IF(LOWER(TRIM(F2:F))="batal", 0, ROUND(N(I2:I) * N(J2:J), 0))))');
  sh.getRange('L2').setFormula('=ARRAYFORMULA(IF(LEN(G2:G)=0, "", IF(LOWER(TRIM(F2:F))="batal", 0, MAX(0, 1 - N(J2:J)))))');
  sh.getRange('M2').setFormula('=ARRAYFORMULA(IF(LEN(G2:G)=0, "", IF(LOWER(TRIM(F2:F))="batal", 0, N(I2:I) - N(K2:K))))');
  sh.getRange('P2').setFormula('=ARRAYFORMULA(IF(LEN(G2:G)=0, "", IF(LOWER(TRIM(F2:F))="batal", 0, IF(LOWER(TRIM(N2:N))="tunai", N(G2:G) - N(K2:K), IF(LOWER(TRIM(N2:N))="non-tunai", -N(K2:K), 0)))))');
  const maxRows = Math.max(sh.getMaxRows() - 1, 1);
  sh.getRange(2, 7, maxRows, 3).setNumberFormat('#,##0');
  sh.getRange(2, 10, maxRows, 1).setNumberFormat('0.0%');
  sh.getRange(2, 11, maxRows, 1).setNumberFormat('#,##0');
  sh.getRange(2, 12, maxRows, 1).setNumberFormat('0.0%');
  sh.getRange(2, 13, maxRows, 1).setNumberFormat('#,##0');
  sh.getRange(2, 16, maxRows, 1).setNumberFormat('#,##0');
}
function setupRekapHarianBulanan() {
  const ss = getZvnSpreadsheet_();
  const sh = ensureSheetWithHeaders_(ss, 'Rekap_Harian_Bulanan', []);
  sh.clear();
  sh.getRange(1,1,1,11).setValues([["tanggal_harian","pendapatan_kotor_harian","nominal_mitra_harian","nominal_kas_zeevanna_harian","mutasi_setoran_transfer_harian","","bulan_awal","pendapatan_kotor_bulanan","nominal_mitra_bulanan","nominal_kas_zeevanna_bulanan","mutasi_setoran_transfer_bulanan"]]);
  const dList = Array.from({length:31},(_,i)=>[new Date(2026,10,1+i)]);
  const mList = Array.from({length:12},(_,m)=>[new Date(2026,m,1)]);
  sh.getRange(2,1,31,1).setValues(dList);
  sh.getRange(2,7,12,1).setValues(mList);
  for(let r=2;r<=32;r++){['B','C','D','E'].forEach(c=>sh.getRange(c+r).setFormula(`=SUMIFS(Rekap_Internal_Keuangan!$${{B:'G',C:'K',D:'M',E:'P'}[c]}$2:$${{B:'G',C:'K',D:'M',E:'P'}[c]},Rekap_Internal_Keuangan!$B$2:$B,">="&INT($A${r}),Rekap_Internal_Keuangan!$B$2:$B,"<"&INT($A${r})+1,Rekap_Internal_Keuangan!$F$2:$F,"<>batal")`));}
  for(let r=2;r<=13;r++){['H','I','J','K'].forEach(c=>sh.getRange(c+r).setFormula(`=SUMIFS(Rekap_Internal_Keuangan!$${{H:'G',I:'K',J:'M',K:'P'}[c]}$2:$${{H:'G',I:'K',J:'M',K:'P'}[c]},Rekap_Internal_Keuangan!$B$2:$B,">="&EOMONTH($G${r},-1)+1,Rekap_Internal_Keuangan!$B$2:$B,"<="&EOMONTH($G${r},0),Rekap_Internal_Keuangan!$F$2:$F,"<>batal")`));}
  sh.getRange(2,1,31,1).setNumberFormat('yyyy-mm-dd');
  sh.getRange(2,2,31,4).setNumberFormat('#,##0');
  sh.getRange(2,7,12,1).setNumberFormat('yyyy-mm');
  sh.getRange(2,8,12,4).setNumberFormat('#,##0');
  sh.setFrozenRows(1);
}
