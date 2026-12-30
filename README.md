# D'Super App

**D'Super App adalah ruang kerja pribadi untuk Windows dan Android.** Kalender dengan pengingat, catatan yang bisa dicoret pakai pena, buku keuangan bergaya spreadsheet, total kekayaan, market dan berita, cuaca, serta fokus dan tugas, semuanya dalam satu aplikasi. Data disimpan di perangkat sendiri dan dienkripsi. HP dan laptop menyamakan datanya langsung lewat Wi-Fi yang sama, tanpa cloud.

Tersedia dalam Bahasa Indonesia dan English (ganti di Pengaturan → Umum → Bahasa / Language). Mata uang Rupiah (`Rp1.250.000`), zona waktu mengikuti perangkat. Mode terang, gelap, atau ikuti sistem.

![Beranda](docs/screenshots/beranda.png)

## Fitur

| | |
|---|---|
| **Beranda** | Sapaan, jam real-time, cuaca dan lokasi (per jam dan 6 hari), agenda 7 hari, ringkasan hari ini, tugas, kebiasaan, keuangan bulan ini, pasar, berita terbaru, catatan terbaru. |
| **Kalender** | Tampilan Hari, Minggu, Bulan, dan Agenda seperti Google Calendar. Tampilan Bulan bisa digulir ke atas dan ke bawah, judul bulan di atas ikut berubah. Garis "sekarang" bergerak mengikuti jam sistem, hari ini berganti otomatis saat tengah malam dan setelah laptop bangun dari sleep. Acara berulang (harian, mingguan, bulanan, tahunan), warna per kalender, drag and drop, deskripsi per tanggal, libur nasional Indonesia, impor dan ekspor `.ics`. |
| **Pengingat** | Notifikasi Windows dari "saat dimulai" sampai "1 minggu sebelum". Pengingat yang lewat saat laptop mati muncul begitu laptop menyala (maksimal 3 hari ke belakang). Di Android, pengingat 14 hari ke depan dijadwalkan sebagai notifikasi sistem, jadi tetap muncul walau aplikasi ditutup. Tombol Tunda 10 menit, Lihat, dan Selesai. |
| **Catatan** | Banyak catatan dengan tag, sematkan, pencarian, dan template. Font, ukuran, judul, tebal, miring, garis bawah, coret, warna teks, stabilo, checklist, perataan, tautan. **Mode pena** untuk mencoret bebas (mendukung tekanan pen tablet), stabilo bebas, penghapus. Zoom 50% sampai 200%. Simpan otomatis. **Gambar**: tempel screenshot (Ctrl+V), seret file, atau tombol gambar; dikecilkan otomatis dan ikut terenkripsi. **Ekspor** ke PDF (dengan gambar dan coretan pena), Word .docx (dengan gambar), teks .txt (tulisan saja), atau Markdown (gambar di folder terpisah). Kolom tag menyarankan tag yang sudah ada saat mengetik. **Jendela mengambang**: catatan bisa dilepas jadi sticky note di desktop, dengan 7 pilihan warna, opsi selalu di atas, dan tetap tersinkron dengan aplikasi. |
| **Proyek** | Tugas dikelompokkan per tag (misalnya `#kerja`) dengan progres, jumlah tugas terlambat, tenggat proyek, dan hitung mundur H-n. Cukup beri tag pada tugas, proyek muncul sendiri. Nama, warna, catatan, dan arsip bisa diatur. |
| **Keuangan** | Tab bulanan Jan sampai Des seperti workbook Excel, ganti tahun, isi langsung di sel. Kategori masuk dan keluar, anggaran default per kategori plus anggaran khusus per bulan. **Nominal tersembunyi** seperti di aplikasi bank: saat dibuka dan setiap kali terkunci, semua angka uang tampil `Rp ••••••` sampai tombol mata ditekan (bisa dimatikan di Pengaturan → Keamanan). |
| **Rekap tahunan** | Grafik arus kas dan saldo kumulatif, perbandingan dengan tahun lalu, tingkat tabungan, tabel per bulan, komposisi per kategori, matriks kategori × bulan. |
| **Total Wealth** | Lembar kekayaan seperti spreadsheet: satu kolom per akun (bank, e-wallet, cash, saham, reksa dana), satu baris per tanggal, kolom Total dan Perubahan dihitung otomatis. Grafik perkembangan dengan sumbu waktu sesuai tanggal pencatatan (rentang 3 bulan sampai semua, total atau per akun). Impor dengan menempel tabel dari Google Sheets/Excel atau file CSV. Utang ditulis negatif. |
| **Ekspor** | Excel satu tahun (rekap, per kategori, 12 sheet bulan, Total Wealth), CSV, dan impor CSV. |
| **Market & Berita** | Watchlist IHSG, LQ45, USD/IDR, emas, saham bank, S&P 500, Bitcoin, dan simbol apa pun dari Yahoo Finance. Grafik candle atau garis dengan volume dan MA 20/50. Alert harga lewat notifikasi. Berita dari RSS media Indonesia, bisa ditambah sendiri, dan disimpan untuk dibaca nanti. |
| **Fokus & Tugas** | Pomodoro dengan mode jangan ganggu, tugas dengan input bahasa alami (`kirim laporan besok 09.00 #kerja !tinggi`), kebiasaan dengan streak dan riwayat setahun penuh (satu kotak per hari, streak terpanjang, persentase), statistik fokus 7 hari, 30 hari, 12 minggu, atau 12 bulan dengan periode sebelumnya. **Istirahat mata 20-20-20** (desktop): tiap 20 menit di depan layar, jendela kecil di atas aplikasi lain mengajak melihat jauh selama 20 detik; hanya waktu di depan laptop yang dihitung. Mati setiap kali aplikasi dibuka; nyalakan sendiri saat dibutuhkan. **Warna hari**: tiap hari diberi satu warna sesuai rasanya (luar biasa, produktif, tenang, lelah, dan lainnya; warna dan artinya bisa diubah atau ditambah) plus catatan singkat, tampil per bulan atau setahun penuh dengan jumlah tiap warna. |
| **Panduan & tur** | Menu Panduan (F1) berisi semua fitur, letaknya, cara memakainya, dan pintasan keyboard, lengkap dengan pencarian. Tur singkat menyorot tiap bagian aplikasi dan muncul otomatis saat pertama kali dibuka. |
| **Input cepat (/)** | Tombol bulat di kanan bawah (Ctrl+/). Ketik `/keuangan`, `/tugas`, `/acara`, `/catatan`, `/wealth`, atau `/kebiasaan`; asisten bertanya langkah demi langkah dengan tombol pilihan, menampilkan ringkasan, lalu menyimpan. Bukan AI, polanya tetap. |
| **Menu klik kanan** | Aksi cepat sesuai tempatnya: catatan (sematkan, duplikat, ekspor, hapus), isi catatan (format, gambar), acara dan tanggal kalender, tugas (tenggat, prioritas, buka proyek), kartu proyek, transaksi, Total Wealth, saham, berita, clipboard, dan potong/salin/tempel di semua kolom teks. |
| **Panel bisa digeser** | Lebar menu kiri, daftar catatan, panel kalender, anggaran, alert market, ringkasan Total Wealth, daftar proyek, dan daftar isi panduan bisa digeser kiri-kanan. Klik dua kali garisnya untuk ukuran awal. Ukuran diingat. |
| **Update otomatis** | Aplikasi mengecek GitHub Releases, mengunduh versi baru di latar belakang, lalu menawarkan "Pasang & mulai ulang" dari Pengaturan atau menu tray. |
| **Dua bahasa** | Indonesia dan English untuk seluruh tampilan, panduan, tur, notifikasi, menu tray, dan ekspor Excel. Data yang kamu tulis sendiri tidak ikut diterjemahkan. |
| **Google Calendar** | Pilih kalender Google mana yang tampil di Kalender. Sinkron dua arah: acara dari Google masuk, acara yang dibuat, diubah, atau dihapus di aplikasi ikut berubah di Google (tiap 3 menit dan beberapa detik setelah ada perubahan). Memakai koneksi Apps Script yang sama dengan Google Sheets. Cara memasang: [Hubungkan Google Sheets dan Google Calendar](#hubungkan-google-sheets-dan-google-calendar). |
| **Impor Google Sheets** | Transaksi yang ditulis ke Google Sheet (misalnya oleh asisten chat dari pesan "Jajan 10rb") masuk ke Keuangan otomatis (saat dibuka dan tiap 5 menit) atau lewat tombol Sinkron Sheets. Tiap pengguna menghubungkan sheet miliknya dengan satu kode koneksi atau QR. Sheet tetap privat, dibaca lewat Apps Script berkunci. Tidak pernah dobel, editan di aplikasi tidak ditimpa. |
| **Android** | Aplikasi yang sama untuk HP (APK di halaman Releases): menu di bawah layar, catatan dengan pena jari atau stylus, semua fitur keuangan, kalender, market, fokus, dan proyek. Pengingat dijadwalkan sebagai notifikasi Android, jadi tetap muncul walau aplikasi ditutup. Ekspor catatan ke Word atau teks lewat menu bagikan. |
| **Sinkron HP dan laptop** | Hubungkan sekali dengan scan kode QR. Setelah itu HP menyamakan data dengan laptop saat dibuka, tiap menit selama terbuka, dan sesaat setelah ada perubahan, selama keduanya di Wi-Fi atau hotspot yang sama. Langsung antar perangkat, terenkripsi AES-256-GCM, tanpa server atau cloud. Gambar catatan ikut. |
| **Jendela sempit** | Bisa di-snap setengah atau seperempat layar (Windows + panah). Di bawah 1100 px menu kiri jadi ikon, di bawah 760 px tampilan berubah seperti di HP. |
| **Lainnya** | Ctrl+K untuk cari dan perintah, catatan cepat dari mana saja (Ctrl+Shift+Space), widget mini selalu di atas, riwayat clipboard (opsional), ringkasan pagi, kunci PIN, backup otomatis harian. |

| Kalender | Kalender (mode gelap) |
|---|---|
| ![Kalender](docs/screenshots/kalender.png) | ![Kalender gelap](docs/screenshots/kalender-gelap.png) |

| Catatan dengan coretan pena | Tampilan mingguan |
|---|---|
| ![Catatan](docs/screenshots/catatan.png) | ![Kalender mingguan](docs/screenshots/kalender-minggu.png) |

| Keuangan bulanan | Rekap tahunan |
|---|---|
| ![Keuangan bulanan](docs/screenshots/keuangan-bulanan.png) | ![Rekap tahunan](docs/screenshots/keuangan-rekap.png) |

| Total Wealth | Total Wealth (mode gelap) |
|---|---|
| ![Total Wealth](docs/screenshots/total-wealth.png) | ![Total Wealth gelap](docs/screenshots/total-wealth-gelap.png) |

| Market | Fokus & Tugas |
|---|---|
| ![Market](docs/screenshots/market.png) | ![Fokus](docs/screenshots/fokus.png) |

| Beranda (mode gelap) | Cari & perintah (Ctrl+K) |
|---|---|
| ![Beranda gelap](docs/screenshots/beranda-gelap.png) | ![Cari](docs/screenshots/cari-gelap.png) |

| Sticky note (selalu di atas) | Sticky note (mode gelap) |
|---|---|
| ![Sticky note](docs/screenshots/sticky.png) | ![Sticky note gelap](docs/screenshots/sticky-gelap.png) |

| Panduan (F1) | Tur singkat |
|---|---|
| ![Panduan](docs/screenshots/panduan.png) | ![Tur](docs/screenshots/tur.png) |

| Proyek | Menu klik kanan |
|---|---|
| ![Proyek](docs/screenshots/proyek.png) | ![Menu klik kanan](docs/screenshots/klik-kanan.png) |

| English: Beranda | English: Keuangan |
|---|---|
| ![English Beranda](docs/screenshots/english-beranda.png) | ![English Keuangan](docs/screenshots/english-keuangan.png) |

| Catatan cepat | Widget mini |
|---|---|
| ![Catatan cepat](docs/screenshots/catatan-cepat.png) | ![Widget](docs/screenshots/widget.png) |

| Android: Beranda | Android: Catatan | Android: Keuangan | Android: Sinkron |
|---|---|---|---|
| ![Android Beranda](docs/screenshots/android-beranda.png) | ![Android Catatan](docs/screenshots/android-catatan.png) | ![Android Keuangan](docs/screenshots/android-keuangan.png) | ![Android Sinkron](docs/screenshots/android-sinkron.png) |

Semua angka, acara, dan catatan di screenshot adalah data contoh.

## Teknologi

Electron 45 · Capacitor 8 (Android) · React 19 · Vite · SQLite (sql.js, WASM) · FullCalendar · TipTap · perfect-freehand · Lightweight Charts · Recharts · ExcelJS · fast-xml-parser · electron-builder (NSIS)

Sumber data online: Open-Meteo (cuaca), Open-Meteo Geocoding dan Nominatim (lokasi), Yahoo Finance (market), RSS media Indonesia (berita), kalender publik Google (libur nasional).

---

## Instalasi

### Windows

1. Unduh `DSuperApp-Setup-<versi>.exe` dari halaman [Releases](https://github.com/fakhruladani/Dani-SuperApp/releases), atau build sendiri (lihat bagian Pengembangan).
2. Jalankan installer. Installer belum ditandatangani, jadi Windows SmartScreen bisa menampilkan "Windows protected your PC". Klik **More info**, lalu **Run anyway**.
3. Aplikasi otomatis berjalan saat Windows menyala dan langsung tersembunyi di tray (ikon "D" di pojok kanan bawah). Bisa dimatikan di Pengaturan.

Agar notifikasi muncul:

- Pengaturan Windows → Sistem → Notifikasi: izinkan **D'Super App**.
- Matikan Focus Assist atau "Jangan Ganggu" bila ingin notifikasi tetap tampil.
- Notifikasi hanya andal dari versi yang diinstal, bukan dari `npm run dev`.

### Android

Unduh `DSuperApp-<versi>.apk` dari [Releases terbaru](https://github.com/fakhruladani/Dani-SuperApp/releases/latest). Cara pasang, izin, dan sinkron ada di bagian [Aplikasi Android (APK)](#aplikasi-android-apk).

### Update aplikasi (Windows)

Mulai v0.6.0 aplikasi memperbarui dirinya sendiri: setiap beberapa jam ia mengecek rilis terbaru di GitHub, mengunduhnya di latar belakang, lalu muncul tombol **Pasang & mulai ulang** di Pengaturan → Umum dan di menu tray. Bisa juga cek manual dari tombol **Cek sekarang**, atau matikan pengecekan otomatis.

Cara manual tetap bisa: jalankan installer versi baru langsung, tanpa uninstall. Data tetap ada karena disimpan di `%APPDATA%\Dani SuperApp`, terpisah dari folder program. Nama folder data, folder instalasi, dan file program tetap memakai nama lama (`Dani SuperApp`) supaya data pengguna lama tidak hilang. Setiap kali versi berganti, aplikasi membuat backup otomatis bernama `...-sebelum-v<versi>.dsabak`.

---

## Aplikasi Android (APK)

Versi Android memakai tampilan dan logika data yang sama dengan versi desktop (dibungkus [Capacitor](https://capacitorjs.com)), dengan tata letak khusus layar HP. Datanya disimpan di HP sendiri dan disamakan dengan laptop lewat Wi-Fi, bukan lewat cloud.

| | |
|---|---|
| Unduh | [`DSuperApp-<versi>.apk`](https://github.com/fakhruladani/Dani-SuperApp/releases/latest) di halaman Releases, atau dari folder [`apk/`](apk/) di repo ini |
| Syarat | Android 7.0 (API 24) atau lebih baru. Ukuran sekitar 6 MB. |
| Tanda tangan | Sertifikat SHA-256 `DC:9B:E8:83:8C:77:E8:01:78:2B:A5:5F:C6:1B:39:FB:B6:15:8F:64:30:DB:C8:DD:7C:A4:FE:CF:F7:1B:AE:24`. Android hanya mau memasang update yang ditandatangani dengan sertifikat yang sama. |
| Penyimpanan | Database SQLite terenkripsi AES-256-GCM di penyimpanan pribadi aplikasi. Kuncinya dibuat di HP dan tidak bisa diekspor. |
| Internet | Hanya untuk cuaca, market, berita, libur nasional, dan cek update. Sinkron dengan laptop tidak lewat internet. |

### Pasang

1. Buka halaman Releases di HP, unduh file `.apk`.
2. Buka file itu. Android meminta izin **Instal aplikasi tak dikenal** untuk browser atau aplikasi file: izinkan, lalu **Instal**. Play Protect bisa memberi peringatan karena aplikasi tidak berasal dari Play Store; pilih tetap instal.
3. Saat pertama dibuka, izinkan notifikasi.
4. Agar pengingat tepat waktu: Pengaturan Android → Aplikasi → D'Super App → Baterai → **Tidak dibatasi**. Beberapa merek (Xiaomi, Oppo, Vivo, Samsung) juga punya pengaturan "mulai otomatis" atau "aplikasi tidur" yang perlu dimatikan untuk aplikasi ini.

### Izin yang diminta

| Izin | Dipakai untuk |
|---|---|
| Notifikasi | Pengingat acara dan tugas, ringkasan pagi |
| Alarm & pengingat | Supaya pengingat muncul tepat di menitnya, juga saat aplikasi ditutup |
| Mulai setelah HP menyala | Menjadwalkan ulang pengingat setelah HP dinyalakan ulang |
| Kamera | Hanya saat scan kode QR laptop untuk sinkron |
| Internet | Cuaca, market, berita, libur nasional, cek update, dan sinkron di jaringan lokal |

### Sinkron dengan laptop

1. HP dan laptop tersambung ke Wi-Fi yang sama, atau laptop memakai hotspot HP.
2. Di laptop: Pengaturan → **Sinkron HP** → **Tampilkan kode QR**. Bila Windows menanyakan izin jaringan, pilih Izinkan.
3. Di HP: Pengaturan → **Sinkron** → **Scan QR laptop**. Bila kamera tidak bisa, pakai **Salin kode** di laptop lalu **Tempel kode** di HP.
4. Sinkron pertama mengganti isi awal HP dengan data laptop. Setelah itu HP menyamakan data saat aplikasi dibuka, tiap menit selama terbuka, beberapa detik setelah ada perubahan, dan saat **Sinkron sekarang** ditekan.

Untuk item yang diubah di HP dan laptop sebelum sempat sinkron, perubahan paling akhir yang dipakai. Tema, lokasi cuaca, PIN, dan status pengingat tetap per perangkat. Memutus HP di laptop (Pengaturan → Sinkron HP → Putuskan) langsung mencabut aksesnya.

### Tampilan di HP

- Menu di bawah: Beranda, Kalender, Catatan, Keuangan. **Lainnya** berisi Market & Berita, Fokus & Tugas, Proyek, Panduan, dan Pengaturan.
- Tombol kembali Android menutup jendela yang terbuka dulu, lalu kembali ke Beranda.
- Kalender menampilkan satu bulan; geser kiri atau kanan untuk ganti bulan.
- Catatan: daftar dulu, ketuk untuk membuka editor. Mode pena bisa dipakai dengan jari atau stylus; coretan dari laptop tetap di posisinya.
- Panel yang di laptop berdampingan (anggaran, alert harga, ringkasan Total Wealth) di HP tersusun ke bawah.
- Ekspor catatan (Word, teks), keuangan (Excel, CSV), dan kalender (.ics) lewat menu bagikan Android: simpan ke File atau Drive, atau kirim lewat aplikasi lain.

### Update

Pengaturan → Umum → **Cek sekarang**. Bila ada versi baru, tombol **Unduh APK** membuka file di halaman Releases; pasang di atas versi lama. Data tetap ada.

### Beda dengan versi desktop

| Hanya di desktop | Keterangan |
|---|---|
| Ekspor catatan ke PDF dan Markdown | Di HP tersedia Word dan teks |
| Sticky note, widget mini, catatan cepat global, ikon tray, riwayat clipboard | Fitur jendela Windows |
| Backup otomatis harian | Cadangan data HP adalah laptop yang tersinkron |
| Alert harga di latar belakang | Di HP alert harga hanya dicek selama aplikasi terbuka |
| Ringkasan pagi lengkap | Di HP berisi jumlah agenda dan tugas, tanpa cuaca dan anggaran |

## Hubungkan Google Sheets dan Google Calendar

Opsional. Satu skrip Apps Script kecil yang kamu pasang di Google Sheet milikmu sendiri menghubungkan dua hal sekaligus:

- **Google Sheets → Keuangan.** Tiap baris di sheet (misalnya ditulis asisten chat dari pesan "Jajan 10rb") masuk sebagai transaksi.
- **Google Calendar ⇄ Kalender.** Kalender Google yang kamu pilih tampil di aplikasi, dan perubahan di aplikasi ikut ke Google.

```
Google Sheet + Google Calendar milikmu
        |  Apps Script (web app, hanya menjawab dengan kunci rahasia)
        v
D'Super App di laptop  <-- sinkron HP (Wi-Fi) -->  D'Super App di HP
```

Tidak ada server D'Super App, tidak ada akun tambahan, dan tidak ada data yang dikirim ke pihak lain. Aplikasi menghubungi web app milikmu sendiri di Google.

### Langkah menghubungkan (sekali, sekitar 5 menit)

**1. Siapkan sheet.** Buat Google Sheet baru (atau pakai yang sudah ada). Baris 1 berisi judul kolom:

| Waktu | Keterangan | Nominal | Jenis | Kategori |
|---|---|---|---|---|

Kolom **ID** tidak perlu dibuat, nanti ditambahkan otomatis. Kalau kamu hanya ingin Google Calendar, cukup isi baris judul ini; sheet boleh tanpa transaksi.

**2. Tempel skrip.** Di sheet: **Extensions → Apps Script**. Hapus isi `Code.gs`, tempel seluruh isi [`build-res/gsheet-apps-script.gs`](build-res/gsheet-apps-script.gs) (atau di aplikasi: **Pengaturan → Google → Salin kode Apps Script**), lalu **Save**.

**3. Deploy sebagai web app.** Masih di Apps Script: **Deploy → New deployment →** ikon roda **→ Web app**.

- *Execute as*: **Me**
- *Who has access*: **Anyone** (bukan "Anyone with Google account")

Klik **Deploy**, lalu izinkan akses. Google akan menampilkan *"Google hasn't verified this app"* karena skrip itu buatanmu sendiri: pilih **Advanced → Go to … (unsafe) → Allow**. Izin yang diminta: membaca sheet ini dan membaca/menulis Google Calendar-mu. Salin **Web app URL** (berakhiran `/exec`).

**4. Buat kode koneksi.** Kembali ke tab sheet dan muat ulang halamannya. Muncul menu **D'Super App** di sebelah menu Help/Bantuan. Klik **D'Super App → Hubungkan ke aplikasi**, tempel Web app URL, lalu **Buat kode koneksi**. Muncul satu kode `dsa-gs:…` dan QR-nya. Kode ini berisi kunci rahasia, jadi jangan dibagikan.

**5. Hubungkan aplikasi.** Di D'Super App: **Pengaturan → Google**.

- Tempel kode di **Kode koneksi**. Di HP bisa **Scan QR** dari dialog di langkah 4.
- Atur **Impor mulai tanggal**. Baris sebelum tanggal ini tidak diimpor; pakai ini untuk melewati data uji coba.
- Klik **Tes**, periksa pratinjaunya, lalu **Simpan**.

**6. Pilih kalender.** Di halaman yang sama, bagian **Google Calendar**: **Pilih kalender** → nyalakan kalender yang ingin tampil → **Simpan pilihan**. Tiap kalender Google menjadi satu kalender di aplikasi (bertanda **G** di panel Kalender). Kalender hari libur tidak perlu dinyalakan; aplikasi sudah punya libur nasional.

Selesai. Laptop dan HP yang sudah disinkronkan ikut mendapat koneksi ini lewat sinkron HP; tidak perlu menempel kode lagi di HP.

**Kapan data berpindah:**

| | Otomatis | Manual |
|---|---|---|
| Sheets → Keuangan | saat aplikasi dibuka dan tiap 5 menit | tombol **Sinkron Sheets** di halaman Keuangan |
| Calendar ⇄ Kalender | saat dibuka, tiap 3 menit, dan beberapa detik setelah kamu mengubah acara | tombol **Sinkron Google** di panel kanan bawah Kalender |

Keduanya juga ada di Ctrl+K (*Sinkron Google Sheets*, *Sinkron Google Calendar*).

### Impor dari Google Sheets

**Format baris** (urutan kolom bebas, nama kolom dikenali dalam Indonesia atau Inggris):

| Waktu | Keterangan | Nominal | Jenis | Kategori | ID |
|---|---|---|---|---|---|
| 2026-11-25 20:45:12 | Jajan | 10000 | keluar | Makanan | (diisi Apps Script) |

- Wajib: Waktu, Keterangan, Nominal. Waktu boleh `2026-11-25`, `2026-11-25 20:45`, atau `25/11/2026`. Nominal boleh `10000`, `10rb`, `10k`, `1,5jt`, atau `Rp10.000`.
- Jenis `masuk` atau `keluar`; kosong dianggap pengeluaran.
- Kategori dicocokkan dengan nama kategori di aplikasi (nama yang mirip juga, misalnya "Makanan" ke "Makan"). Bila kosong atau tidak cocok, kategori ditebak dari keterangan.
- Kolom ID diisi otomatis oleh Apps Script. Jangan diubah atau dihapus.
- Aplikasi hanya membaca tab pertama. Tab tambahan (misalnya arsip tahun lalu) boleh ditaruh di sebelah kanannya.

**Aturan impor:**

- Baris yang sama tidak pernah masuk dua kali.
- Transaksi yang kamu ubah di aplikasi tidak ditimpa sheet, dan yang kamu hapus tidak muncul lagi.
- Koreksi di sheet ikut masuk selama transaksinya belum kamu ubah di aplikasi.
- Riwayat yang sudah ada di aplikasi tidak digandakan: baris bertanggal sampai hari kamu menekan **Simpan** pertama kali, yang sama persis dengan transaksi di aplikasi (tanggal, keterangan, nominal, jenis), dihubungkan ke transaksi itu, bukan ditambah. Baris setelah hari itu selalu dianggap transaksi baru.
- Aplikasi tidak pernah mengubah isi sheet. Transaksi hasil impor diberi tanda **Sheets** di tabel Keuangan.

### Sinkron Google Calendar

- Acara baru, diubah, atau dihapus di salah satu sisi ikut berubah di sisi lain. Bila acara yang sama diubah di dua tempat, perubahan di aplikasi yang dipakai.
- Acara berulang yang dibuat di Google tampil per kejadian dan hanya bisa diubah di Google (Apps Script tidak bisa membaca aturan pengulangannya). Acara berulang yang dibuat di aplikasi dibuat sebagai seri di Google.
- Kalender milik orang lain atau langganan hanya bisa dibaca.
- Rentang yang disinkronkan: 120 hari ke belakang sampai 400 hari ke depan. Acara yang lebih lama tetap ada di aplikasi.
- Pengingat aplikasi untuk acara dari Google mati secara bawaan, karena Google sudah mengingatkan. Bisa dinyalakan per acara.
- Memindahkan acara ke kalender aplikasi biasa menghapusnya dari Google. Mematikan kalender di Pengaturan hanya menghapus salinannya di aplikasi; di Google tetap ada.
- HP yang terhubung ke laptop tidak menghubungi Google sendiri: laptop yang menyinkronkan, HP menerima acaranya lewat sinkron HP. HP tanpa laptop menyinkronkan sendiri.

### Memperbarui skrip

Kalau versi aplikasi baru membawa skrip baru (misalnya dari 1.1 ke 1.2 untuk Google Calendar): tempel ulang isi `Code.gs`, **Save**, lalu **Deploy → Manage deployments →** pilih deployment yang dipakai aplikasi **→** ikon pensil **→ Version: New version → Deploy**. Bila diminta, izinkan akses baru. URL dan kunci tidak berubah, jadi aplikasi tidak perlu dihubungkan ulang.

Jangan memakai **New deployment** untuk pembaruan: itu membuat URL baru yang belum dikenal aplikasi.

### Masalah umum

| Pesan di aplikasi | Penyebab dan cara memperbaiki |
|---|---|
| Google tidak mengirim data | *Who has access* bukan **Anyone**, atau URL bukan yang berakhiran `/exec`. Ubah lewat **Manage deployments**. |
| Kunci salah | Kunci di aplikasi tidak sama dengan kunci di skrip (misalnya setelah **Buat kunci baru**). Buat kode koneksi lagi dari menu sheet dan tempel ulang. |
| Kolom wajib tidak ditemukan | Baris 1 tab pertama belum berisi Waktu, Keterangan, dan Nominal. |
| Skrip di sheet masih versi lama | Fitur kalender butuh skrip versi 1.2. Lihat **Memperbarui skrip**. |
| Google belum mengizinkan akses Kalender | Buat versi deploy baru, atau jalankan fungsi apa saja di editor Apps Script, lalu izinkan akses. |
| Tidak bisa menghubungi Google | Laptop sedang offline. Sinkron dicoba lagi otomatis. |
| Menu **D'Super App** tidak muncul di sheet | Muat ulang halaman sheet setelah skrip disimpan. |

### Keamanan

- Sheet tetap privat. *Who has access: Anyone* hanya berarti URL web app boleh dipanggil; tanpa kunci yang benar, skrip menjawab `{"error":"forbidden"}` dan tidak membaca apa pun.
- Kunci tersimpan di Script Properties milikmu dan di database aplikasi yang terenkripsi. Kunci tidak ada di kode sumber atau repo ini.
- Kode koneksi berisi URL dan kunci, yang memberi akses baca sheet dan baca-tulis Google Calendar-mu. Simpan seperti kata sandi. Bocor? Menu **D'Super App → Buat kunci baru** langsung mematikan kunci lama.
- Isi chat dengan asisten AI disimpan oleh penyedia asisten itu. Jangan kirim nomor rekening atau kartu lewat chat.

## Pengembangan

### Prasyarat

| Perangkat | Versi | Cek |
|---|---|---|
| [Node.js](https://nodejs.org) | 22 LTS (minimal 20) | `node -v` |
| npm | ikut Node.js | `npm -v` |
| [Git](https://git-scm.com) | apa saja | `git --version` |
| JDK + Android SDK (hanya untuk build APK) | JDK 21, SDK platform 36 | `java -version` |

### Ambil kode dan jalankan

```bash
git clone https://github.com/fakhruladani/Dani-SuperApp.git
cd Dani-SuperApp
npm install
npm run dev
```

### Perintah

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Vite dan Electron dengan hot reload |
| `npm start` | Build UI lalu jalankan Electron |
| `npm test` | Unit test backend (pengulangan acara, database, enkripsi, rekap, import/export, Total Wealth, ekspor Markdown dan teks) |
| `npm run dist` | Build installer Windows ke folder `release/` (tanpa publish) |
| `npm run build:android` | Build UI versi Android ke `dist-android/` lalu salin ke proyek `android/` (Capacitor) |
| `npm run apk` | Build APK release (butuh Android SDK, JDK 21, dan variabel `DSA_KEYSTORE`, `DSA_KEYSTORE_PASSWORD`, `DSA_KEY_ALIAS`, `DSA_KEY_PASSWORD` untuk tanda tangan) |

### Merilis versi baru

1. Naikkan `version` di `package.json`, commit.
2. Buat dan push tag yang sama, misalnya `git tag v1.0.1 && git push origin main --tags`.
3. Workflow `.github/workflows/release.yml` membangun installer di Windows lalu menerbitkannya ke GitHub Releases beserta `latest.yml`. Aplikasi yang terpasang akan menemukannya sendiri.
4. Job kedua membangun APK Android yang ditandatangani dan menempelkannya ke rilis yang sama. Butuh empat secret repository: `ANDROID_KEYSTORE_B64` (file keystore dalam base64), `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`. Tanpa secret itu, job menempelkan `apk/DSuperApp-<versi>.apk` dari repo (bila ada) ke rilis. Keystore tidak boleh diganti: Android hanya mau memasang update yang ditandatangani dengan kunci yang sama.

## Struktur proyek

```
electron/   main.js (jendela, tray, IPC), common.js (handler yang sama untuk desktop dan Android), db.js (SQLite terenkripsi),
            scheduler.js (pengingat, ringkasan, alert, backup), services.js (cuaca, lokasi, market, RSS, libur),
            io.js (Excel, CSV, ICS), syncServer.js (server sinkron HP), gsheet.js (impor Google Sheets), gcal.js (sinkron Google Calendar), updater.js (update otomatis), preload.cjs
shared/     dbcore.js (logika database dan metadata sinkron), sync.js (protokol sinkron, enkripsi, pairing QR), gsheet.js (baca sheet, aturan impor), gcal.js (aturan sinkron kalender),
            habits.js (streak, riwayat setahun, periode statistik),
            recur.js (tanggal, pengulangan, parser tugas), wealth.js (perhitungan Total Wealth), weather.js,
            md.js (catatan ke Markdown dan teks), i18n.js + lang-en.js (terjemahan: teks Indonesia jadi kunci, kamus English)
src/        UI React: App.jsx, pages/*, components/*, lib/*
src/android backend versi Android di dalam WebView: database, notifikasi terjadwal, HTTP native, file, klien sinkron
android/    proyek Android (Capacitor); ikon dibuat dari assets/icon.png oleh build-res/android-res.py
apk/        APK yang sudah ditandatangani untuk tiap versi
test/       unit test (node:test)
docs/       screenshots
assets/     ikon aplikasi dan tray
.github/    workflow rilis (build installer Windows dan APK Android, terbitkan ke GitHub Releases)
```

## Keamanan & privasi data

- Data disimpan di `%APPDATA%\Dani SuperApp\data.db.enc`, berupa database SQLite yang dienkripsi AES-256-GCM.
- Kunci enkripsi dibungkus Windows DPAPI (terikat akun Windows), sehingga pengingat tetap jalan tanpa harus memasukkan PIN.
- PIN hanya mengunci tampilan: saat aplikasi dibuka, saat Windows dikunci, dan setelah tidak aktif.
- **Kunci pemulihan** (Pengaturan → Keamanan) dibutuhkan untuk memulihkan backup di laptop atau akun Windows lain. Simpan di tempat aman.
- Backup otomatis harian ke `Documents\Dani SuperApp\Backup` (bisa diarahkan ke folder cloud). Menyimpan 14 file terakhir.
- Renderer berjalan dengan `contextIsolation`, `sandbox`, tanpa `nodeIntegration`, dan dengan CSP ketat. Akses database lewat IPC yang memvalidasi nama tabel dan kolom.
- Riwayat clipboard mati secara default. Matikan saat menyalin kata sandi.
- Di Android, database disimpan di penyimpanan pribadi aplikasi dan dienkripsi AES-256-GCM dengan kunci yang dibuat di HP dan ditandai tidak bisa diekspor (WebCrypto). PIN memakai PBKDF2.
- Sinkron hanya lewat jaringan lokal, port 47613, dan server di laptop hanya berjalan bila sinkron dinyalakan atau kode QR sedang dibuka. Kode QR berisi kunci acak 256-bit yang berlaku 10 menit. Semua pesan dienkripsi dan diautentikasi AES-256-GCM dengan kunci itu, berstempel waktu dan nonce sehingga tidak bisa diputar ulang. Perangkat yang belum dipasangkan tidak mendapat jawaban apa pun. Memutus HP di laptop langsung mencabut aksesnya.
- Kunci Apps Script (di dalam kode koneksi Google) memberi akses baca sheet dan baca-tulis Google Calendar milikmu lewat web app itu. Simpan seperti kata sandi. Bocor? Menu **D'Super App → Buat kunci baru** di sheet langsung mematikan kunci lama.

## Batasan

| Hal | Keterangan |
|---|---|
| Data market | Endpoint publik Yahoo Finance tidak resmi dan tertunda sekitar 10 sampai 15 menit. Bisa berubah sewaktu-waktu. Semua akses ada di `electron/services.js`. |
| Lokasi | Sebelum lokasi dipilih, cuaca memakai perkiraan dari alamat IP yang bisa meleset ke kota lain. Tombol Deteksi mencoba lokasi perangkat. Mencari kecamatan secara manual paling akurat. |
| Libur nasional | Dari kalender publik Google. Tanggal cuti bersama bisa tentatif. |
| Ukuran | Installer sekitar 130 MB dan aplikasi memakai RAM ratusan MB saat jendela terbuka (Electron). |
| Tanda tangan | Installer belum ditandatangani, jadi muncul peringatan SmartScreen saat instal manual. Update otomatis tidak memeriksa tanda tangan. |
| Sinkron | HP dan laptop harus di jaringan yang sama (Wi-Fi rumah atau hotspot HP). Wi-Fi kantor, kampus, dan publik sering memblokir koneksi antar perangkat. Untuk item yang diubah di dua perangkat sebelum sinkron, perubahan terakhir yang dipakai (per item, bukan per kolom). |
| Android | APK dipasang manual (bukan Play Store). Ekspor PDF dan Markdown, sticky note, widget, tray, dan riwayat clipboard hanya di desktop. Ringkasan pagi di HP berisi jumlah agenda dan tugas, tanpa cuaca. Belum diuji di semua merek HP; beberapa merek menahan notifikasi bila optimasi baterai aktif. |
| Gambar di catatan | Disimpan di database terenkripsi (dikompres WebP, lebar maks. 1600 px). Ratusan gambar besar membuat database dan backup ikut membesar. |

## Troubleshooting

| Masalah | Solusi |
|---|---|
| Notifikasi tidak muncul | Cek izin notifikasi Windows dan Focus Assist. Coba tombol **Kirim tes** di Pengaturan → Pengingat & fokus. |
| Cuaca menunjukkan kota lain | Pengaturan → Umum → Lokasi, cari kecamatanmu secara manual. |
| Backup tidak bisa dipulihkan di laptop lain | Masukkan kunci pemulihan dari laptop asal. |
| HP tidak menemukan laptop | Pastikan satu Wi-Fi, sinkron di laptop menyala, dan Windows Firewall mengizinkan D'Super App di jaringan Private. Ubah profil Wi-Fi ke Private bila masih Public. Coba hotspot HP. |
| Notifikasi di HP terlambat | Matikan optimasi baterai untuk D'Super App dan izinkan notifikasi. |
| Market atau berita tidak muncul | Periksa koneksi internet. Aplikasi menampilkan data terakhir saat offline. |

## Lisensi

Dirilis di bawah [Lisensi MIT](LICENSE). Kode boleh dipakai, diubah, dan dibagikan ulang, asalkan pemberitahuan hak cipta tetap dicantumkan.
