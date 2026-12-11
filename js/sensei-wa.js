/*
 * Daftar nomor WhatsApp Sensei — dipakai halaman Pengajuan Cuti (pengajuan-cuti.html).
 *
 * Cara mengisi (cukup edit file ini):
 *   nama  : nama Sensei seperti yang ingin ditampilkan ke siswa
 *   wa    : nomor WhatsApp, boleh 08xx atau 62xx (spasi/tanda hubung boleh)
 *   kelas : nama kelas yang diajar Sensei ini, persis atau sebagian dari nama kelas
 *           di daftar kelas (mis. 'Numata'). Dipakai untuk memilih Sensei otomatis
 *           setelah siswa memilih kelasnya. Boleh dikosongkan: [].
 *
 * Contoh:
 *   { nama: 'Contoh Sensei', wa: '0812-0000-0000', kelas: ['Numata', 'Yotsukaido'] },
 *
 * Selama daftar ini kosong, tombol "Kirim ke Sensei" tetap bisa dipakai:
 * WhatsApp akan meminta siswa memilih sendiri kontak Sensei-nya.
 */
window.JNLC_SENSEI = [
  { nama: 'Jauhari Saputra', wa: '085159296337', kelas: ['Numata', 'Yotsukaido', 'Goshogawara'] },
];
