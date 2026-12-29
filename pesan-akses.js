// Teks pesan siap kirim untuk Kode Akses siswa dan PIN Sensei.
// Dipakai bersama oleh panel-sensei.html dan bagikan-akses.html, jadi cukup diubah di sini.
// Jangan menulis PIN, kode, NIS, atau nama asli di berkas ini: repo dan situsnya publik.
(function () {
  'use strict';
  var WEB = 'https://jauharisaputra.github.io/jayadi-daichi-quiz/';
  function namaSensei(p) { return String(p.nama).split(';')[0].trim(); }
  window.PesanAkses = {
    namaSensei: namaSensei,
    siswa: function (s) {
      return 'Halo ' + s.nama + ', berikut akses Rapor & Progres belajar Anda di Jayadi Nihongo Learning Center:\n\n' +
        'NIS: ' + s.nis + '\nKode Akses: ' + s.kode + '\n\n' +
        '📈 Progres Saya (nilai bab, Fukushuu, kehadiran):\n' + WEB + 'progres-saya.html\n\n' +
        '📄 Rapor (setelah kelas selesai dinilai):\n' + WEB + 'rapor-siswa.html\n\n' +
        'Kode ini rahasia, mohon jangan dibagikan ke orang lain. 🙏';
    },
    senseiRapor: function (p) {
      return 'Halo ' + namaSensei(p) + ' Sensei, berikut PIN Rapor JNLC Anda:\n\n' +
        'PIN: ' + p.pin + '\n\n' +
        'Cara pakai: buka ' + WEB + 'rapor-siswa.html#sensei , pilih level (N5/N4), masukkan PIN, lalu pilih kelas. ' +
        'Di sana Sensei bisa mencetak rapor kelas dan melihat kode akses siswa.\n\n' +
        'PIN ini rahasia, mohon tidak dibagikan. 🙏';
    },
    senseiPantau: function (p) {
      return 'Halo ' + namaSensei(p) + ' Sensei, berikut PIN untuk memantau kamera siswa saat ujian di web JNLC:\n\n' +
        'PIN: ' + p.pin + '\n\n' +
        'Cara pakai: buka ' + WEB + 'pemantau-to.html , isi PIN Sensei, tekan Masuk, lalu pilih ujian dan kelasnya. ' +
        'PIN ini sama dengan PIN Rapor Sensei.\n\n' +
        'PIN ini rahasia, mohon tidak dibagikan. 🙏';
    }
  };
})();
