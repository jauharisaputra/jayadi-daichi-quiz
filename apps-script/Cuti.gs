/**
 * Pengajuan Cuti Siswa — tambahan untuk proyek Apps Script "Rapor JNLC".
 * Siswa mengirim surat cuti (PDF bertanda tangan) dari pengajuan-cuti.html dengan Kode Akses (masuk lewat
 * Kelas + Nama, atau NIS).
 * PDF disimpan di folder Drive pribadi pemilik script "Surat Cuti Siswa JNLC (RAHASIA)",
 * ringkasannya di tab "Pengajuan Cuti" pada sheet Akses Rapor JNLC (RAHASIA).
 * Sensei Utama kelas siswa (PIN) dan Admin melihat daftarnya di Rapor → Sensei dan mengunduh PDF
 * lewat script ini; file di Drive tidak pernah dibagikan.
 * Daftar terbuka (daftar-cuti.html, tanpa login) hanya berisi nama, kelas, tanggal dan status:
 * tanpa NIS, alasan, nomor KTP, maupun file.
 *
 * Memakai fungsi yang sudah ada di Kode.gs: siswaUjian_, checkPin_, aksesSS_, norm_, tglIso_,
 * tglValid_, namaProses_. Panduan pasang: apps-script/Cuti.md
 */
var CUTI = {
  TAB: 'Pengajuan Cuti',
  KOLOM: ['ID', 'Waktu', 'Status', 'Level', 'NIS', 'Nama', 'Kelas', 'Cabang', 'Sensei', 'Mulai', 'Selesai', 'Hari', 'Alasan',
          'File', 'Dibuka Oleh', 'Waktu Dibuka'],
  MAKS_MB: 8,          // ukuran PDF maksimum
  MAKS_PER_HARI: 5     // batas kiriman per siswa per hari
};

/** Dipanggil dari ujianPost_ (Kode.gs) untuk semua aksi cuti. */
function cutiPost_(p) {
  var a = String(p.action || '');
  if (a === 'cutiSaya') {
    cutiNisDariNama_(p);
    var s = siswaUjian_(p);
    return { ok: true, siswa: s, daftar: cutiList_(function (r) { return norm_(r.NIS) === norm_(s.nis); }) };
  }
  if (a === 'ajukanCuti') return ajukanCuti_(p);
  if (a === 'daftarCutiPublik') return { ok: true, daftar: cutiDaftarPublik_() };
  var who = checkPin_(p.pin);
  var boleh = function (r) { return who.admin || who.nama.indexOf(norm_(r.Sensei)) >= 0; };
  if (a === 'daftarCuti') return { ok: true, user: { nama: namaProses_(who.label), admin: who.admin }, daftar: cutiList_(boleh) };
  if (a === 'unduhCuti') return unduhCuti_(who, boleh, p);
  throw new Error('Aksi tidak dikenal');
}

function cutiSheet_() {
  var ss = aksesSS_(), sh = ss.getSheetByName(CUTI.TAB);
  if (!sh) {
    sh = ss.insertSheet(CUTI.TAB);
    sh.getRange(1, 1, 1, CUTI.KOLOM.length).setValues([CUTI.KOLOM]).setFontWeight('bold');
    sh.setFrozenRows(1);
  }
  return sh;
}

function cutiBaca_() {
  var sh = cutiSheet_(), n = sh.getLastRow() - 1, K = CUTI.KOLOM;
  if (n < 1) return [];
  return sh.getRange(2, 1, n, K.length).getValues().map(function (v, i) {
    var o = { _row: i + 2 };
    K.forEach(function (k, j) { o[k] = v[j]; });
    return o;
  }).filter(function (o) { return o.ID; });
}

function cutiFolder_() {
  var props = PropertiesService.getScriptProperties(), id = props.getProperty('CUTI_FOLDER_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var f = DriveApp.createFolder('Surat Cuti Siswa JNLC (RAHASIA)');
  props.setProperty('CUTI_FOLDER_ID', f.getId());
  return f;
}

function waktuTeks_(x) {
  return x instanceof Date ? Utilities.formatDate(x, 'Asia/Jakarta', 'yyyy-MM-dd HH:mm') : String(x || '');
}

/** Bentuk yang dikirim ke halaman: tanpa ID file Drive. */
function cutiPublik_(o) {
  return {
    id: o.ID, waktu: waktuTeks_(o.Waktu), status: o.Status, level: o.Level, nis: o.NIS, nama: o.Nama, kelas: o.Kelas,
    cabang: o.Cabang, sensei: o.Sensei, mulai: tglIso_(o.Mulai), selesai: tglIso_(o.Selesai), hari: Number(o.Hari) || null,
    alasan: o.Alasan, dibukaOleh: o['Dibuka Oleh'], waktuDibuka: waktuTeks_(o['Waktu Dibuka']), ada: !!o.File
  };
}

function cutiList_(filter) {
  return cutiBaca_().filter(filter).reverse().slice(0, 300).map(cutiPublik_);
}

/** Daftar terbuka untuk siapa saja: cuti yang belum selesai atau selesai dalam 30 hari terakhir.
 *  Hanya kolom yang aman dilihat umum; alasan, NIS dan PDF tidak ikut. */
function cutiDaftarPublik_() {
  var cache = CacheService.getScriptCache(), simpan = cache.get('cutiPublik');
  if (simpan) return JSON.parse(simpan);
  var batas = new Date(); batas.setDate(batas.getDate() - 30);
  var batasIso = Utilities.formatDate(batas, 'Asia/Jakarta', 'yyyy-MM-dd');
  var lihat = {};
  var L = cutiBaca_().reverse()   // terbaru dulu; surat ulang untuk tanggal yang sama cukup tampil sekali
    .filter(function (o) {
      var k = norm_(o.NIS) + '|' + tglIso_(o.Mulai) + '|' + tglIso_(o.Selesai);
      if (lihat[k] || tglIso_(o.Selesai) < batasIso) return false;
      return (lihat[k] = true);
    })
    .map(function (o) {
      return { nama: o.Nama, kelas: o.Kelas, level: o.Level, cabang: o.Cabang, sensei: o.Sensei,
               mulai: tglIso_(o.Mulai), selesai: tglIso_(o.Selesai), hari: Number(o.Hari) || null,
               status: o.Status === 'Dibuka' ? 'Dibuka' : 'Baru' };
    })
    .sort(function (a, b) { return a.mulai < b.mulai ? 1 : a.mulai > b.mulai ? -1 : 0; })
    .slice(0, 300);
  try { cache.put('cutiPublik', JSON.stringify(L), 60); } catch (e) {}
  return L;
}

function ajukanCuti_(p) {
  var s = siswaUjian_(p);
  var d0 = tglValid_(p.mulai, 'Tanggal mulai cuti'), d1 = tglValid_(p.selesai, 'Tanggal selesai cuti');
  if (d1 < d0) throw new Error('Tanggal selesai cuti tidak boleh sebelum tanggal mulai.');
  var batas = new Date(d0.getTime()); batas.setMonth(batas.getMonth() + 2);
  if (d1 > batas) throw new Error('Masa cuti paling lama 2 bulan.');
  var alasan = String(p.alasan || '').replace(/\s+/g, ' ').trim();
  if (alasan.length < 5) throw new Error('Alasan cuti wajib diisi.');
  alasan = alasan.slice(0, 400);

  var data = String(p.pdf || '').replace(/^data:[^,]+,/, '');
  if (!data) throw new Error('Surat PDF tidak terkirim. Coba lagi.');
  var bytes = Utilities.base64Decode(data);
  if (bytes.length > CUTI.MAKS_MB * 1024 * 1024) throw new Error('File surat terlalu besar (maks ' + CUTI.MAKS_MB + ' MB).');
  if (String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]) !== '%PDF') throw new Error('File surat bukan PDF.');

  var mulai = Utilities.formatDate(d0, 'Asia/Jakarta', 'yyyy-MM-dd'), selesai = Utilities.formatDate(d1, 'Asia/Jakarta', 'yyyy-MM-dd');
  var hari = Math.round((d1 - d0) / 864e5) + 1;
  var lock = LockService.getScriptLock();
  lock.waitLock(25000);
  try {
    var milik = cutiBaca_().filter(function (o) { return norm_(o.NIS) === norm_(s.nis); });
    var hariIni = Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyyy-MM-dd');
    if (milik.filter(function (o) { return waktuTeks_(o.Waktu).slice(0, 10) === hariIni; }).length >= CUTI.MAKS_PER_HARI)
      throw new Error('Anda sudah mengirim ' + CUTI.MAKS_PER_HARI + ' surat hari ini. Hubungi Sensei bila perlu mengubah surat.');
    // Surat untuk tanggal yang sama dan belum dibuka sensei diganti dengan yang baru (siswa memperbaiki surat).
    var lama = milik.filter(function (o) { return o.Status === 'Baru' && tglIso_(o.Mulai) === mulai && tglIso_(o.Selesai) === selesai; })[0] || null;

    var nama = s.nama + ' - Cuti ' + mulai + ' sd ' + selesai + '.pdf';
    var file = cutiFolder_().createFile(Utilities.newBlob(bytes, 'application/pdf', nama));
    if (lama && lama.File) { try { DriveApp.getFileById(String(lama.File)).setTrashed(true); } catch (e) {} }

    var id = lama ? lama.ID : 'C' + Utilities.formatDate(new Date(), 'Asia/Jakarta', 'yyMMddHHmmss') + Math.floor(Math.random() * 900 + 100);
    var vals = {
      'ID': id, 'Waktu': new Date(), 'Status': 'Baru', 'Level': s.level, 'NIS': s.nis, 'Nama': s.nama, 'Kelas': s.kelas,
      'Cabang': s.cabang, 'Sensei': s.sensei, 'Mulai': mulai, 'Selesai': selesai, 'Hari': hari, 'Alasan': alasan,
      'File': file.getId(), 'Dibuka Oleh': '', 'Waktu Dibuka': ''
    };
    var baris = CUTI.KOLOM.map(function (k) { return vals[k]; });
    var sh = cutiSheet_();
    if (lama) sh.getRange(lama._row, 1, 1, baris.length).setValues([baris]);
    else sh.getRange(sh.getLastRow() + 1, 1, 1, baris.length).setValues([baris]);
  } finally { lock.releaseLock(); }
  try { CacheService.getScriptCache().remove('cutiPublik'); } catch (e) {}
  return { ok: true, id: id, diperbarui: !!lama, siswa: s, cuti: cutiPublik_(vals) };
}

/** Kirim isi PDF (base64) ke sensei yang berhak; tandai "Dibuka" saat pertama kali diunduh. */
function unduhCuti_(who, boleh, p) {
  var o = cutiBaca_().filter(function (x) { return x.ID === p.id; })[0];
  if (!o) throw new Error('Surat cuti tidak ditemukan.');
  if (!boleh(o)) throw new Error('Surat ini bukan dari siswa kelas Anda.');
  if (!o.File) throw new Error('File surat tidak ada.');
  var f = DriveApp.getFileById(String(o.File));
  var data = Utilities.base64Encode(f.getBlob().getBytes());
  if (o.Status === 'Baru') {
    var lock = LockService.getScriptLock();
    lock.waitLock(25000);
    try {
      var K = CUTI.KOLOM, sh = cutiSheet_();
      o.Status = 'Dibuka'; o['Dibuka Oleh'] = namaProses_(who.label); o['Waktu Dibuka'] = new Date();
      ['Status', 'Dibuka Oleh', 'Waktu Dibuka'].forEach(function (k) { sh.getRange(o._row, K.indexOf(k) + 1).setValue(o[k]); });
    } finally { lock.releaseLock(); }
    try { CacheService.getScriptCache().remove('cutiPublik'); } catch (e) {}
  }
  return { ok: true, nama: f.getName(), data: data, cuti: cutiPublik_(o) };
}

/** JALANKAN SEKALI dari editor: memberi izin Drive, membuat tab "Pengajuan Cuti" dan folder surat. */
function setupCuti() {
  cutiSheet_();
  var f = cutiFolder_();
  Logger.log('Tab "' + CUTI.TAB + '" siap di sheet Akses. Folder surat cuti: ' + f.getUrl());
}

// Siswa boleh masuk dengan Kelas + Nama (dipilih dari daftar) + Kode Akses, tanpa mengetik NIS.
// NIS dicari di Raport N5/N4 dan baru dikirim ke halaman setelah Kode Akses cocok.
function cutiNisDariNama_(p) {
  if (norm_(p.nis) || !norm_(p.nama) || !norm_(p.kelas)) return;
  var nama = norm_(p.nama), kelas = norm_(p.kelas), kode = String(p.kode || '').trim().toUpperCase().replace(/\s+/g, '');
  if (!kode) throw new Error('Isi Kode Akses dari Sensei.');
  var calon = [];
  ['N4', 'N5'].forEach(function (lv) {
    readLevel_(lv).forEach(function (r) {
      var n = norm_(r.nis);
      if (n && norm_(r.nama) === nama && norm_(r.kelas) === kelas && calon.indexOf(n) < 0) calon.push(n);
    });
  });
  if (!calon.length) throw new Error('NIS untuk nama ini belum tercatat di data Sensei. Masuk dengan NIS, atau tanyakan ke Sensei.');
  Utilities.sleep(300);
  var batas = batasGagal_(), km = readKode_();
  var cocok = calon.filter(function (n) { return km['N5|' + n] === kode || km['N4|' + n] === kode; });
  if (!cocok.length) { batas.catat(); throw new Error('Kode Akses salah untuk nama ini. Tanyakan kode Anda ke Sensei.'); }
  p.nis = cocok[0];
}
