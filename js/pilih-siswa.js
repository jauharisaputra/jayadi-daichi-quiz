/*
 * Pilih Siswa — Jayadi Nihongo Learning Center
 * Mengganti kolom "Nama" yang diketik bebas dengan pilihan Kelas → Nama
 * dari database kelas (Absensi + Raport N5/N4, semua tab cabang). Nama resmi dan kelas ikut
 * terkirim bersama nilai, sehingga server bisa mencocokkan NIS siswa.
 * Jika daftar gagal dimuat, kolom ketik lama tetap dipakai (kuis tetap jalan).
 */
(function () {
  'use strict';
  var API = 'https://script.google.com/macros/s/AKfycbyEtKKGSQe_v92EHQWdHnfoa7WJzQLRRsYzKJ-LBebPbRBJKGIlA1WMLw1h1w2GvvQzJg/exec';
  var KEY = 'jnlc_siswa_terpilih';
  var input = document.getElementById('studentName');
  if (!input || input.dataset.pilihSiswa) return;
  input.dataset.pilihSiswa = '1';

  var css = document.createElement('style');
  css.textContent =
    '.ps-wrap{display:flex;flex-direction:column;gap:10px;max-width:420px;margin:0 auto;text-align:left}' +
    '.ps-wrap label{font-size:13px;font-weight:700;color:#475569;margin-bottom:-4px}' +
    '.ps-wrap select{width:100%;padding:12px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-size:15px;background:#fff;color:#0f172a}' +
    '.ps-wrap select:focus{outline:none;border-color:#ff9800}' +
    '.ps-note{font-size:12px;color:#64748b}' +
    '.ps-note a{color:#e68400;cursor:pointer;text-decoration:underline}';
  document.head.appendChild(css);

  var wrap = document.createElement('div');
  wrap.className = 'ps-wrap';
  wrap.innerHTML =
    '<label for="psKelas">Kelas</label>' +
    '<select id="psKelas" disabled><option>Memuat daftar kelas…</option></select>' +
    '<label for="psNama">Nama</label>' +
    '<select id="psNama" disabled><option>— pilih kelas dulu —</option></select>' +
    '<div class="ps-note">Nama tidak ada di daftar? <a id="psManual">Ketik nama manual</a></div>';
  input.parentNode.insertBefore(wrap, input);
  input.style.display = 'none';

  var selK = wrap.querySelector('#psKelas'), selN = wrap.querySelector('#psNama');
  var ROSTER = [], kelasTerpilih = '';
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  function manual() {
    wrap.style.display = 'none';
    input.style.display = '';
    input.value = '';
    kelasTerpilih = '';
    input.focus();
  }
  wrap.querySelector('#psManual').onclick = manual;

  function isiNama() {
    var k = selK.value;
    var list = ROSTER.filter(function (r) { return r.kelas === k; });
    selN.innerHTML = '<option value="">— pilih nama —</option>' +
      list.map(function (r) { return '<option>' + esc(r.nama) + '</option>'; }).join('');
    selN.disabled = !list.length;
    input.value = '';
  }
  selK.onchange = isiNama;
  selN.onchange = function () {
    input.value = selN.value;
    kelasTerpilih = selN.value ? selK.value : '';
    try { localStorage.setItem(KEY, JSON.stringify({ kelas: selK.value, nama: selN.value })); } catch (e) {}
  };

  // Muat daftar siswa (JSONP agar tidak terkena CORS).
  // Server kadang butuh waktu saat daftar belum tersimpan di cache; selama menunggu,
  // siswa tetap bisa memilih "Ketik nama manual". Jika daftar datang terlambat dan
  // siswa belum mengetik apa pun, pilihan dropdown ditampilkan kembali.
  var cb = '_psRoster' + Date.now();
  var timer = setTimeout(function () { if (!ROSTER.length) manual(); }, 45000);
  function gagal() { clearTimeout(timer); manual(); wrap.style.display = 'none'; }
  window[cb] = function (d) {
    clearTimeout(timer);
    if (!d || !d.ok || !d.roster || !d.roster.length) return gagal();
    if (wrap.style.display === 'none' && input.value.trim()) return;   // siswa sudah mengetik manual
    wrap.style.display = ''; input.style.display = 'none';
    ROSTER = d.roster.slice().sort(function (a, b) { return a.nama.localeCompare(b.nama); });
    // kelompokkan kelas per cabang (tab database); Online paling atas
    var grup = {}, urut = [], kelas = [];
    ROSTER.forEach(function (r) {
      var c = r.cabang || 'Lainnya';
      if (!grup[c]) { grup[c] = []; urut.push(c); }
      if (r.kelas && grup[c].indexOf(r.kelas) < 0) grup[c].push(r.kelas);
    });
    urut.sort(function (a, b) { return a === 'Online' ? -1 : b === 'Online' ? 1 : a.localeCompare(b); });
    selK.innerHTML = '<option value="">— pilih kelas —</option>' + urut.map(function (c) {
      grup[c].sort(); kelas = kelas.concat(grup[c]);
      return '<optgroup label="' + esc(c) + '">' + grup[c].map(function (k) { return '<option>' + esc(k) + '</option>'; }).join('') + '</optgroup>';
    }).join('');
    selK.disabled = false;
    try {
      var last = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (last && kelas.indexOf(last.kelas) >= 0) {
        selK.value = last.kelas; isiNama();
        if (ROSTER.some(function (r) { return r.kelas === last.kelas && r.nama === last.nama; })) { selN.value = last.nama; selN.onchange(); }
      }
    } catch (e) {}
  };
  var s = document.createElement('script');
  s.src = API + '?action=roster&callback=' + cb;
  s.onerror = gagal;
  document.body.appendChild(s);

  // Sertakan kelas yang dipilih saat nilai dikirim
  var origFetch = window.fetch;
  window.fetch = function (url, opt) {
    try {
      if (kelasTerpilih && opt && typeof opt.body === 'string' && opt.body.charAt(0) === '{') {
        var b = JSON.parse(opt.body);
        if (b && 'nama' in b && !b.kelas) {
          b.kelas = kelasTerpilih;
          b.sumber = 'pilih';
          opt = Object.assign({}, opt, { body: JSON.stringify(b) });
        }
      }
    } catch (e) {}
    return origFetch.call(this, url, opt);
  };
})();
