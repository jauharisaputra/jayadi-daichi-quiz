# Tugas Harian Bab 26

Aktifkan halaman GitHub Pages setelah web app Apps Script siap. Lembar hasil dibuat terpisah untuk kategori tugas harian. Jangan unggah kunci ke repositori.

1. Buat proyek Apps Script khusus dan salin `LatihanBab26.gs` ke editor.
2. Di Setelan Proyek, tambahkan properti skrip `BAB26_KEYS` dari TSV privat yang memuat 73 baris bernomor. Kolom menggunakan tab. Mode A dinilai dengan pencocokan kunci dan mode R dikirim untuk ditinjau jika tidak cocok dengan variasi terdaftar. Pisahkan alternatif dengan `|`.
3. Jalankan `setupBab26` dari editor untuk membuat spreadsheet privat. Skrip membutuhkan akses Google Sheets untuk membuat dan mengisi lembar hasil serta UrlFetchApp untuk memeriksa kredensial melalui layanan Rapor N4.
4. Terapkan sebagai Web App yang berjalan sebagai pemilik dan dapat dibuka siswa, termasuk pengguna tanpa sesi Google. Uji respons kesiapan GET, penolakan login yang keliru, serta alur siswa tes yang sah. Pasang URL HTTPS berakhiran `/exec` pada `data-api` di `latihan-bab26.html`, lalu terbitkan.
5. Kolom Periksa N di spreadsheet menyimpan poin soal N. Jika sel tampil sebagai Periksa, baca kolom Jawaban N lalu isi 1 untuk benar atau 0 untuk salah. Siswa dapat memperbarui nilai dari halaman hasil. Nilai menjadi final jika semua jawaban selesai diperiksa.

Setiap soal berbobot satu poin. Ketepatan = benar ÷ 73 × 100. Nilai tugas = 80 + (benar ÷ 73 × 20). Timer 90 menit ditetapkan oleh server. Kiriman harus diterima sebelum batas waktu. Draf bertahan saat tab yang sama dimuat ulang.

Daftar hasil ini dapat direkap sebagai Tugas Harian Bab 26. Penghitungan Fukushuu, nilai kuis lama, dan bobot nilai Rapor N4 tidak membutuhkan perubahan untuk fitur ini.
