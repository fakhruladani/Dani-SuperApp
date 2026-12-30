import { t as T } from '../../shared/i18n.js';

// Content of the in-app guide (Panduan) and the guided tour.
// `where` tells where a feature lives; `open` is the page (and params) the "Buka" button navigates to.

const GUIDE_ID = [
  {
    id: 'mulai', icon: 'bolt', title: 'Mulai cepat', where: 'Seluruh aplikasi',
    intro: 'D\'Super App berjalan di latar belakang sejak Windows menyala. Ikon "D" ada di tray (pojok kanan bawah). Klik ikon itu untuk membuka jendela utama.',
    items: [
      ['Pindah menu', 'Pakai menu di kiri, atau Ctrl+1 sampai Ctrl+8 sesuai urutan menu.'],
      ['Cari apa saja', 'Tekan Ctrl+K untuk mencari catatan, acara, tugas, dan transaksi, atau menjalankan perintah seperti "Buat catatan baru".'],
      ['Catatan cepat', 'Tekan Ctrl+Shift+Space dari aplikasi mana pun untuk mencatat tugas, catatan, pengingat, atau transaksi tanpa membuka aplikasi.'],
      ['Widget mini', 'Tombol kotak-kotak di kanan atas membuka widget jam, agenda, dan tugas yang selalu di atas.'],
      ['Mode terang/gelap', 'Tombol bulan/matahari di kanan atas, atau Pengaturan → Umum → Tema (bisa ikut Windows).'],
      ['Tutup jendela', 'Tombol × hanya menyembunyikan jendela ke tray, pengingat tetap jalan. Untuk keluar penuh: klik kanan ikon tray → Keluar.'],
      ['Input cepat (/)', 'Tombol bulat di kanan bawah (atau Ctrl+/). Ketik / atau klik tombol / lalu pilih perintah: /keuangan, /tugas, /acara, /catatan, /wealth, /kebiasaan. Asisten menanyakan langkah demi langkah dengan pilihan tombol, menampilkan ringkasan, lalu menyimpan setelah kamu klik Simpan. Bukan AI: isinya pola tetap.'],
      ['Menu klik kanan', 'Klik kanan pada catatan, acara, tanggal kalender, tugas, proyek, transaksi, saham, berita, atau teks untuk aksi cepat: duplikat, ubah tenggat, prioritas, ekspor, salin, hapus.'],
      ['Ubah lebar panel', 'Geser garis di antara panel ke kiri atau kanan: menu kiri, daftar catatan, panel kalender, anggaran, alert market, ringkasan Total Wealth, daftar proyek, dan daftar isi panduan. Klik dua kali garisnya untuk kembali ke ukuran awal. Ukuran diingat.']
    ],
    open: { page: 'home' }
  },
  {
    id: 'beranda', icon: 'home', title: 'Beranda', where: 'Menu Beranda (Ctrl+1)',
    intro: 'Ringkasan hari ini dalam satu layar.',
    items: [
      ['Cuaca & lokasi', 'Cuaca sekarang, per 3 jam, dan 6 hari ke depan. Ganti lokasi di Pengaturan → Umum → Lokasi untuk cuaca.'],
      ['Agenda 7 hari', 'Acara dan libur nasional seminggu ke depan. Klik untuk membuka tanggalnya di Kalender.'],
      ['Ringkasan hari ini', 'Jumlah agenda, tugas, cuaca, dan sisa anggaran. Centang kebiasaan harian langsung di sini.'],
      ['Tugas', 'Ketik tugas dengan bahasa biasa, misalnya "kirim laporan besok 09.00 #kerja".'],
      ['Keuangan, pasar, berita, catatan', 'Ringkasan modul lain. Klik tombolnya untuk membuka detail.']
    ],
    open: { page: 'home' }
  },
  {
    id: 'kalender', icon: 'cal', title: 'Kalender & pengingat', where: 'Menu Kalender (Ctrl+2)',
    intro: 'Tampilan Hari, Minggu, Bulan, dan Agenda. Di tampilan Bulan, gulir ke bawah atau ke atas untuk pindah bulan; judul di atas ikut berubah.',
    items: [
      ['Buat acara', 'Tombol Buat, klik dua kali tanggal di tampilan Bulan, atau seret di tampilan Hari/Minggu untuk memilih jam.'],
      ['Pengingat', 'Atur di kolom "Pengingat" saat membuat acara (saat mulai sampai 1 minggu sebelum). Notifikasi muncul di Windows.'],
      ['Laptop mati saat jadwal', 'Pengingat yang terlewat muncul begitu laptop menyala (maksimal 3 hari ke belakang), ditandai "Terlewat".'],
      ['Tunda atau selesai', 'Di notifikasi dalam aplikasi: Tunda 10 mnt, Lihat, atau Selesai.'],
      ['Acara berulang', 'Pilih setiap hari, minggu, bulan, atau tahun, dan tanggal berakhirnya bila perlu.'],
      ['Deskripsi hari', 'Klik sebuah tanggal, lalu tulis catatan di panel kanan. Tersimpan otomatis.'],
      ['Pindah jadwal', 'Seret acara ke tanggal/jam lain, atau tarik ujungnya untuk mengubah durasi.'],
      ['Kalender & warna', 'Panel kanan bawah: tampilkan/sembunyikan kalender, ubah warna, tambah kalender baru, tampilkan libur nasional dan tenggat tugas.'],
      ['Google Calendar', 'Pengaturan → Google → Pilih kalender: acara dari kalender Google yang dipilih tampil di sini, dan acara yang kamu buat, ubah, atau hapus di kalender itu ikut berubah di Google (otomatis tiap 3 menit, atau tombol "Sinkron Google" di panel kanan bawah). Acara berulang dari Google hanya bisa diubah di Google.'],
      ['Impor/ekspor', 'File .ics dari Google Calendar atau Outlook lewat tombol di panel kanan bawah.']
    ],
    open: { page: 'cal' }
  },
  {
    id: 'catatan', icon: 'note', title: 'Catatan', where: 'Menu Catatan (Ctrl+3)',
    intro: 'Catatan dengan format lengkap dan coretan pena. Semua tersimpan otomatis.',
    items: [
      ['Buat catatan', 'Tombol + di atas daftar, atau "Baru dari template" (Bimbingan / konsultasi, Rapat, Jurnal harian).'],
      ['Format teks', 'Font, ukuran, judul, tebal (Ctrl+B), miring (Ctrl+I), garis bawah (Ctrl+U), coret, warna teks, stabilo, daftar, checklist, perataan, tautan.'],
      ['Coret pakai pena', 'Pilih ikon pena di toolbar, lalu gambar bebas. Ada juga stabilo bebas dan penghapus. Ctrl+Z membatalkan coretan.'],
      ['Zoom', 'Tombol kaca pembesar di kanan toolbar, atau Ctrl + / Ctrl - / Ctrl 0.'],
      ['Tag & sematkan', 'Klik "+ tambah tag" di atas editor. Saat mengetik, tag yang sudah ada muncul sebagai saran: pilih dengan panah + Enter atau klik. Sematkan catatan penting dari bagian bawah editor.'],
      ['Jendela mengambang', 'Tombol "Jendela mengambang" di bawah editor menjadikan catatan sticky note di desktop. Di sticky: pilih warna lewat ···, tombol pin untuk selalu di atas, + untuk sticky baru.'],
      ['Simpan template', 'Buka "Baru dari template", lalu simpan catatan yang terbuka sebagai template.'],
      ['Gambar', 'Tempel screenshot dengan Ctrl+V, seret file gambar ke catatan, atau tombol gambar di toolbar. Gambar dikecilkan otomatis dan ikut terenkripsi.'],
      ['Ekspor PDF / Word / teks', 'Tombol Ekspor di bawah editor atau klik kanan catatan. PDF menyertakan gambar dan coretan pena. Word (.docx) menyertakan gambar, tanpa coretan pena. Teks (.txt) hanya berisi tulisan. Markdown menyimpan gambar di folder sebelahnya.']
    ],
    open: { page: 'notes' }
  },
  {
    id: 'keuangan', icon: 'wallet', title: 'Keuangan', where: 'Menu Keuangan (Ctrl+4)',
    intro: 'Buku kas bergaya spreadsheet per bulan, dengan pilihan tahun di kiri atas.',
    items: [
      ['Sembunyikan nominal', 'Saat aplikasi dibuka dan setiap kali terkunci, angka uang tampil Rp ••••••. Tombol mata di samping tahun (dan di kartu Keuangan di Beranda) menampilkan atau menyembunyikannya. Klik sel nominal untuk melihat atau mengubah satu angka saja. Bisa dimatikan di Pengaturan → Keamanan.'],
      ['Isi transaksi', 'Ketik langsung di baris biru paling bawah tabel, lalu Enter. Atau tombol "Transaksi".'],
      ['Google Sheets', 'Catat lewat sheet (misalnya oleh asisten chat) lalu tombol "Sinkron Sheets" di kanan atas mengambil transaksi baru. Hubungkan sheet-mu sendiri di Pengaturan → Google Sheets dengan satu kode koneksi; impor otomatis juga berjalan tiap 5 menit.'],
      ['Edit di sel', 'Klik sel tanggal, keterangan, kategori, atau nominal untuk mengubahnya. Ikon tempat sampah menghapus baris.'],
      ['Anggaran', 'Panel kanan menunjukkan pemakaian per kategori. Klik angkanya untuk anggaran khusus bulan itu. Anggaran default ada di tab "Kategori & anggaran".'],
      ['Sisa anggaran', 'Total anggaran dikurangi pengeluaran di kategori yang punya anggaran. Set anggaran 0 bila tidak ingin memakainya.'],
      ['Rekap tahunan', 'Grafik arus kas, perbandingan dengan tahun lalu, tabel per bulan, dan komposisi per kategori.'],
      ['Total Wealth', 'Tab terakhir, seperti spreadsheet: satu kolom per akun (bank, e-wallet, cash, saham, reksa dana), satu baris per tanggal, plus kolom Total dan Perubahan. "Tanggal baru" menyalin nilai terakhir, jadi cukup ubah yang berubah. Sel kosong memakai nilai tanggal sebelumnya. Utang ditulis negatif.'],
      ['Grafik kekayaan', 'Di atas tabel. Sumbu waktunya mengikuti tanggal pencatatan yang sebenarnya, jadi jarak antar titik sesuai jarak antar tanggal. Pilih rentang 3 bulan sampai Semua, atau Per akun untuk melihat komposisinya.'],
      ['Impor dari spreadsheet', 'Total Wealth → "Impor / tempel": salin tabel dari Google Sheets/Excel (Tanggal + kolom akun) lalu tempel, atau pilih file CSV. Kolom Total dilewati, format tanggal D/M atau M/D dikenali otomatis.'],
      ['Kolom akun', 'Klik judul kolom untuk ganti nama atau kategori. Klik kanan untuk geser kiri/kanan atau hapus kolom.'],
      ['Ekspor & impor', 'Ekspor Excel (semua sheet termasuk Total Wealth), ekspor CSV, dan impor CSV lewat ikon di kanan atas.']
    ],
    open: { page: 'fin' }
  },
  {
    id: 'market', icon: 'chart', title: 'Market & Berita', where: 'Menu Market & Berita (Ctrl+5)',
    intro: 'Harga tertunda sekitar 10 sampai 15 menit dari Yahoo Finance, dan berita dari RSS media Indonesia.',
    items: [
      ['Watchlist', 'Klik kartu untuk melihat grafik. Tambah simbol lewat tombol "Simbol" (saham BEI berakhiran .JK, misalnya BBRI.JK).'],
      ['Grafik', 'Rentang 1 hari sampai 5 tahun, candle atau garis, serta MA 20/50.'],
      ['Alert harga', 'Panel kanan grafik: atur batas naik/turun, notifikasi muncul saat harga menyentuh batas.'],
      ['Berita', 'Tab Berita: Finance, Indonesia, dan Disimpan. Ikon penanda menyimpan berita untuk dibaca nanti. Sumber RSS diatur di Pengaturan → Berita & market.']
    ],
    open: { page: 'market' }
  },
  {
    id: 'fokus', icon: 'timer', title: 'Fokus & Tugas', where: 'Menu Fokus & Tugas (Ctrl+6)',
    intro: 'Pomodoro, daftar tugas, kebiasaan, dan statistik.',
    items: [
      ['Pomodoro', 'Fokus 25 menit, istirahat 5, istirahat panjang tiap 4 sesi (durasi bisa diubah di Pengaturan). Timer tetap jalan saat pindah menu dan terlihat di menu kiri.'],
      ['Mode jangan ganggu', 'Selama sesi fokus, alert harga dan ringkasan pagi ditahan. Pengingat acara tetap muncul.'],
      ['Tugas bahasa alami', 'Kata yang dikenali: hari ini, besok, lusa, nama hari, 12/11, jam 9, 14.30, #tag, !tinggi.'],
      ['Edit tugas', 'Klik judul tugas untuk mengatur tenggat, jam, prioritas, pengingat, dan catatan.'],
      ['Kebiasaan', 'Centang kotak per hari. Angka di kanan adalah streak hari berturut-turut. Panah di atas tabel membuka minggu-minggu sebelumnya.'],
      ['Istirahat mata 20-20-20', 'Fokus & Tugas → kartu Istirahat mata: tiap 20 menit di depan layar, jendela kecil muncul di atas aplikasi lain dengan hitung mundur 20 detik. Lihat benda sejauh sekitar 6 meter sampai selesai. Hanya waktu di depan laptop yang dihitung; tidak menyentuh laptop 5 menit atau mengunci layar dianggap istirahat. Jarak dan lama jeda bisa diubah, Tunda 5 menit atau Lewati bila sedang sibuk. Pengingat ini mati setiap kali aplikasi dibuka; nyalakan lewat sakelar di kartu saat dibutuhkan.'],
      ['Warna hari (setahun dalam warna)', 'Fokus & Tugas → kartu Warna hari: klik tanggal, pilih warna yang paling menggambarkan hari itu, dan tulis catatan singkat bila perlu. Tombol Setahun menampilkan 12 bulan sekaligus beserta jumlah tiap warna. Atur warna untuk mengganti warna, artinya, atau menambah warna baru.'],
      ['Riwayat kebiasaan', 'Tombol "Riwayat" di kartu Kebiasaan: satu kotak per hari untuk setahun penuh, jumlah hari, persentase, streak, dan streak terpanjang. Klik kotak untuk mencentang hari yang terlewat.'],
      ['Statistik', 'Pilih 7 hari, 30 hari, 12 minggu, atau 12 bulan, lalu panah untuk melihat periode sebelumnya: waktu fokus, sesi, tugas selesai, dan rata-rata per hari.']
    ],
    open: { page: 'focus' }
  },
  {
    id: 'proyek', icon: 'project', title: 'Proyek', where: 'Menu Proyek (Ctrl+7)',
    intro: 'Tugas dikelompokkan per tag, lengkap dengan progres, tenggat, dan hitung mundur.',
    items: [
      ['Mulai proyek', 'Cukup beri tag saat menulis tugas, misalnya "kirim laporan besok #kerja". Tag otomatis muncul sebagai proyek.'],
      ['Nama & tenggat', 'Tombol "Atur proyek" atau "Proyek baru" untuk memberi nama, tenggat, warna, dan catatan. Mengganti tag ikut memindahkan tugasnya.'],
      ['Hitung mundur', 'H-n menuju tenggat proyek. Kuning bila tinggal 7 hari atau kurang, merah bila hari H atau sudah lewat.'],
      ['Progres', 'Persentase tugas selesai dari semua tugas bertag itu, plus jumlah tugas yang terlambat.'],
      ['Tambah tugas', 'Ketik di kolom panel kanan. Tag proyek dipasang otomatis, kata seperti "besok 10.00" tetap dikenali.'],
      ['Arsip', 'Proyek yang sudah selesai bisa diarsipkan dari Edit proyek agar daftar tetap rapi.']
    ],
    open: { page: 'projects' }
  },
  {
    id: 'android', icon: 'refresh', title: 'Aplikasi Android & sinkron', where: 'Pengaturan → Sinkron HP (laptop) dan Pengaturan → Sinkron (HP)',
    intro: 'D\'Super App juga ada untuk Android (file .apk di halaman rilis GitHub). HP dan laptop menyamakan datanya langsung lewat Wi-Fi atau hotspot yang sama, terenkripsi, tanpa cloud.',
    items: [
      ['Pasang di HP', 'Unduh DSuperApp-versi.apk dari halaman rilis GitHub di HP, buka, lalu izinkan "Instal aplikasi tak dikenal" untuk browser bila diminta.'],
      ['Hubungkan', 'Di laptop: Pengaturan → Sinkron HP → Tampilkan kode QR. Di HP: Pengaturan → Sinkron → Scan QR laptop. Sinkron pertama mengganti isi awal HP dengan data laptop.'],
      ['Kapan sinkron', 'HP menyinkronkan saat aplikasi dibuka, tiap menit selama terbuka, dan beberapa detik setelah ada perubahan. Tombol "Sinkron sekarang" juga ada.'],
      ['Bila diubah di dua tempat', 'Untuk satu item yang sama, perubahan paling akhir yang dipakai. Item yang dihapus di satu perangkat ikut terhapus di perangkat lain, kecuali diubah lagi sesudahnya.'],
      ['Yang tidak ikut sinkron', 'Tema, lokasi cuaca, PIN, ukuran panel, riwayat clipboard, dan status pengingat tetap per perangkat.'],
      ['Di HP', 'Menu ada di bawah layar; Market, Fokus & Tugas, Proyek, Panduan, dan Pengaturan ada di "Lainnya". Catatan bisa diekspor ke Word atau teks lewat menu bagikan. Pengingat tetap muncul walau aplikasi ditutup.']
    ],
    open: { page: 'settings' }
  },
  {
    id: 'clipboard', icon: 'clip', title: 'Riwayat clipboard', where: 'Menu Clipboard (Ctrl+8)',
    intro: 'Menyimpan 100 teks terakhir yang disalin. Mati secara default.',
    items: [
      ['Aktifkan', 'Nyalakan saklar di atas halaman. Matikan saat menyalin kata sandi.'],
      ['Pakai lagi', 'Klik teks untuk menyalinnya kembali. Sematkan yang sering dipakai, atau jadikan catatan.']
    ],
    open: { page: 'clip' }
  },
  {
    id: 'pengaturan', icon: 'gear', title: 'Pengaturan, keamanan & backup', where: 'Menu Pengaturan (Ctrl+,)',
    intro: 'Semua data tersimpan di laptop dan dienkripsi.',
    items: [
      ['Auto-start & tray', 'Pengaturan → Umum: jalankan saat Windows menyala, dan tutup ke tray.'],
      ['Lokasi cuaca', 'Pengaturan → Umum → Lokasi: cari kecamatan, atau tombol Deteksi.'],
      ['Pengingat & ringkasan pagi', 'Pengaturan → Pengingat & fokus: pengingat default, jam ringkasan pagi, durasi Pomodoro, tombol tes notifikasi.'],
      ['PIN', 'Pengaturan → Keamanan: pasang PIN dan kunci otomatis. Ctrl+L mengunci aplikasi.'],
      ['Kunci pemulihan', 'Pengaturan → Keamanan → Tampilkan kunci. Simpan di tempat aman: dibutuhkan untuk memulihkan backup di laptop lain.'],
      ['Backup', 'Pengaturan → Backup & data: backup otomatis harian, ganti folder (misalnya ke OneDrive), dan pulihkan.'],
      ['Update aplikasi', 'Aplikasi mengecek rilis baru di GitHub secara otomatis. Saat siap, klik "Pasang & mulai ulang" di Pengaturan → Umum atau dari menu tray. Data tetap ada dan backup dibuat otomatis sebelum versi berganti.']
    ],
    open: { page: 'settings' }
  }
];

const SHORTCUTS_ID = [
  ['Ctrl+K', 'Cari & perintah'], ['Ctrl+Shift+Space', 'Catatan cepat (dari mana saja)'], ['Ctrl+1 … Ctrl+8', 'Pindah menu'],
  ['Ctrl+,', 'Pengaturan'], ['F1', 'Panduan'], ['Ctrl+L', 'Kunci aplikasi (jika PIN aktif)'],
  ['Ctrl+B / I / U', 'Tebal / miring / garis bawah (catatan)'], ['Ctrl+Shift+S', 'Coret teks (catatan)'],
  ['Ctrl + / - / 0', 'Zoom catatan'], ['Ctrl+Z', 'Batalkan (teks atau coretan pena)'], ['Esc', 'Tutup jendela/dialog']
];

// Guided tour: each step opens a page and highlights an element (CSS selector).
const TOUR_ID = [
  { page: 'home', sel: '.sidebar', title: 'Menu utama', body: 'Semua modul ada di sini. Pintasan Ctrl+1 sampai Ctrl+8 mengikuti urutan menu.' },
  { page: 'home', sel: '.searchbox', title: 'Cari & perintah', body: 'Ctrl+K untuk mencari catatan, acara, tugas, transaksi, atau menjalankan perintah.' },
  { page: 'home', sel: '[data-tour="quick"]', title: 'Catatan cepat & widget', body: 'Ikon petir membuka catatan cepat (juga Ctrl+Shift+Space dari mana saja). Ikon kotak membuka widget mini.' },
  { page: 'home', sel: '[data-tour="weather"]', title: 'Beranda', body: 'Cuaca, agenda 7 hari, ringkasan hari ini, tugas, keuangan, pasar, dan berita dalam satu layar.' },
  { page: 'cal', sel: '.cal-main', title: 'Kalender', body: 'Gulir untuk pindah bulan. Klik dua kali tanggal untuk membuat acara, seret acara untuk memindahkan jadwal.' },
  { page: 'cal', sel: '.cal-side', title: 'Panel tanggal', body: 'Deskripsi hari, daftar acara, pengingat cepat, dan pengaturan kalender untuk tanggal yang dipilih.' },
  { page: 'notes', sel: '.toolbar', title: 'Editor catatan', body: 'Format teks, warna, stabilo, checklist, mode pena untuk mencoret bebas, dan zoom.' },
  { page: 'notes', sel: '[data-tour="float"]', title: 'Jendela mengambang', body: 'Jadikan catatan sticky note di desktop, dengan pilihan warna dan selalu di atas.' },
  { page: 'fin', sel: '[data-tour="fin-tabs"]', title: 'Keuangan', body: 'Bulanan, Rekap tahunan, Kategori & anggaran, dan Total Wealth. Tahun bisa diganti di kiri.' },
  { page: 'market', sel: '[data-tour="tickers"]', title: 'Market', body: 'Klik kartu untuk grafik dan alert harga. Tab Berita berisi berita finance dan Indonesia.' },
  { page: 'focus', sel: '[data-tour="pomodoro"]', title: 'Fokus', body: 'Pomodoro dengan mode jangan ganggu. Di sebelahnya: tugas, kebiasaan, dan statistik.' },
  { page: 'projects', sel: '[data-tour="projects"]', title: 'Proyek', body: 'Tugas per tag (misalnya #kerja) dengan progres dan hitung mundur tenggat.' },
  { page: 'guide', sel: '[data-tour="nav-guide"]', title: 'Panduan', body: 'Lupa letak fitur? Buka Panduan di sini atau tekan F1. Tur ini bisa diulang dari halaman Panduan.' }
];

// Translate every human-readable string (Indonesian text is the dictionary key); ids, icons, pages and selectors stay.
const KEEP = new Set(['id', 'icon', 'page', 'sel', 'open']);
const tr = (v, k) => (KEEP.has(k) ? v : typeof v === 'string' ? T(v) : Array.isArray(v) ? v.map((x) => tr(x)) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([kk, x]) => [kk, tr(x, kk)])) : v);
export const GUIDE = tr(GUIDE_ID);
export const SHORTCUTS = SHORTCUTS_ID.map(([k, d]) => [k, T(d)]);
export const TOUR = tr(TOUR_ID);
