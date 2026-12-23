/* All people, productions and scripts here are invented for this demo. Scripts are original. */
const PROJ = [
  { id: 'p1', n: 'Rumah di Ujung Rel', k: 'Film panjang', g: 'Drama', d: 'Satu keluarga harus meninggalkan rumah mereka di tepi rel yang akan diaktifkan lagi.' },
  { id: 'p2', n: 'Kantin Lantai Tiga', k: 'Serial web, 8 episode', g: 'Komedi', d: 'Komedi tentang kantin kantor yang tahu semua rahasia karyawannya.' },
];
// line: [speaker ('' = the actor), text, feeling]
const ROLES = [
  { id: 'laras', p: 'p1', n: 'Laras', lo: 25, hi: 35, close: 6, keep: 30, d: 'Anak sulung yang pulang setelah tujuh tahun. Terbiasa terlihat kuat, dan jarang meminta maaf.', ask: 'Mulai tenang. Jangan menangis sebelum baris terakhir.', L: [
    ['Ibu', 'Kamu pulang cuma mau ambil surat rumah?', 'tenang'], ['', 'Aku pulang karena Ibu tidak mengangkat telepon. Tiga hari, Bu.', 'takut'], ['Ibu', 'Teleponnya rusak.', 'tenang'], ['', 'Teleponnya di meja. Menyala. Ada sebelas panggilan dariku.', 'marah'], ['Ibu', 'Ibu tidak tahu harus bilang apa.', 'sedih'], ['', 'Bilang saja Ibu marah. Aku sudah siap dimarahi sejak naik kereta.', 'tenang'], ['', 'Yang aku tidak siap, Ibu masih menyimpan piringku.', 'sedih']] },
  { id: 'darmo', p: 'p1', n: 'Pak Darmo', lo: 50, hi: 65, close: 6, keep: 30, d: 'Penjaga palang kereta yang sudah pensiun, tetapi masih datang ke posnya setiap pagi.', ask: 'Bicara pelan. Humornya kering, jangan dibuat lucu.', L: [
    ['Petugas', 'Pak, pos ini sudah kosong dari dulu.', 'tenang'], ['', 'Kosong itu kalau tidak ada orangnya. Ini saya ada.', 'senang'], ['Petugas', 'Bulan depan keretanya jalan lagi. Palangnya otomatis.', 'tenang'], ['', 'Otomatis. Bagus. Kalau ada anak mengejar layangan, dia tahu?', 'marah'], ['Petugas', 'Ada sensornya, Pak.', 'tenang'], ['', 'Dulu saya juga punya sensor. Namanya takut.', 'takut'], ['', 'Satu kali saya terlambat. Satu kali saja. Jadi biarkan saya duduk di sini.', 'sedih']] },
  { id: 'tegar', p: 'p1', n: 'Tegar', lo: 10, hi: 13, close: 9, keep: 14, d: 'Adik bungsu yang menghafal jadwal kereta yang tidak pernah lewat.', ask: 'Bicara seperti menjelaskan hal penting kepada orang dewasa.', L: [
    ['Laras', 'Kamu ngapain di sini malam-malam?', 'tenang'], ['', 'Nunggu yang jam delapan lewat dua belas.', 'senang'], ['Laras', 'Keretanya sudah tidak ada, Gar.', 'sedih'], ['', 'Ada. Cuma terlambat. Terlambat dua puluh tahun.', 'tenang'], ['Laras', 'Siapa yang bilang begitu?', 'kaget'], ['', 'Bapak. Terus Bapak pergi, jadi aku yang nunggu.', 'sedih']] },
  { id: 'nia', p: 'p2', n: 'Nia', lo: 20, hi: 28, close: 3, keep: 30, d: 'Karyawan baru yang tidak sengaja mengirim keluhan tentang atasan ke grup seluruh kantor.', ask: 'Panik yang berusaha terlihat normal. Tempo cepat.', L: [
    ['Bu Yati', 'Es teh satu? Mukamu pucat.', 'tenang'], ['', 'Bu, kalau pesan sudah centang dua, masih bisa dibatalkan, tidak?', 'takut'], ['Bu Yati', 'Tergantung. Kirim ke siapa?', 'tenang'], ['', 'Ke semua orang. Semua. Termasuk yang saya omongin.', 'kaget'], ['Bu Yati', 'Yang kamu bilang napasnya bau rapat?', 'senang'], ['', 'Ibu sudah baca juga?', 'kaget'], ['', 'Es tehnya jadi dua, Bu. Yang satu buat saya siram ke HP.', 'senang']] },
  { id: 'bima', p: 'p2', n: 'Pak Bima', lo: 35, hi: 48, close: -4, keep: 30, d: 'Atasan yang yakin dirinya disukai semua orang.', ask: 'Tulus. Pak Bima tidak tahu bahwa dirinya lucu.', L: [
    ['Nia', 'Pak, soal pesan yang tadi pagi...', 'takut'], ['', 'Sudah saya baca. Saya cetak, malah.', 'senang'], ['Nia', 'Dicetak, Pak?', 'kaget'], ['', 'Jarang ada yang jujur di kantor ini. Bau rapat. Itu metafora, kan?', 'tenang'], ['Nia', 'Iya, Pak. Metafora.', 'takut'], ['', 'Syukurlah. Soalnya saya sudah beli permen dua kilo.', 'sedih']] },
];
const CRIT = [
  { k: 'eks', n: 'Ekspresi', h: 'Wajah dan tatapan mengikuti isi dialog', a: 'Wajah sama di semua baris', c: 'Berubah, tetapi kadang terlambat', e: 'Terbaca bahkan tanpa suara' },
  { k: 'laf', n: 'Pelafalan', h: 'Kata jelas dan tempo pas', a: 'Banyak kata tidak terdengar', c: 'Jelas, tempo masih rata', e: 'Jelas, jeda terasa disengaja' },
  { k: 'emo', n: 'Emosi', h: 'Perasaan terasa jujur dan berkembang', a: 'Terdengar membaca', c: 'Terasa di beberapa baris', e: 'Tumbuh dari awal sampai akhir' },
  { k: 'cok', n: 'Kecocokan', h: 'Sesuai dengan tokoh dan arahan', a: 'Jauh dari tokoh', c: 'Bisa diarahkan', e: 'Tokohnya langsung hidup' },
];
const TEAM = { me: 'Kamu', ratri: 'Ratri Anindya', bagas: 'Bagas Wiraguna' };
// role | name | age | city | experience | level 1-5 | days ago | decision | note by Ratri | note by Bagas
const RAW = `laras|Sekar Widuri|29|Yogyakarta|Teater kampus, 2 film pendek|4.6|5|ya|Jeda sebelum "piringku" kuat sekali.|Tidak berlebihan. Mau lihat versi lebih dingin.
laras|Maya Kusumastuti|33|Bandung|Serial TV, peran pendukung|4.1|5|ya|Marahnya tertahan, pas dengan arahan.|Suara bagus, wajah masih aman.
laras|Intan Prameswari|26|Jakarta|Iklan, 6 kali|3.2|4||Cantik di kamera, emosinya belum sampai.|Bisa diarahkan.
laras|Dhea Lestari|31|Surabaya|Teater, 8 tahun|4.3|4|mungkin|Sedikit terlalu besar untuk kamera.|Paling hidup di baris kelima.
laras|Kirana Ayuningtyas|24|Semarang|Belum ada|2.6|3|tidak|Masih membaca.|
laras|Putri Handayani|28|Malang|2 film pendek|3.7|2||Tenang di awal, naik di akhir. Menarik.|
laras|Wulan Septiani|30|Jakarta|Pengisi suara, 4 tahun|3.9|1||Suaranya kuat, matanya belum ikut.|Enak didengar.
laras|Ajeng Pratiwi|27|Solo|Teater, 3 tahun|3.5|0||Jujur, tetapi jedanya terlalu panjang.|
darmo|Sutrisno Hadi|61|Yogyakarta|Ketoprak, 30 tahun|4.7|5|ya|Baris "Namanya takut" langsung membuat diam.|Setuju. Tidak perlu banyak arahan.
darmo|Bambang Suharjo|57|Semarang|Teater, 15 tahun|4.0|4|mungkin|Hangat, tetapi terlalu cepat.|Humornya sudah kering, bagus.
darmo|Joko Santosa|52|Jakarta|FTV, 12 judul|3.1|3||Terlalu dibuat sedih.|
darmo|Agus Wardoyo|64|Solo|Belum ada, pensiunan guru|3.8|1||Tidak terasa berakting. Itu bagus.|Pelafalan perlu dilatih.
tegar|Rafi Mahendra|12|Yogyakarta|Teater sekolah|4.4|3|ya|Sangat yakin dengan jadwalnya. Pas.|Natural, tidak meniru orang dewasa.
tegar|Dimas Prayoga|11|Bekasi|Iklan, 2 kali|3.3|3||Terlihat menghafal.|Coba tanpa naskah.
tegar|Gilang Saputra|13|Magelang|Belum ada|3.6|1||Percaya diri, sedikit terburu-buru.|
nia|Tiara Maharani|23|Jakarta|Komedi tunggal, 2 tahun|4.5|6|ya|Temponya tepat, paniknya lucu.|Improvisasi kecilnya bagus.
nia|Salsa Nabila|21|Depok|Konten video, 3 tahun|3.8|6|mungkin|Segar, pelafalan perlu dijaga.|Cocok kalau tokohnya lebih muda.
nia|Rani Oktaviani|27|Bandung|Improvisasi, 4 tahun|4.2|5|ya|Reaksi "Ibu sudah baca juga?" terbaik.|Waktu komedinya matang.
nia|Vina Anggraeni|25|Tangerang|Belum ada|2.8|5|tidak|Paniknya datar.|Terlalu pelan.
nia|Citra Permata|24|Jakarta|Serial web, 1 judul|3.6|2||Paniknya pas, akhirnya kurang.|
nia|Mega Puspita|22|Bogor|Teater kampus|3.4|0||Lucu saat diam. Coba tempo lebih cepat.|
bima|Hendra Kurniawan|42|Jakarta|FTV, 20 judul|4.1|12|mungkin|Lucu, tetapi sadar bahwa dirinya lucu.|Pilihan kedua.
bima|Yoga Pramudya|39|Bandung|Teater, 10 tahun|4.6|11|ya|Tulus sekali. Kalimat permen menang.|Ini Pak Bima.
bima|Fajar Nugroho|37|Surabaya|Iklan, 5 kali|3.0|10|tidak|Terlalu galak.|Kurang tulus.`;
const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
const rnd = s => { let x = hash(s) || 1; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; }; };
const DAY = 864e5;
const seedSubs = now => RAW.split('\n').map((l, i) => {
  const [r, n, age, city, exp, lv, ago, st, nr, nb] = l.split('|'), R = rnd(n), sc = () => CRIT.map(() => Math.max(1, Math.min(5, Math.round(+lv + (R() - .5) * 1.7))));
  const rev = {}; if (nr) rev.ratri = { s: sc(), n: nr }; if (nb) rev.bagas = { s: sc(), n: nb }; if (st && r !== 'nia') rev.me = { s: sc(), n: '' };
  return { id: 's' + (i + 1), r, n, age: +age, city, exp, at: now - ago * DAY - Math.floor(R() * 5e6), pace: +(1.9 + R() * .9).toFixed(2), st: st || '', rev, takes: 1 + Math.floor(R() * 3), ...(+age < 18 ? { par: 'Orang tua ' + n.split(' ')[0] } : {}) };
});
