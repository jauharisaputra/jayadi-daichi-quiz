# Pasang fitur Surat Cuti di Apps Script "Rapor JNLC"

Fitur ini menyimpan surat cuti siswa (PDF bertanda tangan) supaya Sensei kelasnya bisa membuka dan mengunduhnya di halaman Rapor, mode Sensei.

- **Disimpan di:** folder Google Drive pribadi pemilik script, "Surat Cuti Siswa JNLC (RAHASIA)", dan tab baru "Pengajuan Cuti" di sheet "Akses Rapor JNLC (RAHASIA)". Nomor KTP hanya ada di dalam PDF, tidak di kolom sheet.
- **Yang bisa membuka PDF:** Sensei Utama kelas siswa (PIN Sensei), PIN Admin, dan pemilik script. File Drive tidak dibagikan; unduhan lewat script.
- **Daftar terbuka:** halaman `daftar-cuti.html` bisa dibuka siapa saja dan hanya menampilkan nama, kelas, level, cabang, Sensei, tanggal mulai–selesai dan status. NIS, alasan, nomor KTP dan PDF tidak ikut.
- **Masuk siswa:** siswa memilih Kelas → Nama lalu mengisi Kode Akses; NIS dicari script dan baru dikirim ke halaman setelah kode cocok. Masuk dengan NIS tetap bisa.

## Langkah (sekali saja)

1. Buka proyek Apps Script **Rapor JNLC**.
2. Klik **+** di samping "File" → **Skrip**, beri nama `Cuti`. Hapus isi bawaannya, lalu tempel seluruh isi file `Cuti.gs`. Simpan.
3. Buka file **Kode.gs**, cari fungsi `ujianPost_`. Tepat di bawah baris

   ```
   var a = String(p.action || '');
   ```

   tambahkan satu baris ini:

   ```
   if (['cutiSaya', 'ajukanCuti', 'daftarCuti', 'unduhCuti', 'daftarCutiPublik'].indexOf(a) >= 0) return cutiPost_(p);   // Pengajuan Cuti (file Cuti.gs)
   ```

   Simpan.
4. Pilih fungsi **setupCuti** di toolbar → **Jalankan**. Bila diminta izin, izinkan. Log eksekusi menampilkan link folder surat cuti.
5. **Deploy → Kelola deployment → ✏️ Edit → Versi: Versi baru → Terapkan.** URL Web App tetap sama.

Setelah itu halaman `pengajuan-cuti.html`, `daftar-cuti.html` dan tombol **🗓️ Surat Cuti** di Rapor → Sensei langsung tersambung.
