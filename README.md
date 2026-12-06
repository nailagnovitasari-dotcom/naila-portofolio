# Naila. — Creative Developer Portfolio

## 1. Nama dan Deskripsi Project

**Naila.** adalah personal portfolio website milik Ghita Naila Novitasari. Website ini dibuat sebagai bagian dari tugas mata kuliah Pemrograman Web 1 sekaligus media personal branding untuk mendukung pengembangan karier di bidang Web Development.

Website diimplementasikan sebagai **single page portfolio** dengan konsep **Creative Developer Portfolio** bergaya editorial modern. Tampilannya mengutamakan tipografi yang tegas, komposisi yang ekspresif, ruang kosong yang disengaja, serta dokumentasi proyek yang jujur.

Tagline utama: **"Building ideas into digital experiences."**  
Professional title: **"Aspiring Web Developer"**

> **Catatan status:** Section Home, About, Skills, Projects, Contact, dan Footer sudah tersedia. Interaksi utama (navigasi, tema terang/gelap, typing animation, scroll reveal, dan detail proyek) sudah berjalan. Beberapa aset dan tautan masih placeholder: foto profil, CV PDF, dan tautan kontak aktif. Hal-hal tersebut belum ditandai selesai.

---

## 2. Tujuan Project

Tujuan website ini adalah:

1. Memperkenalkan profil pribadi dan latar belakang pendidikan pemilik website.
2. Menampilkan keterampilan di bidang pengembangan website dan aplikasi.
3. Mendokumentasikan proyek yang pernah dikerjakan selama perkuliahan, magang, dan pengembangan personal.
4. Membangun citra sebagai calon Web Developer yang ramah, kreatif, profesional, dan terus belajar.
5. Memudahkan recruiter, dosen, atau calon kolaborator melihat hasil pekerjaan dan menghubungi pemilik website.
6. Memenuhi persyaratan tugas mata kuliah Pemrograman Web 1.
7. Menjadi portofolio jangka panjang yang dapat diperbarui seiring pengalaman baru.

---

## 3. Fitur dan Status Implementasi

| ID | Fitur | Deskripsi | Status |
|---|---|---|---|
| FR-01 | Navigation | Navigasi ke section Home, About, Skills, Projects, dan Contact, termasuk active state dan penutupan menu mobile. | Selesai |
| FR-02 | Responsive Layout | Tampilan menyesuaikan desktop, tablet, dan smartphone melalui CSS breakpoint. | Berjalan — implementasi tersedia, pengujian perangkat formal belum dicatat |
| FR-03 | Profile Display | Menampilkan identitas, pendidikan, dan latar belakang pemilik website. | Sebagian — teks tersedia, foto profil masih placeholder |
| FR-04 | Skills Display | Menampilkan teknologi dan tools dalam empat kategori dengan label status. | Selesai |
| FR-05 | Project Showcase | Menampilkan enam proyek dengan status yang jujur. | Selesai |
| FR-06 | Project Detail | Detail proyek ditampilkan melalui modal dari satu sumber data proyek. | Selesai |
| FR-07 | Dark/Light Mode | Pengguna dapat mengganti tema; pilihan disimpan dan mengikuti preferensi sistem. | Selesai |
| FR-08 | Download CV | Pengguna dapat mengunduh CV dalam format PDF. | Belum diimplementasikan — `cv.pdf` dan tombolnya belum tersedia |
| FR-09 | Contact Links | Tautan langsung ke email, WhatsApp, LinkedIn, GitHub, dan Instagram. | Belum diimplementasikan — kontak masih placeholder |
| FR-10 | Scroll Animation | Elemen tertentu muncul saat halaman digulir, dengan dukungan reduced motion. | Selesai |
| FR-11 | Typing Animation | Animasi teks pada bagian hero dengan tiga frasa yang disetujui. | Selesai |
| FR-12 | Interactive Cards | Kartu proyek memiliki efek hover, focus, dan akses ke detail. | Selesai |
| FR-13 | Back to Top | Tautan kembali ke bagian atas halaman. | Sebagian — tautan footer dan smooth scroll berfungsi; perilaku floating/fade sesuai Design System belum diterapkan |

Section yang tersedia:

- Home / Hero
- About Me
- Skills
- Projects / Selected Works
- Contact
- Footer

### Daftar proyek dan status implementasi

| Proyek | Status di website | Aset dan tautan |
|---|---|---|
| Portal PKL & Magang Diskominfo Provinsi Banten | Completed / Internship Project | Proyek unggulan; tautan GitHub dan empat screenshot asli tersedia; galeri detail responsif |
| Campify | Academic Project | Enam screenshot asli tersedia; tidak ada Live Demo atau tautan GitHub karena aplikasi lokal dan source repository tidak tersedia |
| MoneyNote | Completed / Academic Project | Lima screenshot asli, galeri detail responsif, dan tombol GitHub tersedia |
| Personal Task Manager | Planned / In Development | Belum dibuat; tidak ada demo atau repository yang diklaim |
| Expense Tracker Website | Planned / In Development | Belum dibuat; tidak ada demo atau repository yang diklaim |
| BANTENLY — Explore Banten | Completed — Academic Project | Tautan prototipe Figma dan tiga screenshot asli tersedia; galeri detail responsif |

**MoneyNote** terintegrasi di `js/projects.js` dengan teknologi Flutter, Dart, SQLite, sqflite, intl, dan fl_chart. Screenshot asli berada di `assets/images/moneynote/` dan ditampilkan dalam galeri responsif pada modal detail. Tombol GitHub membuka `https://github.com/nailagnovitasari-dotcom/MoneyNote` di tab baru.

**Campify** terintegrasi di `js/projects.js` sebagai `Academic Project` dengan teknologi JavaServer Pages (JSP), Java, MySQL, JDBC, Apache Tomcat, HTML, CSS, dan JavaScript. Enam screenshot asli berada di `assets/images/campify/` dan ditampilkan dalam galeri lebar responsif. Tidak ada tombol Live Demo atau GitHub karena aplikasi lokal sudah tidak dapat diakses dan repository sumber tidak tersedia.

**BANTENLY** terintegrasi di `js/projects.js` sebagai `Completed — Academic Project` dengan tools Figma dan AI-assisted design workflow. Tiga screenshot asli berada di `assets/images/bantenly/` dan ditampilkan dalam galeri showcase responsif pada modal detail. Tautan prototipe Figma tetap dipertahankan, dan BANTENLY tetap diposisikan sebagai prototipe desain, bukan website fungsional dengan backend atau database.

**Diskominfo** terintegrasi di `js/projects.js` sebagai proyek unggulan `Completed / Internship Project` dengan tautan GitHub yang tetap dipertahankan. Empat screenshot asli berada di `assets/images/diskominfo/` dan ditampilkan dalam galeri lebar responsif. Fitur yang tercantum mengikuti repository saat ini; proyek dikerjakan secara kolaboratif, diserahterimakan, lalu dilanjutkan dan dimodifikasi oleh intern lain. Repository tetap dapat berubah setelah proses serah terima, dan tidak ada kredensial yang ditampilkan. Proyek `Planned` tidak ditampilkan seolah-olah sudah selesai.

---

## 4. Teknologi yang Digunakan

| Teknologi | Peran | Status penggunaan |
|---|---|---|
| HTML5 | Menyusun struktur dan konten halaman. | Digunakan di `index.html` |
| CSS3 | Mengatur desain, layout, warna, tipografi, dan responsivitas. | Digunakan di `css/style.css` dan `css/responsive.css` |
| JavaScript | Mengimplementasikan interaksi dan fitur dinamis. | Digunakan di `js/main.js`, `js/theme.js`, dan `js/projects.js` |
| Bootstrap 5 | Membantu layout responsif dan komponen antarmuka. | Digunakan melalui CDN jsDelivr versi 5.3.3 |
| GitHub Pages | Publikasi website secara publik. | Belum aktif; alamat publik belum tersedia |

Tools pendukung:

- Visual Studio Code sebagai code editor.
- OpenCode sebagai AI coding assistant.
- Git untuk version control.
- GitHub untuk repository dan dokumentasi proyek.
- Browser modern dengan developer tools untuk pengujian.

Backend, database, login, registrasi, dan dashboard admin **tidak termasuk ruang lingkup** website ini.

---

## 5. Struktur Folder

Struktur saat ini:

```text
naila_portfolio/
├── assets/
│   ├── documents/            # belum berisi cv.pdf
│   ├── icons/
│   │   └── favicon.svg
│   └── images/
│       ├── bantenly/         # tiga screenshot PNG
│       ├── campify/          # enam screenshot PNG
│       ├── diskominfo/       # empat screenshot PNG
│       └── moneynote/        # lima screenshot JPEG
├── css/
│   ├── responsive.css
│   └── style.css
├── docs/
│   ├── DESIGN-SYSTEM.md
│   ├── PRD.md
│   └── PROJECT-PLAN.md
├── js/
│   ├── main.js
│   ├── projects.js
│   └── theme.js
├── .gitignore
├── check-encoding.js
├── index.html
└── README.md
```

Penjelasan singkat:

- `docs/PRD.md` — kebutuhan produk dan kriteria keberhasilan; tidak diubah.
- `docs/DESIGN-SYSTEM.md` — keputusan visual, komponen, state, dan aksesibilitas; tidak diubah.
- `docs/PROJECT-PLAN.md` — roadmap dan checklist progres pengerjaan.
- `assets/images/` — aset gambar, termasuk empat screenshot Diskominfo, lima screenshot MoneyNote, enam screenshot Campify, dan tiga screenshot BANTENLY.
- `assets/icons/` — ikon yang digunakan, saat ini favicon.
- `assets/documents/` — lokasi CV PDF yang direncanakan; belum tersedia.
- `css/style.css` — styling utama dan token visual.
- `css/responsive.css` — aturan responsif.
- `js/main.js` — interaksi umum halaman.
- `js/theme.js` — pengelolaan dark/light mode.
- `js/projects.js` — data proyek, render kartu, dan modal detail.
- `check-encoding.js` — utilitas pemeriksaan encoding dan beberapa penanda placeholder.

---

## 6. Cara Menjalankan Website Secara Lokal

Website tidak memerlukan proses build. Bootstrap dan font dimuat melalui CDN, sehingga koneksi internet diperlukan saat membuka halaman.

### Opsi 1 — Membuka langsung di browser

1. Buka `index.html` menggunakan browser modern.
2. Cara ini cukup untuk pemeriksaan awal, tetapi penggunaan local server lebih disarankan untuk hasil yang konsisten.

### Opsi 2 — Menggunakan XAMPP

1. Pastikan folder project berada di `C:\xampp\htdocs\naila_portfolio`.
2. Jalankan Apache dari XAMPP Control Panel.
3. Buka `http://localhost/naila_portfolio/` di browser.

### Opsi 3 — Menggunakan PHP built-in server

Jalankan perintah berikut dari folder project:

```bash
php -S localhost:8000
```

Kemudian buka `http://localhost:8000` di browser. Untuk menghentikan server, tekan `Ctrl + C`.

---

## 7. Cara Mengembangkan Project

1. **Baca dokumen acuan.** Mulai dari `docs/PRD.md`, lalu `docs/DESIGN-SYSTEM.md`, dan terakhir `docs/PROJECT-PLAN.md`.
2. **Ikuti milestone.** Gunakan urutan 11 milestone di `docs/PROJECT-PLAN.md`.
3. **Perbarui checklist.** Tandai progres hanya setelah kriteria selesai milestone terpenuhi.
4. **Kerjakan file sesuai fungsinya.**
   - Struktur dan konten: `index.html`
   - Desain utama: `css/style.css`
   - Aturan responsif: `css/responsive.css`
   - Interaksi umum: `js/main.js`
   - Tema: `js/theme.js`
   - Data dan detail proyek: `js/projects.js`
5. **Jangan menimpa pekerjaan tanpa pemeriksaan.** Baca isi file terlebih dahulu sebelum mengubahnya.
6. **Jaga kejujuran konten.** Gunakan status `Planned` atau `In Progress` untuk proyek yang belum selesai.
7. **Pastikan setiap elemen interaktif berfungsi.** Jangan memasang tombol, tautan, atau `#` hanya sebagai dekorasi.
8. **Uji secara berkala.** Cek tampilan desktop, tablet, mobile, keyboard navigation, dan console browser.
9. **Sinkronkan dokumentasi.** Perbarui `README.md` dan `docs/PROJECT-PLAN.md` setelah implementasi berubah.
10. **Simpan perubahan dengan commit yang jelas.** Pisahkan perubahan sesuai milestone atau fungsi tertentu.

---

## 8. Status Pengerjaan

| Area | Status saat ini | Keterangan |
|---|---|---|
| Dokumentasi PRD | Selesai | Tersedia di `docs/PRD.md`; tidak diubah pada sinkronisasi ini. |
| Design System | Selesai | Tersedia di `docs/DESIGN-SYSTEM.md`; tidak diubah pada sinkronisasi ini. |
| Project Plan | Diperbarui | Disinkronkan dengan implementasi aktual. |
| Struktur folder dan file dasar | Selesai | Folder dan file utama tersedia. |
| HTML | Selesai | Seluruh section utama tersedia di `index.html`. |
| CSS dan Bootstrap | Berjalan | Token visual, komponen, tema, dan aturan responsif tersedia; Bootstrap 5 memakai CDN. Masih ada token warna `#A8492C` di luar palet yang perlu ditinjau. |
| JavaScript dan interaksi | Berjalan | Interaksi inti berfungsi; back-to-top dinamis dan verifikasi console browser belum. |
| Konten dan aset | Berjalan | Diskominfo, MoneyNote, Campify, dan BANTENLY sudah lengkap; foto profil, CV, dan kontak belum. |
| Testing dan debugging | Berjalan | Pemeriksaan sintaks JS dan path aset lokal lulus; pengujian browser, perangkat, dan keyboard belum. |
| Optimasi dan accessibility | Belum dimulai | Audit kompresi, kontras, dan aksesibilitas menyeluruh belum dilakukan. |
| Git repository | Belum disiapkan | Workspace ini belum terdeteksi sebagai repository Git. |
| GitHub Pages | Belum aktif | Alamat publik belum tersedia. |
| README ini | Diperbarui | Disinkronkan dengan kondisi implementasi saat ini. |

Ringkasan milestone mengikuti `docs/PROJECT-PLAN.md`:

- **Selesai:** M2 (HTML), M3 (komponen dan layout).
- **Berjalan:** M1 (persiapan), M4 (styling CSS dan Bootstrap), M5 (responsive), M6 (interaksi), M7 (konten dan aset), M8 (testing), M11 (dokumentasi dan finalisasi).
- **Belum dikerjakan:** M9 (optimasi dan accessibility), M10 (Git, GitHub, dan deployment).

Pemeriksaan terakhir yang tercatat:

- `node --check` untuk `js/main.js`, `js/theme.js`, dan `js/projects.js` lolos.
- Enam referensi lokal di `index.html` valid.
- Dua puluh dua referensi gambar proyek valid: kartu dan empat screenshot Diskominfo, kartu dan lima screenshot MoneyNote, kartu dan enam screenshot Campify, serta kartu dan tiga screenshot BANTENLY.
- Ditemukan token warna `--color-cta-strong: #A8492C` di `css/style.css` yang berada di luar palet utama Design System.
- `assets/documents/cv.pdf` belum tersedia.

Pengujian headless Chrome terbatas dilakukan untuk modal dan galeri proyek Diskominfo dan BANTENLY pada desktop/mobile. Pemeriksaan tersebut tetap tidak menggantikan pengujian perangkat, keyboard, atau console secara menyeluruh.

---

## 9. Informasi Pemilik Portfolio

| Informasi | Detail |
|---|---|
| Nama lengkap | Ghita Naila Novitasari |
| Nama brand | Naila. |
| Professional title | Aspiring Web Developer |
| Pendidikan | Mahasiswa Semester 5, Program Studi Sistem Informasi, Universitas Pamulang |
| Fokus minat | Frontend Development dan Full Website Development |
| Tagline | Building ideas into digital experiences. |
| Karakter personal branding | Friendly, Creative, Professional, Curious |

Detail kontak seperti email, WhatsApp, LinkedIn, GitHub, dan Instagram akan ditambahkan setelah tautan masing-masing dikonfirmasi.

---

**README ini menggambarkan kondisi implementasi setelah sinkronisasi dokumentasi. Status detail dan catatan perubahan kebutuhan tersedia di `docs/PROJECT-PLAN.md`.**
