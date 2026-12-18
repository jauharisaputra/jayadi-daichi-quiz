/*
 * Pengawas Try Out — Jayadi Nihongo Learning Center
 * Soal Try Out baru bisa dibuka setelah kamera siswa menyala dan tersambung ke ruang video pengawas
 * (VDO.Ninja: gratis, tanpa akun, video langsung dari siswa ke Sensei, tidak direkam).
 * Sensei memantau semua siswa di pemantau-to.html (dengan PIN Sensei).
 *
 * Cara kerja singkat:
 *  1. Kotak "Kamera Pengawas" muncul di kotak login ujian. Tombol "Mulai Ujian" terkunci.
 *  2. Siswa memilih nama, menekan "Nyalakan Kamera", dan mengizinkan kamera di browser.
 *  3. Video siswa dikirim ke VDO.Ninja (jendela kecil di pojok kiri bawah). Setelah tersambung,
 *     "Mulai Ujian" terbuka dan server Rapor JNLC mencatat siswa (Sensei mendapat email saat ujian dimulai).
 *  4. Bila kamera terputus saat ujian, soal ditutup layar "Kamera terputus" sampai tersambung lagi.
 *     Waktu ujian tetap berjalan.
 *  5. Sensei bisa mengirim pesan tulisan dari Pemantau. Pesan muncul di atas layar ujian siswa
 *     (diperiksa tiap 20 detik) dan siswa bisa membalas singkat.
 *
 * Halaman Try Out cukup memuat file ini setelah js/pilih-siswa.js. Tidak ada kode halaman yang diubah.
 * Untuk mematikan kunci kamera sementara (mis. VDO.Ninja sedang bermasalah), ubah WAJIB menjadi false.
 */
(function () {
  'use strict';
  var WAJIB = true;
  var API = 'https://script.google.com/macros/s/AKfycbzeCPj_cxKQuxZnZKV-r9MuaSobS7zHb5ypyLpB56WLS2V9_VWpebROziZ2ik48-zJH/exec';   // Rapor JNLC
  var VDO_ORIGIN = 'https://vdo.ninja';
  var VDO_PASS = 'jnlc-pengawas-to';   // harus sama dengan pemantau-to.html
  var BATAS_SAMBUNG_MS = 35000;        // batas tunggu kamera tersambung
  var DENYUT_MS = 20000;               // laporan "masih tersambung" ke server, sekaligus mengambil pesan Sensei

  if (!WAJIB || window.__pengawasTO) return;
  var box = document.getElementById('loginBox');
  if (!box) return;
  window.__pengawasTO = true;

  var $id = function (x) { return document.getElementById(x); };
  var inNama = $id('studentName') || $id('nama') || $id('nama-siswa');
  var inKelas = $id('className') || $id('kelas') || $id('studentClass');
  var halaman = (location.pathname.split('/').pop() || '').replace(/\.html?$/i, '') || 'tryout';
  var judul = String(document.title || halaman).replace(/\s+/g, ' ').trim().slice(0, 80);
  var norm = function (s) { return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim(); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  var st = {
    id: '', nama: '', kelas: '', tanpaMic: false,
    kamera: false, seeding: false, videoMati: false,
    live: false, ujian: false, selesai: false, pernahLive: false,
    pel: 0, pelTerakhir: '', putusSejak: 0
  };
  var frame = null, wadah = null, tirai = null, timerSambung = null, timerDenyut = null, timerUlang = null;

  /* ---------------- Tampilan ---------------- */
  var css = document.createElement('style');
  css.textContent =
    '#pgw-panel{background:#eef6ff;border:1.5px solid #3b82f6;border-radius:12px;padding:14px 16px;margin:12px 0;text-align:left;font-size:14px;line-height:1.55;color:#0f172a}' +
    '#pgw-panel b.t{display:block;font-size:15px;margin-bottom:4px}' +
    '#pgw-panel .kecil{font-size:12.5px;color:#475569;margin-top:4px}' +
    '#pgw-btn{margin-top:10px;background:#2563eb;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-weight:700;font-size:14px;cursor:pointer}' +
    '#pgw-btn:disabled{opacity:.6;cursor:wait}' +
    '#pgw-status{margin-top:8px;font-weight:600}' +
    '#pgw-status.ok{color:#15803d} #pgw-status.err{color:#b91c1c}' +
    '.pgw-kunci{opacity:.45 !important;filter:grayscale(1)}' +
    '#pgw-video{position:fixed;left:10px;bottom:10px;width:168px;height:126px;z-index:2147483000;border-radius:12px;overflow:hidden;' +
    'background:#0f172a;box-shadow:0 6px 20px rgba(0,0,0,.35);border:2px solid #22c55e;touch-action:none;cursor:grab;-webkit-user-select:none;user-select:none}' +
    '#pgw-video.geser{cursor:grabbing;opacity:.85;box-shadow:0 10px 28px rgba(0,0,0,.5)}' +
    '#pgw-video b{position:absolute;right:5px;bottom:4px;font:700 10px/1.4 system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.55);padding:1px 6px;border-radius:999px;pointer-events:none}' +
    '#pgw-video.putus{border-color:#ef4444}' +
    '#pgw-video iframe{width:100%;height:100%;border:0;pointer-events:none;display:block}' +
    '#pgw-video span{position:absolute;left:6px;top:4px;font:700 11px/1.4 system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.55);padding:1px 7px;border-radius:999px;pointer-events:none}' +
    '#pgw-tirai{position:fixed;inset:0;z-index:2147482999;background:rgba(15,23,42,.92);display:none;align-items:center;justify-content:center;padding:20px}' +
    '#pgw-tirai .kotak{background:#fff;border-radius:16px;max-width:430px;padding:22px;text-align:center;font:15px/1.6 system-ui,sans-serif;color:#0f172a}' +
    '#pgw-tirai button{margin-top:12px;background:#2563eb;color:#fff;border:0;border-radius:10px;padding:10px 18px;font-weight:700;cursor:pointer}' +
    '#pgw-pesan{position:fixed;top:12px;left:50%;transform:translateX(-50%);width:440px;max-width:calc(100vw - 20px);z-index:2147483001;background:#fff;' +
    'border:2px solid #2563eb;border-radius:14px;box-shadow:0 12px 34px rgba(15,23,42,.35);font:14px/1.5 system-ui,sans-serif;color:#0f172a;display:none;overflow:hidden;text-align:left}' +
    '#pgw-pesan .kepala{background:#2563eb;color:#fff;padding:8px 12px;font-weight:700;display:flex;justify-content:space-between;align-items:center;gap:8px}' +
    '#pgw-pesan .kepala button{background:transparent;color:#fff;border:0;font-size:18px;line-height:1;cursor:pointer;padding:2px 6px}' +
    '#pgw-pesan .isi{max-height:38vh;overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:6px}' +
    '#pgw-pesan .m{max-width:86%;padding:6px 10px;border-radius:12px;background:#eef2ff;align-self:flex-start;word-wrap:break-word}' +
    '#pgw-pesan .m.w{align-self:flex-end;background:#dcfce7}' +
    '#pgw-pesan .m small{display:block;color:#64748b;font-size:11px}' +
    '#pgw-pesan form{display:flex;gap:6px;padding:8px 12px;border-top:1px solid #e2e8f0;margin:0}' +
    '#pgw-pesan input{flex:1;min-width:0;padding:8px 10px;border:1.5px solid #cbd5e1;border-radius:10px;font:14px system-ui,sans-serif;user-select:text;-webkit-user-select:text}' +
    '#pgw-pesan form button{background:#2563eb;color:#fff;border:0;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer}' +
    '#pgw-pesan form button:disabled{opacity:.6;cursor:wait}' +
    '#pgw-pesan .ket{padding:0 12px 8px;font-size:12px;color:#64748b}' +
    '#pgw-pesan-chip{position:fixed;top:10px;right:10px;z-index:2147483000;background:#2563eb;color:#fff;border:0;border-radius:999px;padding:7px 13px;' +
    'font:700 13px system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.3);cursor:pointer;display:none}';
  document.head.appendChild(css);

  var panel = document.createElement('div');
  panel.id = 'pgw-panel';
  panel.innerHTML =
    '<b class="t">📹 Kamera Pengawas (wajib)</b>' +
    'Ujian ini diawasi Sensei lewat kamera. Tombol <b>Mulai Ujian</b> terbuka setelah kamera Anda menyala dan tersambung.' +
    '<ol style="margin:6px 0 0 20px;padding:0">' +
    '<li>Pilih kelas dan nama Anda.</li>' +
    '<li>Tekan <b>Nyalakan Kamera</b>, lalu pilih <b>Izinkan</b> saat browser meminta izin kamera dan mikrofon.</li>' +
    '<li>Tunggu sampai muncul tanda ✅, lalu mulai ujian.</li></ol>' +
    '<div class="kecil">Wajah Anda tampil langsung ke Sensei selama ujian. Video tidak direkam. Pastikan wajah terlihat jelas dan jangan menutup kamera.</div>' +
    '<button type="button" id="pgw-btn">📹 Nyalakan Kamera</button>' +
    '<div id="pgw-status"></div>';
  var tombolMulai = [].slice.call(box.querySelectorAll('button')).filter(function (b) {
    return /startExam/.test(b.getAttribute('onclick') || '') || /mulai/i.test(b.textContent || '');
  })[0] || null;
  if (tombolMulai && tombolMulai.parentNode) tombolMulai.parentNode.insertBefore(panel, tombolMulai);
  else box.appendChild(panel);
  var btn = $id('pgw-btn'), statusEl = $id('pgw-status');

  function status(teks, jenis) {
    statusEl.className = jenis || '';
    statusEl.innerHTML = teks;
  }
  function kunciMulai(k) {
    if (!tombolMulai) return;
    tombolMulai.classList.toggle('pgw-kunci', !!k);
    tombolMulai.title = k ? 'Nyalakan kamera pengawas dulu' : '';
  }
  kunciMulai(true);

  /* ---------------- Server (catatan untuk Pemantau Sensei) ---------------- */
  function kirim(action, extra, tetap) {
    if (!st.id) return Promise.resolve(null);
    var body = { action: action, id: st.id, nama: st.nama, kelas: st.kelas, halaman: halaman, judul: judul,
                 kamera: st.live ? 'ok' : 'mati', tahap: st.selesai ? 'selesai' : st.ujian ? 'ujian' : 'menunggu',
                 pel: st.pel, pelTerakhir: st.pelTerakhir, perangkat: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'HP' : 'Laptop/PC' };
    if (extra) for (var k in extra) body[k] = extra[k];
    try {
      // keepalive hanya saat halaman ditutup / ujian selesai; selain itu jawaban server dibaca (pesan Sensei)
      if (tetap) { fetch(API, { method: 'POST', body: JSON.stringify(body), keepalive: true }).catch(function () {}); return Promise.resolve(null); }
      return fetch(API, { method: 'POST', body: JSON.stringify(body) })
        .then(function (r) { return r.json(); })
        .then(function (d) { if (d && d.ok && d.pesan) terimaPesan(d.pesan); return d; }, function () { return null; });
    } catch (e) { return Promise.resolve(null); }
  }

  /* ---------------- Pesan tulisan dari Sensei ---------------- */
  var psn = { list: [], dilihat: -1, kotak: null, chip: null };
  function kunciPesan() { return 'pgw_psn_' + st.id; }
  function jamPesan(t) { var d = new Date(Number(t) || 0); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
  function jumlahSensei() { return psn.list.filter(function (m) { return m && m.d === 's'; }).length; }
  function jumlahBalasan() { return psn.list.filter(function (m) { return m && m.d === 'w'; }).length; }

  function terimaPesan(l) {
    if (!Array.isArray(l) || st.selesai) return;
    psn.list = l;
    if (psn.dilihat < 0) { try { psn.dilihat = Number(localStorage.getItem(kunciPesan()) || 0) || 0; } catch (e) { psn.dilihat = 0; } }
    var n = jumlahSensei();
    if (!n) return;
    buatKotakPesan();
    psn.chip.style.display = psn.kotak.style.display === 'block' ? 'none' : 'block';
    if (n > psn.dilihat) { bukaPesan(); bunyiPesan(); }
    else if (psn.kotak.style.display === 'block') gambarPesan();
  }

  function buatKotakPesan() {
    if (psn.kotak) return;
    psn.kotak = document.createElement('div');
    psn.kotak.id = 'pgw-pesan';
    psn.kotak.setAttribute('role', 'dialog');
    psn.kotak.innerHTML = '<div class="kepala"><span>💬 Pesan dari Sensei</span><button type="button" id="pgw-pesan-tutup" title="Tutup">✕</button></div>' +
      '<div class="isi" id="pgw-pesan-isi"></div>' +
      '<form id="pgw-pesan-form" autocomplete="off"><input id="pgw-pesan-in" maxlength="200" placeholder="Balas singkat (boleh dikosongkan)">' +
      '<button type="submit" id="pgw-pesan-kirim">Kirim</button></form><div class="ket" id="pgw-pesan-ket">Waktu ujian tetap berjalan.</div>';
    document.body.appendChild(psn.kotak);
    psn.chip = document.createElement('button');
    psn.chip.type = 'button'; psn.chip.id = 'pgw-pesan-chip'; psn.chip.textContent = '💬 Pesan Sensei';
    document.body.appendChild(psn.chip);
    psn.chip.onclick = bukaPesan;
    $id('pgw-pesan-tutup').onclick = tutupPesan;
    $id('pgw-pesan-form').onsubmit = function (e) {
      e.preventDefault();
      var inp = $id('pgw-pesan-in'), teks = inp.value.replace(/\s+/g, ' ').trim().slice(0, 200), b = $id('pgw-pesan-kirim');
      if (!teks) { tutupPesan(); return; }
      if (jumlahBalasan() >= 15) { $id('pgw-pesan-ket').textContent = 'Batas balasan sudah tercapai.'; return; }
      b.disabled = true; $id('pgw-pesan-ket').textContent = 'Mengirim…';
      kirim('pantauDenyut', { balas: teks }).then(function (d) {
        b.disabled = false;
        if (d && d.ok) { inp.value = ''; $id('pgw-pesan-ket').textContent = '✅ Terkirim ke Sensei.'; gambarPesan(); }
        else $id('pgw-pesan-ket').textContent = '❌ Gagal mengirim. Periksa internet, lalu coba lagi.';
      });
    };
  }
  function gambarPesan() {
    var isi = $id('pgw-pesan-isi'); if (!isi) return;
    isi.innerHTML = psn.list.slice(-12).map(function (m) {
      var siapa = m.d === 's' ? (m.n ? 'Sensei ' + esc(String(m.n).split(/[;,]/)[0]) : 'Sensei') : 'Anda';
      return '<div class="m ' + (m.d === 's' ? 's' : 'w') + '"><small>' + siapa + ' · ' + jamPesan(m.t) + '</small>' + esc(m.x || '') + '</div>';
    }).join('');
    isi.scrollTop = isi.scrollHeight;
    var habis = jumlahBalasan() >= 15;
    $id('pgw-pesan-in').disabled = habis;
    if (habis) $id('pgw-pesan-ket').textContent = 'Batas balasan sudah tercapai. Pesan Sensei tetap muncul di sini.';
  }
  function bukaPesan() {
    buatKotakPesan();
    gambarPesan();
    psn.kotak.style.display = 'block';
    psn.chip.style.display = 'none';
    psn.dilihat = jumlahSensei();
    try { localStorage.setItem(kunciPesan(), String(psn.dilihat)); } catch (e) {}
  }
  function tutupPesan() {
    if (!psn.kotak) return;
    psn.kotak.style.display = 'none';
    psn.chip.style.display = jumlahSensei() && !st.selesai ? 'block' : 'none';
  }
  var ctxPesan = null;
  function bunyiPesan() {
    try {
      ctxPesan = ctxPesan || new (window.AudioContext || window.webkitAudioContext)();
      var o = ctxPesan.createOscillator(), g = ctxPesan.createGain();
      o.frequency.value = 660; g.gain.value = 0.06; o.connect(g); g.connect(ctxPesan.destination);
      o.start(); o.stop(ctxPesan.currentTime + 0.2);
    } catch (e) {}
  }
  function mulaiDenyut() {
    clearInterval(timerDenyut);
    timerDenyut = setInterval(function () {
      if (st.selesai) { clearInterval(timerDenyut); return; }
      kirim('pantauDenyut');
    }, DENYUT_MS);
  }

  /* ---------------- Kamera & ruang video ---------------- */
  function idBaru() {
    var a = 'abcdefghijkmnpqrstuvwxyz23456789', s = '', r = new Uint8Array(12);
    (window.crypto || window.msCrypto).getRandomValues(r);
    for (var i = 0; i < r.length; i++) s += a.charAt(r[i] % a.length);
    return 'jnlc' + s;
  }
  function kunciId() { return 'pgw_id_' + halaman + '_' + norm(st.nama); }
  function ambilId() {
    // Siswa yang me-refresh halaman di tengah ujian tetap memakai video yang sama di Pemantau.
    try {
      var x = JSON.parse(localStorage.getItem(kunciId()) || 'null');
      if (x && x.id && /^[a-z0-9]{8,24}$/.test(x.id) && Date.now() - x.t < 6 * 3600 * 1000) return x.id;
    } catch (e) {}
    var id = idBaru();
    try { localStorage.setItem(kunciId(), JSON.stringify({ id: id, t: Date.now() })); } catch (e) {}
    return id;
  }

  function pesanGagal(e) {
    var n = (e && e.name) || '';
    if (n === 'NotAllowedError' || n === 'SecurityError')
      return '❌ Izin kamera ditolak. Ketuk ikon gembok/kamera di kolom alamat browser, pilih <b>Izinkan</b> untuk kamera dan mikrofon, muat ulang halaman, lalu coba lagi.';
    if (n === 'NotFoundError' || n === 'OverconstrainedError')
      return '❌ Kamera tidak ditemukan. Pakai HP atau laptop yang punya kamera.';
    if (n === 'NotReadableError' || n === 'AbortError')
      return '❌ Kamera sedang dipakai aplikasi lain (Zoom, Meet, WhatsApp, dll). Tutup aplikasi itu, lalu coba lagi.';
    return '❌ Kamera tidak bisa dibuka (' + esc(n || 'tidak diketahui') + '). Pakai Google Chrome terbaru, lalu coba lagi.';
  }

  function nyalakan() {
    var nama = inNama ? inNama.value.trim().replace(/\s+/g, ' ') : '';
    var kelas = inKelas ? inKelas.value.trim().replace(/\s+/g, ' ') : '';
    // Halaman tanpa kolom kelas (mis. Fukushuu): ambil dari pilihan kelas di js/pilih-siswa.js
    if (!kelas && $id('psKelas')) kelas = String($id('psKelas').value || '').trim().replace(/\s+/g, ' ');
    if (!nama) { status('Pilih kelas dan nama Anda dulu, lalu tekan tombol ini lagi.', 'err'); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      status('❌ Browser ini tidak bisa membuka kamera. Pakai Google Chrome terbaru di HP atau laptop.', 'err');
      return;
    }
    if (st.nama && norm(st.nama) !== norm(nama)) hentikanVideo();   // ganti nama: video lama ditutup
    st.nama = nama.slice(0, 80); st.kelas = kelas.slice(0, 60);
    btn.disabled = true;
    status('Meminta izin kamera… pilih <b>Izinkan</b> di browser.');
    var gum = function (c) { return navigator.mediaDevices.getUserMedia(c); };
    gum({ video: true, audio: true }).then(null, function (e) {
      // Tanpa mikrofon masih boleh, asal kamera ada.
      if (e && (e.name === 'NotFoundError' || e.name === 'NotReadableError' || e.name === 'OverconstrainedError'))
        return gum({ video: true }).then(function (s) { st.tanpaMic = true; return s; });
      throw e;
    }).then(function (s) {
      s.getTracks().forEach(function (t) { t.stop(); });   // izin sudah didapat; kamera dibuka ulang oleh ruang video
      st.id = ambilId();
      pasangVideo();
    }, function (e) {
      btn.disabled = false;
      status(pesanGagal(e), 'err');
    });
  }

  function urlVideo() {
    var q = [
      'push=' + encodeURIComponent(st.id),
      'password=' + encodeURIComponent(VDO_PASS),
      'label=' + encodeURIComponent((st.nama + (st.kelas ? ' · ' + st.kelas : '')).slice(0, 90)),
      'webcam', 'autostart', 'q=2', 'fps=15', 'facing=user',
      'cleanoutput', 'nosettings', 'novideobutton', 'nomicbutton', 'nohangupbutton',
      'iframetarget=' + encodeURIComponent(location.origin)
    ];
    if (st.tanpaMic) q.push('audiodevice=0');
    return VDO_ORIGIN + '/?' + q.join('&');
  }

  // Kotak kamera bisa digeser siswa (jari atau mouse) bila menutupi soal atau tombol.
  // Posisi diingat di perangkat itu, dan kotak selalu dijaga tetap di dalam layar.
  function bisaDigeser(el) {
    var KUNCI = 'pgw_pos_kamera', seret = null;
    function jepit(x, y) {
      var w = el.offsetWidth || 168, h = el.offsetHeight || 126;
      var vw = window.innerWidth || document.documentElement.clientWidth;
      var vh = window.innerHeight || document.documentElement.clientHeight;
      x = Math.max(0, Math.min(x, vw - w)); y = Math.max(0, Math.min(y, vh - h));
      el.style.left = x + 'px'; el.style.top = y + 'px'; el.style.bottom = 'auto'; el.style.right = 'auto';
    }
    try { var pos = JSON.parse(localStorage.getItem(KUNCI) || 'null'); if (pos && isFinite(pos.x) && isFinite(pos.y)) jepit(pos.x, pos.y); } catch (e) {}
    el.addEventListener('pointerdown', function (e) {
      var r = el.getBoundingClientRect();
      seret = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top };
      try { el.setPointerCapture(e.pointerId); } catch (er) {}
      el.classList.add('geser');
      e.preventDefault();
    });
    el.addEventListener('pointermove', function (e) {
      if (!seret || e.pointerId !== seret.id) return;
      jepit(e.clientX - seret.dx, e.clientY - seret.dy);
      e.preventDefault();
    });
    function lepas(e) {
      if (!seret || (e && e.pointerId !== seret.id)) return;
      seret = null; el.classList.remove('geser');
      var x = parseFloat(el.style.left), y = parseFloat(el.style.top);
      if (isFinite(x) && isFinite(y)) try { localStorage.setItem(KUNCI, JSON.stringify({ x: Math.round(x), y: Math.round(y) })); } catch (er) {}
    }
    el.addEventListener('pointerup', lepas);
    el.addEventListener('pointercancel', lepas);
    window.addEventListener('resize', function () {
      if (el.style.top && el.style.top !== 'auto') { var r = el.getBoundingClientRect(); jepit(r.left, r.top); }
    });
  }

  function pasangVideo() {
    hentikanFrame();
    st.kamera = false; st.seeding = false; st.videoMati = false;
    if (!wadah) {
      wadah = document.createElement('div');
      wadah.id = 'pgw-video';
      wadah.innerHTML = '<span>📹 Diawasi Sensei</span><b>✥ geser</b>';
      document.body.appendChild(wadah);
      bisaDigeser(wadah);
    }
    frame = document.createElement('iframe');
    frame.setAttribute('allow', 'camera *; microphone *; autoplay; display-capture \'none\'');
    frame.setAttribute('title', 'Kamera pengawas');
    frame.src = urlVideo();
    wadah.insertBefore(frame, wadah.firstChild);
    status('Menyambungkan kamera ke Sensei…');
    clearTimeout(timerSambung);
    timerSambung = setTimeout(function () {
      if (st.live) return;
      btn.disabled = false;
      btn.textContent = '🔄 Coba Lagi';
      status('❌ Kamera belum tersambung. Periksa internet dan izin kamera, lalu tekan <b>Coba Lagi</b>.', 'err');
      if (st.ujian && !st.selesai) tampilTirai();
    }, BATAS_SAMBUNG_MS);
  }

  function hentikanFrame() {
    if (frame) {
      try { frame.contentWindow.postMessage({ close: true }, VDO_ORIGIN); } catch (e) {}
      var f = frame; frame = null;
      setTimeout(function () { if (f.parentNode) f.parentNode.removeChild(f); }, 300);
    }
  }
  function hentikanVideo() {
    hentikanFrame();
    if (wadah && wadah.parentNode) wadah.parentNode.removeChild(wadah);
    wadah = null;
    st.live = false; st.kamera = false; st.seeding = false;
  }

  window.addEventListener('message', function (ev) {
    if (ev.origin !== VDO_ORIGIN || !frame || ev.source !== frame.contentWindow) return;
    var d = ev.data;
    if (!d || typeof d !== 'object' || typeof d.action !== 'string') return;
    switch (d.action) {
      case 'started-camera': st.kamera = true; break;
      case 'camera-share': st.kamera = d.value !== false; break;
      case 'seeding-started': st.seeding = true; break;
      case 'seeding': st.seeding = d.value === true; break;
      case 'video-mute-state': if (typeof d.value === 'boolean') st.videoMati = d.value; break;
      case 'hungup': st.seeding = false; st.kamera = false; break;
      default: return;
    }
    periksa();
  });

  function periksa() {
    var ok = st.kamera && st.seeding && !st.videoMati;
    if (ok && !st.live) {
      st.live = true;
      clearTimeout(timerSambung); clearTimeout(timerUlang);
      if (wadah) wadah.classList.remove('putus');
      btn.disabled = false;
      btn.textContent = '📹 Sambungkan Ulang Kamera';
      kunciMulai(false);
      status('✅ Kamera menyala dan tersambung ke Sensei. Silakan mulai ujian.', 'ok');
      sembunyikanTirai();
      if (!st.pernahLive) { st.pernahLive = true; kirim('pantauMasuk'); mulaiDenyut(); }
      else kirim('pantauDenyut');
    } else if (!ok && st.live) {
      st.live = false;
      if (wadah) wadah.classList.add('putus');
      if (st.selesai) return;
      kunciMulai(true);
      status('❌ Kamera terputus. Tekan <b>Sambungkan Ulang Kamera</b>.', 'err');
      kirim('pantauDenyut');
      if (st.ujian) {
        tampilTirai();
        // coba sambung ulang otomatis bila belum pulih dalam 8 detik
        clearTimeout(timerUlang);
        timerUlang = setTimeout(function () { if (!st.live && !st.selesai) pasangVideo(); }, 8000);
      }
    }
  }

  function tampilTirai() {
    if (!tirai) {
      tirai = document.createElement('div');
      tirai.id = 'pgw-tirai';
      tirai.innerHTML = '<div class="kotak"><b style="font-size:18px">📹 Kamera terputus</b><br>' +
        'Soal dikunci sampai kamera Anda tersambung lagi ke Sensei. <b>Waktu ujian tetap berjalan.</b><br>' +
        'Pastikan internet menyala dan kamera tidak dipakai aplikasi lain.' +
        '<br><button type="button" id="pgw-ulang">🔄 Sambungkan Ulang</button><div id="pgw-tirai-st" style="margin-top:8px;font-size:13px;color:#475569"></div></div>';
      document.body.appendChild(tirai);
      $id('pgw-ulang').onclick = function () {
        $id('pgw-tirai-st').textContent = 'Menyambungkan…';
        pasangVideo();
      };
    }
    tirai.style.display = 'flex';
  }
  function sembunyikanTirai() { if (tirai) tirai.style.display = 'none'; }

  btn.onclick = function () { if (st.live && frame) { pasangVideo(); return; } nyalakan(); };

  /* ---------------- Kamera milik halaman sendiri ---------------- */
  // Beberapa halaman (mis. Fukushuu Bab 1-4, 35-38, 39-42) membuka kamera sendiri untuk foto acak.
  // Di sebagian HP kamera tidak bisa dibuka dua kali sekaligus, sehingga halaman menolak ujian.
  // Bila kamera pengawas sudah menyala, kegagalan itu diganti video kosong agar ujian tetap bisa dimulai;
  // Sensei tetap melihat wajah siswa di Pemantau.
  (function () {
    var md = navigator.mediaDevices;
    if (!md || typeof md.getUserMedia !== 'function') return;
    var asli = md.getUserMedia.bind(md);
    md.getUserMedia = function (c) {
      return asli(c).catch(function (err) {
        if (!st.live) throw err;
        try {
          var cv = document.createElement('canvas'); cv.width = 320; cv.height = 240;
          var g = cv.getContext('2d'); g.fillStyle = '#111827'; g.fillRect(0, 0, 320, 240);
          g.fillStyle = '#fff'; g.font = '14px sans-serif'; g.fillText('Kamera dipakai pengawas Sensei', 40, 125);
          if (cv.captureStream) return cv.captureStream(1);
        } catch (e) {}
        throw err;
      });
    };
  })();

  /* ---------------- Kunci "Mulai Ujian" ---------------- */
  // Fungsi halaman (startExam, finishExam/submitExam, pelanggaran/acStrike) dibungkus tanpa mengubah isinya.
  function bungkus(nama, sebelum, sesudah) {
    var asli = window[nama];
    if (typeof asli !== 'function') return;
    window[nama] = function () {
      if (sebelum && sebelum.apply(this, arguments) === false) return;
      var r = asli.apply(this, arguments);
      if (sesudah) sesudah.apply(this, arguments);
      return r;
    };
  }

  function namaCocok() {
    var n = inNama ? inNama.value.trim().replace(/\s+/g, ' ') : '';
    return !n || norm(n) === norm(st.nama);
  }

  bungkus('startExam', function () {
    if (!st.live) {
      status('Nyalakan kamera pengawas dulu. Tombol <b>Mulai Ujian</b> terbuka setelah tanda ✅ muncul.', 'err');
      panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return false;
    }
    if (!namaCocok()) {
      hentikanVideo(); kunciMulai(true);
      btn.textContent = '📹 Nyalakan Kamera';
      status('Nama berubah. Tekan <b>Nyalakan Kamera</b> lagi untuk nama yang baru.', 'err');
      return false;
    }
  }, function () {
    // Ujian benar-benar dimulai bila kotak login sudah tersembunyi
    var cek = function () {
      var tampil = box.offsetParent !== null && getComputedStyle(box).display !== 'none';
      if (!tampil && !st.ujian) { st.ujian = true; kirim('pantauMulai'); }
    };
    setTimeout(cek, 600); setTimeout(cek, 3000);
  });

  function selesai() {
    if (st.selesai || !st.id) return;
    st.selesai = true;
    sembunyikanTirai();
    clearInterval(timerDenyut); clearTimeout(timerUlang); clearTimeout(timerSambung);
    kirim('pantauSelesai', null, true);
    try { localStorage.removeItem(kunciId()); localStorage.removeItem(kunciPesan()); } catch (e) {}
    // beri waktu Sensei melihat siswa menutup ujian, lalu matikan kamera
    setTimeout(function () {
      hentikanVideo();
      if (psn.kotak) psn.kotak.style.display = 'none';
      if (psn.chip) psn.chip.style.display = 'none';
    }, 20000);
  }
  bungkus('finishExam', null, function () { if (st.ujian || st.live) selesai(); });
  bungkus('submitExam', null, function () { if (st.ujian || st.live) selesai(); });

  var pelWaktu = 0;
  function catatPelanggaran(jenis) {
    if (!st.ujian || st.selesai) return;
    if (Date.now() - pelWaktu < 3000) return;   // blur + pindah tab sering terjadi bersamaan
    pelWaktu = Date.now();
    st.pel++;
    st.pelTerakhir = String(jenis || '').slice(0, 80);
    kirim('pantauDenyut');
  }
  bungkus('pelanggaran', function (j) { catatPelanggaran(j); });
  bungkus('acStrike', function (j) { catatPelanggaran(j); });

  window.addEventListener('pagehide', function () {
    if (st.id && !st.selesai) kirim('pantauDenyut', { kamera: 'mati', catatan: 'Halaman ditutup / dimuat ulang' }, true);
  });
})();
