# Lakon

Perkenalan: https://yonaa.github.io/lakon/

Demo: https://yonaa.github.io/lakon/demo/

Demo audisi video. Tim casting membagikan satu tautan, aktor berlatih dan merekam di browser, lalu semua rekaman dinilai dengan kriteria yang sama. Gaya TB, gelap dan terang. Semua orang, produksi, dan naskah fiktif; naskahnya asli.

- **Casting:** buat peran dan naskah, undang aktor, tonton, nilai 4 kriteria (1 sampai 5), beri keputusan, bandingkan. Nilai tim tersembunyi sampai kamu menilai.
- **Aktor:** izin dan masa simpan video, latihan bebas dengan teks berjalan dari baris mana saja, hitung mundur, rekam sampai 3 kali, pilih satu, kirim, tarik kapan saja. Di bawah 18 tahun wajib izin orang tua.
- **Tampilan:** lima tempat di bilah bawah (di kiri pada layar lebar): Beranda, Cari, tombol tambah, Perlu tindakan, dan Kamu. Pilih sisi Aktor atau Casting di pojok kiri atas. Latihan, rekam, dan tinjau memakai satu layar kamera penuh dengan naskah tetap terlihat.
- **Privasi:** sisi aktor tidak bisa mencari aktor lain dan tidak melihat skor. Kamera baru bisa dinyalakan setelah izin dicentang.
- **Batas demo:** tidak ada server. Video tetap di perangkat dan hilang saat halaman dimuat ulang. Tautan undangan bisa dibuka di perangkat lain, tetapi rekaman aktor tidak terkirim balik. Wajah contoh adalah ilustrasi.

`./build.sh` menggabungkan `src/` menjadi `demo/index.html`. Uji: `node smoke.js` dan `node smoke-density.js` (atur `JSDOM_PATH`).
