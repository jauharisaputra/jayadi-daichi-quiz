/*
 * TO J.TEST Paket Lengkap: tes tertulis lalu Choukai dalam satu halaman.
 *
 * Halaman paket (tojtest_*.html) mengisi window.PAKET (pengaturan, soal tertulis,
 * soal & kunci Choukai) lalu memuat file ini SEBELUM js/pilih-siswa.js dan
 * js/pengawas-to.js. Semua fungsi utama sengaja berupa deklarasi global
 * (startExam, finishExam, pelanggaran) supaya kamera pengawas bisa membungkusnya.
 *
 * Nilai dikirim ke Google Sheet yang SAMA dengan halaman lama:
 *  - tes tertulis -> endpoint tertulis, format kolom sama dengan ton4_vX / ton5vX
 *  - Choukai      -> endpoint Choukai, format sama dengan choukain4vX / choukain5vX
 * Jadi Panel Sensei "Nilai Try Out" dan rapor tetap membaca data seperti biasa.
 */
"use strict";

const P = window.PAKET;
const CONFIG = P.config;
const questions = P.tertulis;
const CK = P.choukai;

// ---------- bagian tes tertulis ----------
const BAGIAN_KEYS = ["tata", "dokkai", "kanji", "kijutsu"];
const LABEL_BAGIAN = { tata: "文法・語彙 Tata Bahasa", dokkai: "読解 Dokkai", kanji: "漢字 Kanji", kijutsu: "記述 Kijutsu" };
const SECTION_OF = i => BAGIAN_KEYS.find(k => i < CONFIG.BAGIAN[k].sampai) || "kijutsu";
const AWAL_BAGIAN = BAGIAN_KEYS.slice(0, -1).map(k => CONFIG.BAGIAN[k].sampai);
const POIN = {};
BAGIAN_KEYS.forEach(k => POIN[k] = CONFIG.BAGIAN[k].poin);
const JUMLAH = { tata: 0, dokkai: 0, kanji: 0, kijutsu: 0 };
questions.forEach((q, i) => JUMLAH[SECTION_OF(i)]++);
const MAKS_TERTULIS = BAGIAN_KEYS.reduce((t, k) => t + POIN[k] * JUMLAH[k], 0);

// Teks bacaan tetap tampil untuk soal berikutnya sampai ada bacaan baru (direset tiap bagian).
const PASSAGE_OF = [];
(function () {
    let last = null;
    questions.forEach((q, i) => {
        if (AWAL_BAGIAN.includes(i)) last = null;
        if (q.passage) last = q.passage;
        PASSAGE_OF[i] = last;
    });
})();

questions.forEach((q, i) => {
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
        console.error("❌ Kunci jawaban tidak valid di soal tertulis no." + (i + 1), q.answer);
    }
});

// ---------- bagian Choukai ----------
const JUMLAH_C = Object.keys(CK.kunci).length;
const MAKS_CHOUKAI = CK.bagian.reduce((t, b, i) => t + b.poin * (b.sampai - (i ? CK.bagian[i - 1].sampai : 0)), 0);
const MAKS_TOTAL = MAKS_TERTULIS + MAKS_CHOUKAI;
const BAGIAN_C_OF = n => CK.bagian.find(b => n <= b.sampai);

for (let n = 1; n <= JUMLAH_C; n++) {
    const maks = n <= CK.opsi4Sampai ? 4 : 3;
    if (!(CK.kunci[n] >= 1 && CK.kunci[n] <= maks)) console.error("❌ Kunci Choukai tidak valid di soal " + n, CK.kunci[n]);
}

const STORE_STATE = "to_state_" + CONFIG.ID + "_";
const STORE_QUEUE = "to_paket_pending";   // berbeda dari halaman lama (to_pending_results)

let state = null;
let current = 0;
let timerId = null;
let examActive = false;
let examFinished = false;
let lastViolationAt = 0;

// ---------- util ----------
function $(id) { return document.getElementById(id); }
function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function lsGet(key, fallback) {
    try {
        const v = localStorage.getItem(key);
        return v === null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
}
function lsSet(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* penyimpanan penuh / diblokir */ }
}
function saveState() {
    if (state) lsSet(STORE_STATE + state.name.toLowerCase(), state);
}

// ---------- modal (pengganti alert/confirm, supaya tidak memicu "blur") ----------
function showModal(title, html, buttons) {
    $("modalTitle").textContent = title;
    $("modalBody").innerHTML = html;
    const act = $("modalActions");
    act.innerHTML = "";
    (buttons || [{ label: "OK" }]).forEach(b => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = b.label;
        if (b.cls) btn.className = b.cls;
        btn.onclick = () => { hideModal(); if (b.action) b.action(); };
        act.appendChild(btn);
    });
    $("modal").style.display = "flex";
}
function hideModal() { $("modal").style.display = "none"; }

// ---------- fullscreen ----------
const FS_SUPPORTED = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
function isFullscreen() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
}
function enterFullscreen() {
    if (!FS_SUPPORTED || isFullscreen()) return;
    const el = document.documentElement;
    try {
        const p = el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen();
        if (p && p.catch) p.catch(() => { });
    } catch (e) { }
}
function exitFullscreen() {
    if (!isFullscreen()) return;
    try {
        const p = document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen();
        if (p && p.catch) p.catch(() => { });
    } catch (e) { }
}

// ---------- login ----------
function startExam() {
    if (!$("agreeRule").checked) {
        showModal("⚠️ Perhatian", "Anda harus membaca dan menyetujui peringatan sebelum memulai ujian.");
        return;
    }
    const name = $("studentName").value.trim().replace(/\s+/g, " ");
    const kelas = $("className").value.trim();
    const code = $("accessCode").value.trim();
    if (!name || !kelas || !code) {
        showModal("❌ Data belum lengkap", "Harap isi Nama, Kelas, dan Kode Akses terlebih dahulu!");
        return;
    }
    if (code !== CONFIG.KODE_AKSES) {
        showModal("❌ Kode akses salah", "Silakan hubungi Sensei.");
        return;
    }

    const saved = lsGet(STORE_STATE + name.toLowerCase(), null);
    if (saved && !saved.finished && Array.isArray(saved.answers) && saved.answers.length === questions.length) {
        // Lanjutkan ujian yang terputus (refresh / browser tertutup)
        state = saved;
        state.kelas = kelas;
        state.jawabC = state.jawabC || {};
        openExam(true);
        return;
    }

    const attemptKey = "attempt_" + CONFIG.ID + "_" + name.toLowerCase();
    const attempt = (parseInt(lsGet(attemptKey, 0), 10) || 0) + 1;
    lsSet(attemptKey, attempt);

    state = {
        name: name,
        kelas: kelas,
        attempt: attempt,
        fase: "tertulis",            // tertulis -> jeda -> choukai
        answers: new Array(questions.length).fill(null),
        jawabC: {},
        startedAt: Date.now(),
        deadline: Date.now() + CONFIG.WAKTU_DETIK * 1000,
        violations: [],
        sidebarSuspect: 0,
        finished: false
    };
    saveState();
    openExam(false);
}

function openExam(lanjut) {
    $("loginBox").style.display = "none";
    $("examContainer").style.display = "block";
    enterFullscreen();               // dipanggil dari klik tombol, jadi diizinkan browser
    examActive = true;
    examFinished = false;
    current = 0;
    try { history.pushState({ exam: true }, ""); } catch (e) { }
    window.scrollTo(0, 0);

    if (state.fase === "tertulis") {
        tampilTertulis();
        if (lanjut) {
            if (Date.now() >= state.deadline) {
                selesaiTertulis("Waktu habis (saat ujian terputus)");
            } else {
                showModal("🔄 Melanjutkan ujian",
                    "Ujian Anda sebelumnya belum selesai. Jawaban yang sudah tersimpan dipulihkan.<br>" +
                    "<b>Waktu tetap berjalan sejak awal ujian.</b>");
            }
        }
    } else {
        // jeda atau choukai
        if (state.fase === "choukai" && Date.now() >= state.deadlineC) {
            finishExam("Waktu habis (saat ujian terputus)");
            return;
        }
        tampilJeda();
        if (lanjut && state.fase === "choukai") {
            showModal("🔄 Melanjutkan Choukai",
                "Bagian tertulis Anda sudah tersimpan. Choukai dilanjutkan dari posisi waktunya sekarang.<br>" +
                "<b>Waktu Choukai tetap berjalan.</b>");
        }
    }
}

function setFase(teks) { $("faseLabel").textContent = teks; }

// =====================================================
// BAGIAN 1: TES TERTULIS
// =====================================================
function tampilTertulis() {
    setFase("Bagian 1 dari 2 · Tes Tertulis");
    $("tertulisBox").style.display = "block";
    $("choukaiBox").style.display = "none";
    generateNav();
    render();
    startTimer();
}

function render() {
    const q = questions[current];
    const box = $("passageBox");
    const passage = PASSAGE_OF[current];
    if (passage) {
        box.innerHTML = passage;
        box.style.display = "block";
    } else {
        box.innerHTML = "";
        box.style.display = "none";
    }

    $("kanjiInstruction").style.display = (current + 1 >= CONFIG.KANJI_BACA[0] && current + 1 <= CONFIG.KANJI_BACA[1] && !passage) ? "block" : "none";
    $("starHint").style.display = q.text.indexOf("blank-star") !== -1 ? "block" : "none";

    $("questionText").innerHTML = q.text;
    $("counter").textContent = "Soal " + (current + 1) + " / " + questions.length;
    $("progress").style.width = ((current + 1) / questions.length * 100) + "%";

    const terkunci = examFinished || state.fase !== "tertulis";
    const optionsDiv = $("options");
    optionsDiv.innerHTML = "";
    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.innerHTML = (i + 1) + ". " + opt;
        if (state.answers[current] === i) btn.classList.add("selected");
        btn.disabled = terkunci;
        btn.onclick = () => {
            if (!examActive || state.fase !== "tertulis") return;
            state.answers[current] = i;
            saveState();
            render();
        };
        optionsDiv.appendChild(btn);
    });

    $("prevBtn").disabled = terkunci || current === 0;
    $("nextBtn").disabled = terkunci || current === questions.length - 1;
    updateNav();
}

function go(step) {
    if (!examActive || state.fase !== "tertulis") return;
    const n = current + step;
    if (n < 0 || n >= questions.length) return;
    current = n;
    render();
    $("examContainer").scrollIntoView({ block: "start" });
}

function generateNav() {
    const nav = $("navGrid");
    nav.innerHTML = "";
    for (let i = 0; i < questions.length; i++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = i + 1;
        btn.onclick = () => {
            if (!examActive || state.fase !== "tertulis") return;
            current = i;
            render();
        };
        nav.appendChild(btn);
    }
}

function updateNav() {
    document.querySelectorAll("#navGrid button").forEach((btn, i) => {
        btn.classList.toggle("answered", state.answers[i] !== null);
        btn.classList.toggle("current", i === current);
        btn.disabled = examFinished || state.fase !== "tertulis";
    });
}

// ---------- timer (berdasarkan jam, tidak melambat saat tab di-background) ----------
function tampilWaktu(deadline) {
    const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    const m = Math.floor(left / 60), s = left % 60;
    $("timer").textContent = String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
    $("timer").classList.toggle("urgent", left <= 300);
    return left;
}

function startTimer() {
    clearInterval(timerId);
    const tick = () => {
        if (state.fase !== "tertulis") { clearInterval(timerId); return; }
        if (tampilWaktu(state.deadline) <= 0) selesaiTertulis("Waktu habis");
    };
    tick();
    timerId = setInterval(tick, 500);
}

function confirmFinish() {
    if (!examActive || state.fase !== "tertulis") return;
    const kosong = state.answers.filter(a => a === null).length;
    showModal("⏹️ Selesaikan tes tertulis?",
        (kosong > 0
            ? "Masih ada <b>" + kosong + " soal</b> yang belum dijawab.<br>"
            : "Semua soal sudah dijawab.<br>") +
        "Setelah ini Anda <b>tidak bisa kembali</b> ke soal tertulis dan lanjut ke <b>Choukai</b>.",
        [
            { label: "Kembali mengerjakan", cls: "secondary" },
            { label: "Ya, lanjut ke Choukai", cls: "danger", action: () => selesaiTertulis("Diselesaikan peserta") }
        ]);
}

function hitungTertulis() {
    const benar = { tata: 0, dokkai: 0, kanji: 0, kijutsu: 0 };
    let total = 0;
    state.answers.forEach((a, i) => {
        if (a !== null && a === questions[i].answer) {
            benar[SECTION_OF(i)]++;
            total++;
        }
    });
    const pct = k => JUMLAH[k] ? Math.round(benar[k] / JUMLAH[k] * 100) : 0;
    const point = {};
    BAGIAN_KEYS.forEach(k => point[k] = benar[k] * POIN[k]);
    const totalPoint = point.tata + point.dokkai + point.kanji + point.kijutsu;
    return { benar, total, pct, point, totalPoint, nilaiTotal: Math.round(totalPoint / MAKS_TERTULIS * 100) };
}

// Bagian tertulis selesai: nilai tertulis langsung dikirim (format sama dengan halaman lama),
// lalu peserta lanjut ke Choukai. Sengaja TIDAK memanggil finishExam, karena finishExam
// menutup kamera pengawas.
function selesaiTertulis(alasan) {
    if (state.fase !== "tertulis") return;
    clearInterval(timerId);
    state.fase = "jeda";
    state.tertulisSelesaiAt = Date.now();
    state.alasanTertulis = alasan;
    saveState();
    hideModal();
    kirimTertulis();
    tampilJeda();
}

function kirimTertulis() {
    if (state.tertulisTerkirim) return;
    const n = hitungTertulis();
    const selesai = state.tertulisSelesaiAt || Date.now();
    const payload = {
        id: CONFIG.ID_LAMA + "-" + state.name + "-" + state.attempt + "-" + state.startedAt,
        versi: CONFIG.VERSI,
        nama: state.name,
        kelas: state.kelas,
        attempt: state.attempt,
        tataBahasa: n.benar.tata,
        dokkai: n.benar.dokkai,
        kanji: n.benar.kanji,
        kijutsu: n.benar.kijutsu,
        total: n.total,
        nilai_tata: n.pct("tata"),
        nilai_dokkai: n.pct("dokkai"),
        nilai_kanji: n.pct("kanji"),
        nilai_kijutsu: n.pct("kijutsu"),
        nilai_total: n.nilaiTotal,
        point_tata: n.point.tata,
        point_dokkai: n.point.dokkai,
        point_kanji: n.point.kanji,
        point_kijutsu: n.point.kijutsu,
        total_point: n.totalPoint,
        alasan_selesai: state.alasanTertulis || "",
        pelanggaran: state.violations.length,
        catatan_pelanggaran: state.violations.map(v => v.jenis).join("; "),
        curiga_sidebar: state.sidebarSuspect || 0,
        durasi_menit: Math.round((selesai - state.startedAt) / 60000)
    };
    state.tertulisTerkirim = true;
    saveState();
    antre({ id: payload.id, url: CONFIG.ENDPOINT, body: payload });
    flushQueue();
}

// =====================================================
// BAGIAN 2: CHOUKAI
// =====================================================
function tampilJeda() {
    setFase("Bagian 2 dari 2 · Choukai");
    $("tertulisBox").style.display = "none";
    $("choukaiBox").style.display = "block";
    $("choukaiIntro").style.display = "block";
    $("choukaiSoal").style.display = "none";
    $("counter").textContent = "🎧 Choukai";
    $("timer").textContent = String(Math.floor(CK.waktuDetik / 60)).padStart(2, "0") + ":00";
    $("timer").classList.remove("urgent");
    const lanjut = state.fase === "choukai";
    $("btnMulaiChoukai").textContent = lanjut ? "▶ Lanjutkan Choukai" : "▶ Mulai Choukai";
    window.scrollTo(0, 0);
}

function mulaiChoukai() {
    if (!examActive) return;
    enterFullscreen();
    if (state.fase === "jeda") {
        state.fase = "choukai";
        state.choukaiMulai = Date.now();
        state.deadlineC = Date.now() + CK.waktuDetik * 1000;
        saveState();
    }
    $("choukaiIntro").style.display = "none";
    $("choukaiSoal").style.display = "block";
    buatSoalChoukai();
    putarAudio(true);
    startTimerChoukai();
    window.scrollTo(0, 0);
}

function buatSoalChoukai() {
    const c = $("questionsC");
    if (!document.getElementById("gayaOpsiTeks")) {
        const st = document.createElement("style");
        st.id = "gayaOpsiTeks";
        st.textContent = ".opsi-c.opsi-teks label { display: block; text-align: left; line-height: 1.8; }" +
            ".opsi-c.opsi-teks .opsi-teks-isi { margin-left: 10px; }";
        document.head.appendChild(st);
    }
    let html = "";
    let nomor = 1;
    CK.sections.forEach(sec => {
        html += '<div class="section-title">' + sec.name + "</div>";
        if (sec.intro) html += '<div class="section-intro">' + sec.intro + "</div>";
        sec.questions.forEach(q => {
            let konten = "";
            if (!(nomor >= CK.ringkas[0] && nomor <= CK.ringkas[1])) {
                if (q.type === "image") konten = '<img src="' + esc(q.content) + '" alt="Soal ' + nomor + '">';
                else if (q.type === "text") konten = "<p>" + q.content + "</p>";
                else if (q.content) konten = q.content;
                // Soal berbentuk teks + pilihan (mis. 会話・説明問題 versi D-E 170-174, F-G 144/145/176-180):
                // teks soal hanya ditampilkan bila bukan sekadar "問題 N".
                if (q.text && !/^\s*問題\s*\d+\s*$/.test(q.text)) konten += "<p>" + q.text + "</p>";
            }
            const besar = nomor >= CK.besar[0] && nomor <= CK.besar[1];
            const jml = nomor <= CK.opsi4Sampai ? 4 : 3;
            // Pilihan jawaban tertulis (q.options) ditampilkan di samping nomornya; nilai tetap 1..jml.
            const teksOpsi = Array.isArray(q.options) && q.options.length === jml ? q.options : null;
            let opsi = "";
            for (let v = 1; v <= jml; v++) {
                const cek = state.jawabC[nomor] === v ? " checked" : "";
                opsi += '<label><input type="radio" name="c' + nomor + '" value="' + v + '"' + cek + "> " + v +
                    (teksOpsi ? '<span class="opsi-teks-isi">' + teksOpsi[v - 1] + "</span>" : "") + "</label>";
            }
            html += '<div class="question-c' + (besar ? " question-large" : "") + '" id="qc' + nomor + '">' +
                "<p><b>Soal " + nomor + "</b></p>" + konten + '<div class="opsi-c' + (teksOpsi ? " opsi-teks" : "") + '">' + opsi + "</div></div>";
            nomor++;
        });
    });
    c.innerHTML = html;
    c.querySelectorAll('input[type="radio"]').forEach(inp => {
        inp.addEventListener("change", () => {
            if (!examActive || state.fase !== "choukai") return;
            const n = parseInt(inp.name.slice(1), 10);
            state.jawabC[n] = parseInt(inp.value, 10);
            saveState();
            hitungTerjawabC();
        });
    });
    hitungTerjawabC();
}

function hitungTerjawabC() {
    const n = Object.keys(state.jawabC).length;
    $("counter").textContent = "🎧 Choukai · terjawab " + n + " / " + JUMLAH_C;
}

const audio = () => $("audioC");
let audioSiap = false;

function putarAudio(dariTombol) {
    const a = audio();
    if (!a) return;
    if (!audioSiap) {
        audioSiap = true;
        a.addEventListener("pause", () => {
            // Audio tidak boleh dijeda: putar lagi selama Choukai berjalan (seperti halaman lama)
            if (!a.ended && examActive && state.fase === "choukai") a.play().catch(tampilTombolAudio);
        });
        a.addEventListener("ended", () => {
            $("audioStatus").innerHTML = "✅ Audio sudah selesai. Periksa jawaban Anda, lalu tekan <b>Kumpulkan</b>.";
            $("btnAudio").style.display = "none";
        });
        a.addEventListener("playing", () => {
            $("btnAudio").style.display = "none";
            $("audioStatus").textContent = "🔊 Audio sedang diputar. Audio tidak bisa dijeda atau diulang.";
        });
    }
    // Lanjutkan dari posisi waktu yang sudah berjalan (misalnya setelah refresh)
    const lewat = Math.max(0, (Date.now() - state.choukaiMulai) / 1000);
    const setPosisi = () => {
        if (lewat > 2 && isFinite(a.duration) && lewat < a.duration) a.currentTime = lewat;
        else if (lewat > 2 && isFinite(a.duration) && lewat >= a.duration) a.currentTime = a.duration;
    };
    if (a.readyState >= 1) setPosisi();
    else a.addEventListener("loadedmetadata", setPosisi, { once: true });
    const p = a.play();
    if (p && p.catch) p.catch(tampilTombolAudio);
}

function tampilTombolAudio() {
    if (!examActive || state.fase !== "choukai") return;
    $("btnAudio").style.display = "inline-block";
    $("audioStatus").textContent = "⚠️ Audio belum berputar. Tekan tombol di bawah.";
}

function startTimerChoukai() {
    clearInterval(timerId);
    const tick = () => {
        if (state.fase !== "choukai" || examFinished) { clearInterval(timerId); return; }
        if (tampilWaktu(state.deadlineC) <= 0) finishExam("Waktu habis");
    };
    tick();
    timerId = setInterval(tick, 500);
}

function confirmFinishChoukai() {
    if (!examActive || state.fase !== "choukai") return;
    const kosong = JUMLAH_C - Object.keys(state.jawabC).length;
    showModal("⏹️ Kumpulkan ujian?",
        (kosong > 0 ? "Masih ada <b>" + kosong + " soal Choukai</b> yang belum dijawab.<br>" : "Semua soal Choukai sudah dijawab.<br>") +
        "Yakin ingin mengumpulkan seluruh ujian?",
        [
            { label: "Kembali mengerjakan", cls: "secondary" },
            { label: "Ya, kumpulkan", cls: "danger", action: () => finishExam("Diselesaikan peserta") }
        ]);
}

function hitungChoukai() {
    const skor = {};
    const benar = {};
    CK.bagian.forEach(b => { skor[b.key] = 0; benar[b.key] = 0; });
    let detail = "";
    for (let n = 1; n <= JUMLAH_C; n++) {
        const j = state.jawabC[n] || 0;
        detail += "Q" + n + ":" + j + " ";
        if (j === CK.kunci[n]) {
            const b = BAGIAN_C_OF(n);
            skor[b.key] += b.poin;
            benar[b.key]++;
        }
    }
    const total = CK.bagian.reduce((t, b) => t + skor[b.key], 0);
    return { skor, benar, total, detail };
}

// =====================================================
// SELESAI (dipanggil sekali di akhir; menutup kamera pengawas)
// =====================================================
async function finishExam(alasan) {
    if (examFinished) return;
    examFinished = true;
    examActive = false;
    clearInterval(timerId);
    hideModal();

    const faseAkhir = state.fase;
    if (state.fase === "tertulis") {
        // Ujian berhenti saat tes tertulis (pelanggaran): tertulis tetap dikirim
        state.fase = "jeda";
        state.tertulisSelesaiAt = Date.now();
        state.alasanTertulis = alasan;
    }
    state.finished = true;
    state.finishedAt = Date.now();
    saveState();
    try { const a = audio(); if (a) a.pause(); } catch (e) { }
    exitFullscreen();

    kirimTertulis();

    const t = hitungTertulis();
    const c = hitungChoukai();
    const choukaiDikerjakan = faseAkhir === "choukai";
    const statusC = choukaiDikerjakan
        ? (/waktu habis/i.test(alasan) ? "Waktu Habis" : /pelanggaran/i.test(alasan) ? alasan : "Selesai")
        : "Tidak dikerjakan: " + alasan;
    const payloadC = {
        nama: state.name,
        kelas: state.kelas,
        foto: c.skor.foto,
        choudokukai: c.skor.choudokukai,
        outou: c.skor.outou,
        kaiwa: c.skor.kaiwa,
        total: c.total,
        status: statusC,
        detail: c.detail.trim()
    };
    antre({ id: CONFIG.ID + "-choukai-" + state.name + "-" + state.attempt + "-" + state.startedAt, url: CK.endpoint, body: payloadC });

    const total = t.totalPoint + c.total;
    const pct = Math.round(total / MAKS_TOTAL * 100);
    const lulus = total * 100 >= CONFIG.BATAS_LULUS * MAKS_TOTAL;
    const batasPoin = Math.ceil(CONFIG.BATAS_LULUS * MAKS_TOTAL / 100);

    $("tertulisBox").style.display = "none";
    $("choukaiBox").style.display = "none";
    $("homeBottom").style.display = "block";
    setFase("Ujian selesai");
    $("counter").textContent = "";
    $("timer").textContent = "00:00";

    const baris = (label, benar, jml, poin, maks) =>
        "<tr><td>" + label + "</td><td>" + benar + "/" + jml + "</td><td><b>" + poin + "</b> / " + maks + "</td></tr>";
    let rows = "";
    BAGIAN_KEYS.forEach(k => rows += baris(LABEL_BAGIAN[k], t.benar[k], JUMLAH[k], t.point[k], POIN[k] * JUMLAH[k]));
    rows += '<tr class="sub"><td>Subtotal Tes Tertulis</td><td></td><td><b>' + t.totalPoint + "</b> / " + MAKS_TERTULIS + "</td></tr>";
    CK.bagian.forEach((b, i) => {
        const jml = b.sampai - (i ? CK.bagian[i - 1].sampai : 0);
        rows += baris(b.label, c.benar[b.key], jml, c.skor[b.key], b.poin * jml);
    });
    rows += '<tr class="sub"><td>Subtotal Choukai' + (choukaiDikerjakan ? "" : " (tidak dikerjakan)") + "</td><td></td><td><b>" + c.total + "</b> / " + MAKS_CHOUKAI + "</td></tr>";

    let html =
        '<div class="hasil-box">' +
        "<h2>🎉 UJIAN SELESAI</h2>" +
        (/waktu habis/i.test(alasan) ? '<p class="merah">⏰ Waktu habis</p>' : "") +
        (/pelanggaran/i.test(alasan) ? '<p class="merah">🚫 ' + esc(alasan) + "</p>" : "") +
        "<b>👤 Nama:</b> " + esc(state.name) + " | <b>🏫 Kelas:</b> " + esc(state.kelas) + " | <b>🔄 Attempt:</b> " + state.attempt + "<br>" +
        "<b>📦 Paket:</b> " + esc(CONFIG.JUDUL) + "<br><br>" +
        '<table class="tabel-hasil"><tr><th>Bagian</th><th>Benar</th><th>Poin</th></tr>' + rows + "</table>" +
        '<div class="skor-total">📊 Total: ' + total + " / " + MAKS_TOTAL + " (" + pct + "%)</div>" +
        '<div class="status-lulus ' + (lulus ? "lulus" : "gagal") + '">' + (lulus ? "✅ LULUS" : "❌ TIDAK LULUS") + "</div>" +
        '<p class="kecil">Batas lulus ' + CONFIG.BATAS_LULUS + "% = " + batasPoin + " poin dari " + MAKS_TOTAL + ".</p>" +
        '<p id="sendStatus">⏳ Mengirim nilai ke Sensei… jangan tutup halaman ini.</p></div>';

    $("result").innerHTML = html;
    $("result").style.display = "block";
    $("result").scrollIntoView({ behavior: "smooth", block: "start" });

    afterSend(await flushQueue());
}

function afterSend(ok) {
    const st = $("sendStatus");
    if (!st) return;
    if (ok) {
        st.innerHTML = "✅ Nilai tes tertulis dan Choukai sudah terkirim ke Sensei.";
        st.style.color = "#27ae60";
    } else {
        st.innerHTML = "⚠️ <b>Nilai gagal terkirim</b> (cek koneksi internet). Nilai sudah disimpan di perangkat ini " +
            "dan akan dikirim ulang otomatis saat halaman try out dibuka lagi.<br>" +
            '<button type="button" id="retryBtn" class="retry-btn">🔁 Kirim Ulang</button>';
        st.style.color = "#c0392b";
        $("retryBtn").onclick = async () => {
            st.innerHTML = "⏳ Mengirim ulang…";
            st.style.color = "";
            afterSend(await flushQueue());
        };
    }
}

// ---------- kirim nilai (dengan antrian & kirim ulang) ----------
function antre(item) {
    const q = lsGet(STORE_QUEUE, []);
    if (!q.some(x => x.id === item.id)) q.push(item);
    lsSet(STORE_QUEUE, q);
}

let sedangKirim = null;
function flushQueue() {
    if (sedangKirim) return sedangKirim.then(() => flushQueue());
    sedangKirim = (async () => {
        const q = lsGet(STORE_QUEUE, []);
        let allOk = true;
        for (const item of q) {
            try {
                const ctrl = new AbortController();
                const to = setTimeout(() => ctrl.abort(), 15000);
                // mode "no-cors": Apps Script tidak mengirim header CORS untuk POST.
                // fetch hanya gagal (reject) jika jaringan putus/timeout.
                await fetch(item.url, {
                    method: "POST",
                    mode: "no-cors",
                    keepalive: true,
                    body: JSON.stringify(item.body),
                    signal: ctrl.signal
                });
                clearTimeout(to);
                lsSet(STORE_QUEUE, lsGet(STORE_QUEUE, []).filter(x => x.id !== item.id));
            } catch (e) {
                allOk = false;
            }
        }
        return allOk;
    })();
    const p = sedangKirim;
    p.finally(() => { if (sedangKirim === p) sedangKirim = null; });
    return p;
}

// Kirim ulang nilai yang tertunda setiap kali halaman dibuka
window.addEventListener("load", () => {
    if (lsGet(STORE_QUEUE, []).length) flushQueue();
});

// =====================================================
// ANTI-CHEAT (berlaku di tes tertulis dan Choukai)
// =====================================================
function pelanggaran(jenis) {
    if (!examActive) return;
    const now = Date.now();
    if (now - lastViolationAt < 3000) return;   // blur + visibilitychange sering terjadi bersamaan
    lastViolationAt = now;

    state.violations.push({ jenis: jenis, waktu: new Date(now).toISOString(), fase: state.fase });
    saveState();

    const ke = state.violations.length;
    if (ke >= CONFIG.MAX_PELANGGARAN) {
        finishExam("Pelanggaran ke-" + ke + ": " + jenis);
        return;
    }
    const sisa = CONFIG.MAX_PELANGGARAN - ke;
    showModal("⚠️ Peringatan " + ke + "/" + CONFIG.MAX_PELANGGARAN,
        "<b>" + esc(jenis) + "</b> terdeteksi.<br>" +
        "Jika terjadi <b>" + sisa + " kali lagi</b>, ujian akan diselesaikan otomatis.",
        [{
            label: "Saya mengerti, lanjutkan ujian", action: () => {
                enterFullscreen();
                if (state.fase === "choukai") { const a = audio(); if (a && a.paused && !a.ended) a.play().catch(tampilTombolAudio); }
            }
        }]);
}

document.addEventListener("visibilitychange", () => {
    if (document.hidden) pelanggaran("Pindah tab / membuka aplikasi lain");
});

window.addEventListener("blur", () => {
    setTimeout(() => {
        if (!document.hidden && !document.hasFocus()) pelanggaran("Keluar dari jendela ujian");
    }, 300);
});

// iPad / iPhone (iOS & iPadOS): layar penuh di Safari mudah lepas sendiri
// karena usapan atau gulir, jadi keluar layar penuh TIDAK dihitung pelanggaran.
// iPadOS Safari mengaku "Mac", maka dikenali dari layar sentuhnya.
function perangkatIOS() {
    const ua = navigator.userAgent || "";
    return /iPad|iPhone|iPod/.test(ua) ||
        ((navigator.platform === "MacIntel" || /Macintosh/.test(ua)) && navigator.maxTouchPoints > 1);
}
function onFullscreenChange() {
    if (FS_SUPPORTED && !perangkatIOS() && !isFullscreen()) pelanggaran("Keluar dari mode fullscreen");
}
document.addEventListener("fullscreenchange", onFullscreenChange);
document.addEventListener("webkitfullscreenchange", onFullscreenChange);

window.addEventListener("popstate", () => {
    if (!examActive) return;
    try { history.pushState({ exam: true }, ""); } catch (e) { }
    showModal("⛔ Tombol Back dinonaktifkan", "Selesaikan ujian dengan tombol di bawah halaman.");
});

window.addEventListener("beforeunload", e => {
    if (!examActive) return;
    e.preventDefault();
    e.returnValue = "";
});

document.addEventListener("keydown", e => {
    const k = (e.key || "").toLowerCase();
    const ctrl = e.ctrlKey || e.metaKey;
    if (k === "f12" || k === "f5" ||
        (ctrl && e.shiftKey && ["i", "j", "c", "k"].includes(k)) ||
        (ctrl && ["u", "s", "a", "p", "c", "r", "x", "v"].includes(k))) {
        e.preventDefault();
    }
});

document.addEventListener("contextmenu", e => e.preventDefault());
document.addEventListener("copy", e => { if (examActive) e.preventDefault(); });
document.addEventListener("cut", e => { if (examActive) e.preventDefault(); });
document.addEventListener("selectionchange", () => {
    if (!examActive) return;
    const sel = window.getSelection();
    if (sel && sel.toString().length > 0) sel.removeAllRanges();
});

// Google Translate / terjemahan otomatis browser
setInterval(() => {
    if (!examActive) return;
    const html = document.documentElement;
    const translated = /translated-(ltr|rtl)/.test(html.className) ||
        document.querySelector(".goog-te-banner-frame, #goog-gt-tt, .skiptranslate iframe") !== null ||
        (html.lang && !/^ja/i.test(html.lang));
    if (translated) pelanggaran("Penerjemah otomatis (Translate)");
}, 2000);

// Sidebar AI / DevTools ter-dock: hanya dicatat (kolom curiga_sidebar), tidak menghentikan ujian.
let sidebarWasOpen = false;
setInterval(() => {
    if (!examActive || !isFullscreen()) { sidebarWasOpen = false; return; }
    const open = (screen.width - window.innerWidth) > 250;
    if (open && !sidebarWasOpen) {
        state.sidebarSuspect = (state.sidebarSuspect || 0) + 1;
        saveState();
    }
    sidebarWasOpen = open;
}, 1500);
