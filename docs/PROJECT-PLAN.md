# PROJECT PLAN Ã¢â‚¬â€ Naila. Creative Developer Portfolio

**Versi:** 1.0  
**Status:** Rencana kerja  
**Sumber:** `docs/PRD.md` versi 1.0 dan `docs/DESIGN-SYSTEM.md` versi 1.0  
**Pendekatan:** Bertahap, satu milestone selesai sebelum milestone berikutnya ditutup.

Rencana ini **tidak menggunakan estimasi waktu**. Progres diukur dari kriteria selesai yang dapat diverifikasi, bukan dari durasi pengerjaan. Jika sebuah milestone belum memenuhi kriteria, milestone berikutnya boleh dimulai hanya untuk pekerjaan yang memang tidak bergantung padanya, tetapi tidak boleh ditandai selesai.

---

# 1. Prinsip Pengembangan

1. **PRD sebagai sumber kebutuhan.** Setiap fitur harus dapat ditelusur ke FR-01 sampai FR-13 atau kriteria penerimaan di PRD.
2. **Design system sebagai sumber keputusan visual.** Warna, tipografi, spacing, radius, state, dan animasi mengikuti DESIGN-SYSTEM.md.
3. **Struktur sudah disiapkan.** Folder dan file dasar tidak dibuat ulang; cukup diverifikasi dan digunakan.
4. **Konten jujur.** Proyek yang belum selesai tetap berstatus `Planned` atau `In Progress`.
5. **Tidak ada tombol palsu.** Semua tautan dan tombol harus memiliki tujuan yang working.
6. **Pemisahan tanggung jawab file.** HTML untuk struktur, CSS untuk tampilan, JavaScript untuk interaksi, dokumentasi untuk konteks.
7. **Perubahan kecil lebih aman.** Selesaikan satu bagian, cek hasilnya, lalu lanjut.

---

# 2. Ringkasan Roadmap

| Milestone | Fokus utama | Gate sebelum lanjut |
|---|---|---|
| 1 | Pemeriksaan struktur dan persiapan teknologi | Tools dan referensi siap; tidak ada file yang tertimpa. |
| 2 | Penyusunan HTML | Semua section dan hierarchy konten hadir secara semantik. |
| 3 | Komponen dan layout | Komponen utama dan grid dapat dikenali di semua section. |
| 4 | Styling CSS dan Bootstrap | Design system diterapkan tanpa contoh warna/typografi liar. |
| 5 | Responsive design | Layout benar di desktop, tablet, dan mobile. |
| 6 | JavaScript dan interaksi | Semua FR interaktif berfungsi tanpa error konsol. |
| 7 | Integrasi konten dan aset | Konten nyata, status jujur, aset tersedia. |
| 8 | Testing dan debugging | Tidak ada bug penghalang pada alur utama. |
| 9 | Optimasi performa dan accessibility | Tidak ada regresi fungsi; audit dasar lolos. |
| 10 | Git, GitHub, dan deployment | Website dapat diakses publik melalui GitHub Pages. |
| 11 | Dokumentasi dan finalisasi | README dan dokumentasi sesuai kondisi akhir repository. |

---

# Milestone 1 Ã¢â‚¬â€ Pemeriksaan Struktur dan Persiapan Teknologi

**Tujuan**  
Memastikan workspace, tools, dan dokumen acuan sudah siap sebelum struktur website dibangun. Milestone ini juga mengunci keputusan teknis awal agar tidak berubah-ubah di tengah pengerjaan.

**Daftar pekerjaan**

- Periksa struktur folder yang sudah ada: `assets/images`, `assets/icons`, `assets/documents`, `css`, `js`, dan `docs`.
- Periksa keberadaan file dasar: `index.html`, `README.md`, `.gitignore`, `css/style.css`, `css/responsive.css`, `js/main.js`, `js/theme.js`, `js/projects.js`, serta tiga dokumen di `docs/`.
- Pastikan PRD dan Design System sudah dibaca dan dijadikan acuan bersama.
- Periksa ketersediaan editor, browser modern, browser devtools, Git, dan cara menjalankan file lokal.
- Putuskan cara memasukkan Bootstrap 5: melalui CDN atau aset lokal. Pilih satu dan catat alasannya.
- Putuskan konvensi penamaan kelas, urutan section, dan sumber data proyek.
- Pastikan tidak ada file yang akan ditimpa tanpa pemeriksaan isi terlebih dahulu.

**File yang kemungkinan dikerjakan**

- `docs/PRD.md` Ã¢â‚¬â€ dibaca sebagai acuan, tidak diubah.
- `docs/DESIGN-SYSTEM.md` Ã¢â‚¬â€ dibaca sebagai acuan, tidak diubah.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ checklist progres diperbarui.
- `README.md` Ã¢â‚¬â€ catatan awal tentang cara menjalankan proyek, jika diperlukan.
- `.gitignore` Ã¢â‚¬â€ diperiksa agar file sistem tidak ikut masuk repository.

**Hasil yang diharapkan**

- Workspace bersih dan sesuai struktur PRD.
- Semua keputusan teknis awal tercatat.
- Tidak ada folder project baru, tidak ada file lama yang hilang.
- Pengembangan siap masuk ke penyusunan HTML.

**Kriteria selesai**

- Seluruh folder dan file yang disebut PRD tersedia.
- Isi `PRD.md` dan `DESIGN-SYSTEM.md` tidak berubah sebagai bagian dari milestone ini.
- Keputusan Bootstrap 5 dan konvensi penamaan tercatat.
- Tools yang dibutuhkan dapat dibuka dan digunakan.
- Checklist Milestone 1 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Tidak ada. Milestone ini adalah titik awal.

---

# Milestone 2 Ã¢â‚¬â€ Penyusunan HTML

**Tujuan**  
Membangun kerangka satu halaman portfolio yang semantik, lengkap, dan siap menerima desain serta interaksi. Fokus milestone ini adalah struktur dan makna konten, bukan tampilan akhir.

**Daftar pekerjaan**

- Susun struktur dasar dokumen dengan metadata, judul halaman, dan tautan ke stylesheet serta script sesuai struktur proyek.
- Tambahkan tautan skip ke konten utama sebelum navigasi.
- Bangun header/navbar dengan brand `Naila.`, menu Home, About, Skills, Projects, Contact, dan kontrol tema.
- Bangun section Hero dengan area untuk nama, professional title, tagline, foto, tombol Explore My Work, dan Download CV.
- Bangun section About Me dengan tempat untuk foto, identitas, pendidikan, dan narasi singkat.
- Bangun section Skills dengan empat grup kategori sesuai PRD.
- Bangun section Projects dengan satu area feature dan lima entri proyek.
- Bangun section Contact dengan semua kanal kontak yang direncanakan.
- Bangun footer dengan brand, copyright, navigasi singkat, sosial, dan back to top.
- Pastikan hierarki heading logis: satu heading utama, heading per section, heading per kartu proyek.
- Gunakan placeholder teks sementara bila konten final belum tersedia, tetapi jangan memakai proyek fiktif sebagai konten final.

**File yang kemungkinan dikerjakan**

- `index.html` Ã¢â‚¬â€ file utama yang diperkaya strukturnya.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ checklist diperbarui.

**Hasil yang diharapkan**

- Satu halaman lengkap dengan enam bagian utama: Hero/Home, About, Skills, Projects, Contact, Footer.
- Navigasi mengarah ke section yang benar.
- Struktur dapat dibaca tanpa CSS sebagai kerangka dokumen.

**Kriteria selesai**

- Semua section PRD hadir di `index.html`.
- Setiap tautan nav memiliki target section yang tersedia.
- Heading berurutan dan tidak ada lebih dari satu heading utama.
- Tombol dan tautan masih berupa elemen nyata, bukan teks biasa.
- Belum ada JavaScript inline untuk menggantikan struktur.
- Checklist Milestone 2 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Bergantung pada Milestone 1 untuk konvensi penamaan, keputusan Bootstrap, dan kepastian struktur file.

---

# Milestone 3 Ã¢â‚¬â€ Pembuatan Komponen dan Layout

**Tujuan**  
Mengubah kerangka HTML menjadi komponen dan layout yang mengikuti komposisi editorial Design System sebelum warna dan tipografi final diterapkan.

**Daftar pekerjaan**

- Tetapkan struktur container dan grid untuk setiap section sesuai breakpoint desktop, tablet, dan mobile.
- Susun komposisi Hero 7/5 di desktop dan urutan konten di mobile.
- Susun komposisi About 5/7 di desktop.
- Susun empat grup Skills dua baris di desktop dan bertumpuk di mobile.
- Susun Projects: Project 01 sebagai feature penuh, proyek lain (termasuk BANTENLY/UI UX Design) dalam grid dua kolom di desktop.
- Susun Contact dua kolom di desktop dan satu kolom di mobile.
- Susun footer tiga kolom di desktop dan bertumpuk di mobile.
- Bentuk komponen berulang: navbar, button, project card, badge, status badge, link kontak, dan icon button.
- Pastikan setiap project card memiliki slot untuk nomor, kategori, gambar, judul, deskripsi, teknologi, status, dan aksi.
- Pastikan area klik interaktif memiliki ukuran yang cukup.

**File yang kemungkinan dikerjakan**

- `index.html` Ã¢â‚¬â€ penyesuaian struktur dan kelas komponen.
- `css/style.css` Ã¢â‚¬â€ kerangka container/grid tanpa dekorasi final.
- `css/responsive.css` Ã¢â‚¬â€ placeholder aturan breakpoint awal, belum detail final.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ checklist diperbarui.

**Hasil yang diharapkan**

- Halaman memiliki tata letak yang dapat dikenali sebagai editorial portfolio.
- Komponen mengikuti pola yang sama di seluruh section.
- Feature project terlihat lebih menonjol secara struktural.

**Kriteria selesai**

- Grid dan container mengikuti angka Design System: maksimal 1200px, 12 kolom, gutter 24px desktop.
- Hero, About, Projects, dan Contact mengikuti komposisi yang ditentukan.
- Lima project card memiliki struktur konten yang konsisten.
- Project 01 memiliki perlakuan feature dibanding proyek lain.
- Tidak ada kartu atau tombol yang hanya menjadi dekorasi tanpa elemen nyata.
- Checklist Milestone 3 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Bergantung pada Milestone 2 untuk struktur section dan hierarchy konten.
- Bergantung pada Milestone 1 untuk keputusan Bootstrap dan konvensi kelas.

---

# Milestone 4 Ã¢â‚¬â€ Styling CSS dan Bootstrap

**Tujuan**  
Menerapkan Design System secara visual: warna, tipografi, spacing, border, radius, state, dark/light mode dasar, dan gaya komponen yang konsisten.

**Daftar pekerjaan**

- Terapkan token warna Warm Cream, Deep Navy, Soft Lime, dan Terracotta sesuai peran masing-masing.
- Terapkan font Space Grotesk untuk heading/brand, DM Sans untuk body, IBM Plex Mono untuk label dan meta.
- Terapkan skala ukuran font, weight, line height, dan tracking dari Design System.
- Terapkan spacing scale pada padding section, jarak kartu, jarak heading, dan jarak grid.
- Style navbar sticky, brand dengan titik aksen, menu desktop, dan landasan menu mobile.
- Style button primary, secondary, text link, dan icon button sesuai aturan state.
- Style project card, badge teknologi, badge status, dan action link.
- Style form jika elemen input tetap dipertahankan; jika tidak dipakai, pastikan tidak ada markup form menggantung.
- Style footer gelap dengan tiga kolom dan back to top.
- Siapkan variasi light dan dark mode pada level token dan komponen.
- Terapkan aturan hover, focus, active, dan disabled sesuai Design System.
- Integrasikan Bootstrap 5 hanya untuk hal yang memang dipakai, tanpa membiarkan gaya default mengalahkan design system.

**File yang kemungkinan dikerjakan**

- `css/style.css` Ã¢â‚¬â€ styling utama dan token visual.
- `css/responsive.css` Ã¢â‚¬â€ hanya penempatan awal aturan yang akan diperdetail di Milestone 5.
- `index.html` Ã¢â‚¬â€ penyesuaian kecil bila struktur kelas perlu selaras dengan styling.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ checklist diperbarui.

**Hasil yang diharapkan**

- Tampilan desktop sesuai karakter Creative Developer Portfolio: editorial, hangat, kreatif, profesional.
- Seluruh komponen memakai satu bahasa visual yang sama.
- Light dan dark mode sudah dapat dibedakan secara visual, meski interaksi toggle belum aktif.

**Kriteria selesai**

- Tidak ada warna di luar empat warna palet atau turunan opasitasnya.
- Terracotta tidak dipakai sebagai teks di atas Warm Cream; Soft Lime tidak dipakai sebagai teks di atas Warm Cream.
- Teks tombol primer memakai Deep Navy, bukan putih.
- Ukuran font dan spacing berasal dari skala Design System.
- Focus ring terlihat di light dan dark mode.
- Project 01 tampil sebagai feature story.
- Checklist Milestone 4 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Bergantung pada Milestone 3 untuk komponen dan layout yang sudah terbentuk.
- Bergantung pada Design System untuk semua keputusan visual.

---

# Milestone 5 Ã¢â‚¬â€ Responsive Design

**Tujuan**  
Memastikan website tetap nyaman dan konsisten di desktop, laptop, tablet, smartphone, serta layar kecil. Milestone ini menyempurnakan aturan yang sudah disiapkan di Milestone 4.

**Daftar pekerjaan**

- Terapkan breakpoint desktop, tablet, mobile, dan small mobile sesuai Design System.
- Atur container: 1200px maksimal dengan padding 56px di desktop, 32px di tablet, 20px di mobile, 16px di layar sangat kecil.
- Ubah grid dua kolom menjadi satu kolom di mobile.
- Sesuaikan Hero menjadi tumpukan teks lalu foto di mobile.
- Sesuaikan About menjadi foto lalu teks di mobile.
- Ubah project grid menjadi satu kolom penuh di mobile dan pertahankan 2Ãƒâ€”2 di desktop/tablet.
- Sesuaikan tipografi hero dan section title agar tidak overflow.
- Pastikan button menjadi lebar penuh di mobile bila berada dalam satu baris CTA.
- Pastikan badge dapat wrap tanpa memecah kartu.
- Pastikan navbar berubah ke hamburger pada tablet dan mobile.
- Pastikan footer dan contact bertumpuk rapi di mobile.
- Uji dengan mengubah lebar viewport secara bertahap, bukan hanya dua ukuran ekstrem.

**File yang kemungkinan dikerjakan**

- `css/responsive.css` Ã¢â‚¬â€ file utama milestone ini.
- `css/style.css` Ã¢â‚¬â€ penyesuaian token atau aturan dasar bila diperlukan.
- `index.html` Ã¢â‚¬â€ markup hamburger dan penyesuaian small structure bila diperlukan.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ checklist diperbarui.

**Hasil yang diharapkan**

- Tidak ada horizontal scroll pada lebar mobile umum.
- Konten penting tetap terlihat lebih awal di mobile sesuai prioritas Design System.
- Komposisi desktop tidak rusak saat aturan mobile diterapkan.

**Kriteria selesai**

- Hero, About, Skills, Projects, Contact, dan Footer terverifikasi minimal di desktop, tablet, dan mobile.
- Navbar hamburger tersedia di tablet/mobile dan menu desktop tersedia di desktop.
- Project feature bertumpuk di tablet/mobile tanpa gambar terpotong.
- Semua tombol dan tautan dapat diketuk dengan area minimal 44Ãƒâ€”44px.
- Tidak ada teks yang terpotong karena heading terlalu besar.
- Checklist Milestone 5 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Bergantung pada Milestone 4 untuk styling dasar dan token.
- Bergantung pada Milestone 3 untuk struktur grid dan komponen.

---

# Milestone 6 Ã¢â‚¬â€ JavaScript dan Interaksi

**Tujuan**  
Mengaktifkan seluruh kebutuhan fungsional yang memerlukan JavaScript tanpa mengorbankan aksesibilitas, performa, atau keterbacaan kode.

**Daftar pekerjaan**

- Implementasi navigasi aktif saat section terlihat dan penanda status nav saat scroll.
- Implementasi menu hamburger buka/tutup dengan state yang jelas.
- Implementasi theme toggle: baca preferensi sistem, simpan pilihan pengguna, terapkan sebelum tampil, dan perbarui label/status tombol.
- Implementasi typing animation untuk tiga frasa yang disetujui Design System.
- Implementasi scroll reveal untuk elemen tertentu dengan delay kecil dan hanya sekali per elemen.
- Implementasi interaksi project card: hover, focus-within, dan active sesuai Design System.
- Implementasi project detail: satu sumber data proyek yang dipakai untuk kartu dan detail.
- Implementasi back to top yang muncul setelah scroll dan kembali ke hero.
- Pastikan reduced motion dimonitor: typing dimatikan, reveal langsung tampil, caret tidak berkedip.
- Pastikan semua event listener tidak menimpa perilaku default tautan yang penting.
- Pastikan tidak ada errorJavaScript di console saat halaman dibuka dan interaksi dilakukan.

**File yang kemungkinan dikerjakan**

- `js/main.js` Ã¢â‚¬â€ navigasi, scroll reveal, typing, back to top, dan koordinasi umum.
- `js/theme.js` Ã¢â‚¬â€ pengelolaan tema terang/gelap.
- `js/projects.js` Ã¢â‚¬â€ data proyek, render kartu, dan detail proyek.
- `index.html` Ã¢â‚¬â€ penyesuaian atribut, label, dan struktur bila interaksi membutuhkannya.
- `css/style.css` dan `css/responsive.css` Ã¢â‚¬â€ kelas state hasil interaksi.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ checklist diperbarui.

**Hasil yang diharapkan**

- FR-01, FR-06, FR-07, FR-10, FR-11, FR-12, dan FR-13 berfungsi.
- Tema dapat diganti dan tetap konsisten setelah halaman dimuat ulang.
- Proyek dapat dilihat detailnya tanpa halaman tambahan.
- Animasi terasa halus dan tidak mengganggu.

**Kriteria selesai**

- Setiap tombol/nav/tautan memiliki hasil yang dapat diamati.
- Theme toggle bekerja di light, dark, dan setelah refresh.
- Menu hamburger dapat dibuka, ditutup, dan ditutup setelah memilih menu.
- TypingAnimation menampilkan teks akhir dengan benar saat reduced motion aktif.
- Scroll reveal tidak membuat elemen tetap hidden jika JavaScript gagal.
- Tidak ada error JavaScript di console pada alur utama.
- Checklist Milestone 6 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Bergantung pada Milestone 4 untuk kelas state dan token tema.
- Bergantung pada Milestone 5 untuk menu mobile dan layout yang stabil.
- Bergantung pada Milestone 3 untuk struktur komponen yang dipilih script.

---

# Milestone 7 Ã¢â‚¬â€ Integrasi Konten dan Aset

**Tujuan**  
Mengganti placeholder dengan konten nyata, aset valid, dan status proyek yang jujur sesuai PRD. Milestone ini memastikan portfolio tidak menampilkan pekerjaan yang tidak ada.

**Daftar pekerjaan**

- Masukkan identitas final: `Naila.`, Ghita Naila Novitasari, Aspiring Web Developer, dan tagline.
- Masukkan deskripsi About yang natural dan tidak berlebihan.
- Verifikasi daftar skills; tandai teknologi yang masih dipelajari dengan `Currently Learning` atau `Explored`.
- Siapkan dan tempatkan foto profil di `assets/images`.
- Siapkan screenshot Project 01 dari hasil magang yang benar-benar dibuat.
- Verifikasi detail Project 02 Campify dari informasi proyek dan screenshot yang tersedia sebelum menuliskan teknologi dan kontribusi.
- Verifikasi fitur Project 03 MoneyNote dari aplikasi/source code yang tersedia.
- Tentukan status akhir Project 04 dan Project 05. Jika belum selesai, tetap `Planned`. Gunakan tiga screenshot asli BANTENLY yang tersedia dan tautkan prototype Figma (tanpa mengklaim backend/database).
- Siapkan CV PDF di `assets/documents/cv.pdf` dan hubungkan tombol Download CV.
- Konfirmasi alamat email, WhatsApp, LinkedIn, GitHub, dan Instagram sebelum memasang tautan.
- Masukkan data seluruh proyek (termasuk Project 06 BANTENLY â€” UI/UX Design) ke sumber data proyek yang dipakai JavaScript.
- Pastikan setiap gambar memiliki alt yang menjelaskan isi, bukan nama file.
- Hapus tautan yang belum dikonfirmasi, bukan membiarkannya sebagai `#` dekoratif.

**File yang kemungkinan dikerjakan**

- `index.html` Ã¢â‚¬â€ teks final, alt teks, dan tautan kontak.
- `js/projects.js` Ã¢â‚¬â€ data dan detail proyek.
- `assets/images/` Ã¢â‚¬â€ foto profil dan screenshot proyek.
- `assets/icons/` Ã¢â‚¬â€ ikon yang benar-benar dipakai.
- `assets/documents/cv.pdf` Ã¢â‚¬â€ CV final.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ checklist diperbarui.

**Hasil yang diharapkan**

- Website berisi informasi nyata dan dapat dipertanggungjawabkan.
- Seluruh entri proyek hadir dengan status jujur (termasuk BANTENLY sebagai UI/UX Design prototype).
- Tombol Download CV dan semua tautan kontak mengarah ke tujuan yang valid.

**Kriteria selesai**

- Tidak ada placeholder, teks contoh, atau proyek fiktif yang tampil sebagai hasil selesai.
- Project 01 memiliki dokumentasi visual yang benar-benar berasal dari pekerjaan pemilik.
- Project 04 dan 05 tidak ditandai `Completed` kecuali sudah dibuat dan diuji. BANTENLY tidak diklaim sebagai website fungsional dengan backend/database.
- Semua tautan kontak sudah dikonfirmasi.
- Semua gambar penting memiliki alt bermakna.
- Checklist Milestone 7 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Bergantung pada Milestone 6 untuk mekanisme render/detail proyek dan interaksi CV.
- Bergantung pada Milestone 3 untuk slot konten project card.
- Dapat mulai menyiapkan aset sejak Milestone 1, tetapi integrasi final mengikuti Milestone 6.

---

# Milestone 8 Ã¢â‚¬â€ Testing dan Debugging

**Tujuan**  
Menemukan dan memperbaiki masalah sebelum optimasi dan deployment. Pengujian mencakup struktur, interaksi, tampilan, dan kriteria penerimaan PRD.

**Daftar pekerjaan**

- Uji semua kriteria penerimaan PRD satu per satu.
- Uji FR-01 sampai FR-13 dengan daftar langkah sederhana: aksi pengguna, hasil yang diharapkan, hasil aktual.
- Uji navigasi dari setiap menu ke section yang benar.
- Uji hamburger, theme toggle, typing, scroll reveal, project detail, interactive card, dan back to top.
- Uji Download CV dan pastikan file PDF benar-benar terunduh.
- Uji semua tautan kontak dan media sosial.
- Uji tampilan desktop, tablet, dan mobile.
- Uji keyboard: tab, enter, escape pada menu, dan fokus yang terlihat.
- Periksa console browser untuk error, warning penting, dan resource gagal dimuat.
- Periksa ejaan, kapitalisasi, dan konsistensi istilah `Naila.`, `Aspiring Web Developer`, dan status proyek.
- Catat bug dengan prioritas: penghalang utama, gangguan kecil, atau saran perbaikan.

**File yang kemungkinan dikerjakan**

- `index.html` Ã¢â‚¬â€ perbaikan markup atau teks.
- `css/style.css` dan `css/responsive.css` Ã¢â‚¬â€ perbaikan tampilan.
- `js/main.js`, `js/theme.js`, `js/projects.js` Ã¢â‚¬â€ perbaikan interaksi.
- `assets/` Ã¢â‚¬â€ perbaikan file rusak atau path salah.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ catatan hasil uji dan checklist.
- `README.md` Ã¢â‚¬â€ catatan cara menjalankan bila ditemukan masalah setup.

**Hasil yang diharapkan**

- Daftar bug tertutup atau memiliki keputusan yang jelas.
- Alur utama pengguna berjalan dari hero sampai contact.
- Tidak ada tombol atau tautan yang hanya dekorasi.

**Kriteria selesai**

- Seluruh FR-01 sampai FR-13 lolos uji dasar.
- Tidak ada error JavaScript yang mengganggu pada console.
- Tidak ada resource penting yang gagal dimuat.
- Download CV dan tautan kontak berfungsi.
- Bug penghalang utama berstatus selesai.
- Checklist Milestone 8 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Bergantung pada Milestone 7 agar konten dan aset final sudah terpasang.
- Bergantung pada Milestone 6 agar interaksi siap diuji.

---

# Milestone 9 Ã¢â‚¬â€ Optimasi Performa dan Accessibility

**Tujuan**  
Meningkatkan kualitas teknis tanpa mengubah maksimal visual dan fungsi. Fokus pada beban halaman, keterbacaan, kontrol keyboard, dan perilaku reduced motion.

**Daftar pekerjaan**

- Kompres gambar di `assets/images` dengan kualitas yang masih layak untuk screenshot proyek.
- Pastikan ukuran gambar tidak lebih besar dari kebutuhan tampilan.
- Tambahkan lazy loading untuk gambar yang tidak berada di area awal, bila tidak mengganggu reveal.
- Pastikan font tidak memblokir tampilan pertama lebih lama dari perlu.
- Tinjau penggunaan Bootstrap 5; hapus komponen atau gaya yang tidak dipakai bila memungkinkan.
- Pastikan animasi hanya memakai transform dan opacity untuk elemen besar.
- Uji kontras teks sesuai DESIGN-SYSTEM.md, terutama di light dan dark mode.
- Periksa alt teks foto profil dan screenshot proyek.
- Periksa urutan tab dan pastikan fokus tidak terpotong oleh overflow kartu.
- Pastikan status proyek, error, dan informasi penting tidak hanya disampaikan oleh warna.
- Uji reduced motion sekali lagi setelah perbaikan performa.
- Pastikan skip link benar-benar memindahkan fokus ke konten utama.

**File yang kemungkinan dikerjakan**

- `assets/images/` Ã¢â‚¬â€ kompresi dan penggantian file bila perlu.
- `assets/icons/` Ã¢â‚¬â€ pastikan ikon ringan dan dipakai.
- `index.html` Ã¢â‚¬â€ aksesibilitas dan atribut gambar.
- `css/style.css` dan `css/responsive.css` Ã¢â‚¬â€ perapian animasi, fokus, dan kontras.
- `js/main.js`, `js/theme.js`, `js/projects.js` Ã¢â‚¬â€ perapian observer dan event bila perlu.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ checklist dan catatan audit.
- `README.md` Ã¢â‚¬â€ catatan performa/aksesibilitas bila relevan.

**Hasil yang diharapkan**

- Halaman terasa ringan saat dibuka.
- Teks mudah dibaca di kedua tema.
- Navigasi keyboard dan reduced motion berfungsi.
- Tidak ada regresi pada fitur yang sudah lolos di Milestone 8.

**Kriteria selesai**

- Gambar penting memiliki alt yang bermakna.
- Focus ring terlihat pada navbar, button, kartu, dan tautan kontak.
- Reduced motion menonaktifkan typing dan reveal sesuai DESIGN-SYSTEM.md.
- Tidak ada animasi yang mengubah layout secara mendadak.
- Uji ulang FR-01 sampai FR-13 tetap lolos.
- Checklist Milestone 9 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Bergantung pada Milestone 8 agar bug fungsional selesai sebelum optimasi.
- Bergantung pada Milestone 7 agar aset final yang dioptimasi sudah diketahui.

---

# Milestone 10 Ã¢â‚¬â€ Git, GitHub, dan Deployment

**Tujuan**  
Menyiapkan repository, melakukan versi awal yang bersih, mengaktifkan GitHub Pages, dan memastikan website dapat diakses publik.

**Daftar pekerjaan**

- Periksa `.gitignore` agar file sistem, cache, dan file sensitif tidak ikut masuk repository.
- Inisialisasi atau hubungkan folder project dengan repository GitHub sesuai kebutuhan.
- Pastikan struktur repository mengikuti PRD dan tidak berisi file sementara.
- Buat commit awal yang hanya berisi file proyek yang disengajakan.
- Gunakan pesan commit yang singkat dan menjelaskan perubahan.
- Push ke branch yang akan dipakai GitHub Pages.
- Aktifkan GitHub Pages dari branch yang benar.
- Tunggu proses publikasi dan buka alamat yang diberikan GitHub Pages.
- Verifikasi versi publik, bukan hanya versi lokal.
- Periksa kembali Download CV, tautan kontak, theme toggle, dan nav di versi publik.
- Jika ditemukan masalah spesifik deployment, perbaiki dan push ulang.

**File yang kemungkinan dikerjakan**

- `.gitignore` Ã¢â‚¬â€ penyempurnaan akhir.
- `README.md` Ã¢â‚¬â€ instruksi menjalankan lokal dan alamat publik.
- Seluruh file proyek yang masuk commit awal.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ checklist dan catatan deployment.

**Hasil yang diharapkan**

- Repository GitHub rapi dan dapat dipakai sebagai portofolio teknis.
- Website dapat diakses melalui GitHub Pages.
- Versi publik sama dengan versi lokal yang sudah diuji.

**Kriteria selesai**

- Tidak ada secret, token, atau file pribadi sensitif di repository.
- Commit awal berisi struktur final yang dimaksud.
- GitHub Pages aktif dan menampilkan halaman Naila.
- Uji cepat pada versi publik lolos untuk CV, kontak, dan interaksi utama.
- Alamat publik tercatat di README.
- Checklist Milestone 10 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Bergantung pada Milestone 9 agar versi yang di-deploy sudah dioptimasi dan lolos audit.
- Bergantung pada Milestone 8 agar tidak ada bug penghalang yang ikut terpublikasi.

---

# Milestone 11 Ã¢â‚¬â€ Dokumentasi dan Finalisasi Portfolio

**Tujuan**  
Menutup proyek dengan dokumentasi yang akurat, checklist akhir yang lengkap, dan keputusan perawatan lanjutan yang jelas.

**Daftar pekerjaan**

- Lengkapi `README.md` dengan gambaran proyek, teknologi, struktur folder, cara menjalankan lokal, dan alamat GitHub Pages.
- Pastikan README menyebut bahwa website adalah portfolio pribadi Naila dan tugas Pemrograman Web 1.
- Perbarui `docs/PROJECT-PLAN.md` sebagai catatan akhir progres.
- Cocokkan kembali isi PRD dengan hasil akhir menggunakan kriteria keberhasilan.
- Cocokkan kembali implementasi dengan checklist konsistensi Design System.
- Pastikan status proyek di website masih jujur pada saat finalisasi.
- Pastikan tidak ada tautan yang berubah menjadi mati setelah deployment.
- Tulis catatan singkat untuk pengembangan lanjutan, misalnya pembaruan proyek atau CV baru.
- Tinjau kembali bahwa tidak ada file dokumentasi yang berisi kode website atau catatan sensitif.
- Tandai seluruh checklist progres selesai hanya jika benar-benar terpenuhi.

**File yang kemungkinan dikerjakan**

- `README.md` Ã¢â‚¬â€ dokumentasi akhir.
- `docs/PROJECT-PLAN.md` Ã¢â‚¬â€ progres akhir dan catatan penutup.
- `docs/PRD.md` Ã¢â‚¬â€ hanya dibaca untuk verifikasi akhir, tidak diubah.
- `docs/DESIGN-SYSTEM.md` Ã¢â‚¬â€ hanya dibaca untuk verifikasi akhir, tidak diubah.
- `index.html`, `css/`, `js/`, `assets/` Ã¢â‚¬â€ pemeriksaan akhir bila ada ketidaksesuaian kecil.

**Hasil yang diharapkan**

- Portfolio siap dipakai untuk kebutuhan akademik dan personal branding.
- Repository dapat dipahami oleh orang lain, termasuk dosen, recruiter, atau kolaborator.
- Semua dokumen menggambarkan kondisi akhir yang sebenarnya.

**Kriteria selesai**

- README berisi informasi yang dibutuhkan untuk menjalankan dan memahami proyek.
- Seluruh 14 kriteria keberhasilan PRD diverifikasi.
- Checklist konsistensi Design System diverifikasi.
- Alamat GitHub Pages tercantum dan dapat dibuka.
- Tidak ada dokumen atau file proyek yang berubah di luar rencana yang disengajakan.
- Checklist Milestone 11 ditandai selesai.

**Ketergantungan tahap sebelumnya**

- Bergantung pada Milestone 10 agar alamat publik tersedia dan dapat didokumentasikan.
- Bergantung pada seluruh milestone sebelumnya untuk hasil akhir yang akurat.

---

# 3. Checklist Progres

Tandai `[x]` hanya setelah kriteria selesai milestone terpenuhi. Gunakan status `Belum mulai`, `Berjalan`, `Selesai`, atau `Terblokir` pada catatan bila diperlukan.

## Ringkasan

- [~] M1 — Pemeriksaan struktur dan persiapan teknologi (Berjalan)
- [x] M2 — Penyusunan HTML (Selesai)
- [x] M3 — Pembuatan komponen dan layout (Selesai)
- [~] M4 — Styling CSS dan Bootstrap (Berjalan — ada token warna di luar palet yang perlu ditinjau)
- [~] M5 — Responsive design (Berjalan — implementasi CSS tersedia; pengujian viewport formal belum dicatat)
- [~] M6 — JavaScript dan interaksi (Berjalan — back-to-top dinamis dan uji console browser belum)
- [~] M7 — Integrasi konten dan aset (Berjalan — MoneyNote selesai; aset, kontak, dan CV lain belum)
- [~] M8 — Testing dan debugging (Berjalan — pemeriksaan sintaks dan path lulus; uji browser/keyboard belum)
- [ ] M9 — Optimasi performa dan accessibility
- [ ] M10 — Git, GitHub, dan deployment
- [~] M11 — Dokumentasi dan finalisasi portfolio (Berjalan)

## Detail Checklist

### M1 — Pemeriksaan struktur dan persiapan teknologi

- [x] Folder dan file dasar sesuai PRD tersedia.
- [x] PRD dan Design System sudah dibaca (dijadikan acuan).
- [ ] Tools editor, browser, devtools, dan Git siap (perlu konfirmasi).
- [x] Keputusan Bootstrap 5 tercatat: dimuat melalui CDN jsDelivr di `index.html`.
- [x] Konvensi penamaan dan urutan section tercatat: Home, About, Skills, Projects, Contact, dengan kelas komponen berawalan `project-`, `skill-`, dan `contact-`.
- [ ] Tidak ada file lama yang tertimpa tanpa pemeriksaan (perlu konfirmasi).
- **Status:** Berjalan
- **Catatan audit:** Struktur dasar, `.gitignore`, dan file utama tersedia. Keputusan Bootstrap dan konvensi section/komponen sudah tercatat. Konfirmasi tools lokal serta riwayat perubahan file belum dapat dibuktikan dari isi repository.

### M2 — Penyusunan HTML

- [x] Skip link tersedia.
- [x] Navbar dengan lima menu dan kontrol tema tersedia.
- [x] Hero, About, Skills, Projects, Contact, dan Footer tersedia.
- [x] Heading berurutan dengan satu heading utama.
- [x] Enam section utama dapat dikenali.
- **Status:** Selesai
- **Catatan audit:** Struktur HTML lengkap dan semantik. Tombol Download CV belum ada; kebutuhan tersebut dicatat pada FR-08 dan M7, bukan sebagai penghalang struktur HTML.

### M3 — Pembuatan komponen dan layout

- [x] Container dan grid sesuai Design System (implementasi CSS/Bootstrap).
- [x] Hero 7/5 desktop dan tumpuk mobile (struktur/layout tersedia).
- [x] About 5/7 desktop dan tumpuk mobile (struktur/layout tersedia).
- [x] Skills empat grup tersusun.
- [x] Project 01 sebagai feature dan proyek lain dalam grid, termasuk BANTENLY yang sudah terintegrasi ke data/render proyek.
- [x] Contact dan footer sesuai komposisi dasar.
- [x] Komponen berulang konsisten.
- **Status:** Selesai
- **Catatan audit:** Komposisi layout dan komponen utama sudah mengikuti Design System. Screenshot asli BANTENLY dan Diskominfo sudah terpasang.

### M4 — Styling CSS dan Bootstrap

- [x] Empat warna palet utama dan turunannya diterapkan sebagai token CSS.
- [x] Tiga font dan skala tipografi diterapkan.
- [x] Spacing scale diterapkan.
- [x] Navbar, button, card, badge, dan footer bergaya.
- [x] State hover, focus, active, dan disabled tersedia.
- [x] Light dan dark mode dasar terlihat.
- [x] Bootstrap tidak mengalahkan design system.
- [ ] Tidak ada warna di luar empat warna palet atau turunan opasitasnya (ditemukan `--color-cta-strong: #A8492C`).
- **Status:** Berjalan
- **Catatan audit:** Styling utama dan token tema sudah diterapkan di `css/style.css` dan `css/responsive.css`. Masih ada token warna tambahan `--color-cta-strong: #A8492C` yang perlu ditinjau terhadap aturan palet Design System. Audit kontras dan aksesibilitas menyeluruh tetap menjadi bagian M9.

### M5 — Responsive design

- [ ] Desktop, tablet, mobile, dan small mobile diuji (belum ada bukti uji formal).
- [x] Navbar hamburger berfungsi secara visual/interaksi dasar.
- [x] Hero dan About bertumpuk di mobile (implementasi CSS).
- [x] Project grid menjadi satu kolom di mobile (implementasi CSS).
- [ ] Tidak ada horizontal scroll (perlu verifikasi uji).
- [ ] Area klik minimal 44x44px (perlu verifikasi uji).
- **Status:** Berjalan
- **Catatan audit:** Breakpoint dan aturan responsif sudah tersedia di `css/responsive.css`, termasuk galeri screenshot MoneyNote (2 kolom seluler, 3 kolom desktop). Verifikasi viewport dan area klik secara formal belum dilakukan.

### M6 — JavaScript dan interaksi

- [x] Navigasi aktif dan hamburger berfungsi.
- [x] Theme toggle berfungsi dan tersimpan.
- [x] Typing animation berfungsi.
- [x] Scroll reveal berfungsi.
- [x] Project detail berfungsi.
- [x] Interactive card berfungsi melalui hover, focus, dan tombol detail.
- [ ] Back to top mengikuti perilaku dinamis Design System (muncul setelah scroll 400px dan fade). Saat ini tersedia sebagai tautan footer `#home` dengan smooth scroll.
- [x] Reduced motion dihormati.
- [ ] Console browser bebas error penghalang (sintaks JS lolos `node --check`; uji browser penuh belum dilakukan).
- **Status:** Berjalan
- **Catatan audit:** Interaksi inti tersedia. Kekurangan utama pada M6 adalah perilaku back-to-top dinamis dan verifikasi console di browser.

### M7 — Integrasi konten dan aset

- [x] Identitas final (`Naila.`, Ghita Naila Novitasari, Aspiring Web Developer, dan tagline) terpasang.
- [ ] Skills diverifikasi dan diberi keterangan bila sedang dipelajari (daftar tampil, verifikasi pengguna belum dicatat).
- [ ] Foto profil tersedia (masih placeholder di `index.html`).
- [x] Data proyek Diskominfo terintegrasi sebagai `Portal PKL & Magang Diskominfo Provinsi Banten` dengan teknologi native PHP dari repository saat ini.
- [x] Empat screenshot asli Diskominfo tersedia di `assets/images/diskominfo/` dan tampil di modal detail dengan galeri lebar responsif.
- [x] Tautan GitHub Diskominfo tetap dipertahankan; fitur repository dicatat tanpa klaim implementasi pribadi atas seluruh fitur.
- [x] Data proyek MoneyNote terintegrasi di `js/projects.js` dengan kategori Mobile App Development, teknologi, fitur, kontribusi, dan detail.
- [x] Lima screenshot asli MoneyNote tersedia di `assets/images/moneynote/` dan tampil di modal detail dengan galeri responsif.
- [x] Tombol GitHub MoneyNote tersedia dan membuka `https://github.com/nailagnovitasari-dotcom/MoneyNote` di tab baru.
- [x] Status MoneyNote tetap `Completed / Academic Project`.
- [x] BANTENLY terintegrasi ke data/render proyek dengan status `Completed — Academic Project`, tools Figma dan AI-assisted design workflow, serta tautan prototipe Figma.
- [x] Tiga screenshot asli BANTENLY tersedia di `assets/images/bantenly/` dan tampil di modal detail dengan galeri showcase responsif.
- [x] Thumbnail kartu BANTENLY menggunakan screenshot place detail yang rasionya paling sesuai untuk kartu, dengan alt text sesuai isi gambar.
- [x] Data proyek Campify terintegrasi di `js/projects.js` sebagai `Academic Project` dengan teknologi JSP, Java, MySQL, JDBC, Apache Tomcat, HTML, CSS, dan JavaScript.
- [x] Enam screenshot asli Campify tersedia di `assets/images/campify/` dan tampil di modal detail dengan galeri lebar responsif.
- [x] Campify tidak menampilkan Live Demo atau GitHub karena aplikasi lokal tidak dapat diakses dan repository sumber tidak tersedia.
- [x] Personal Task Manager dan Expense Tracker Website tetap berstatus `Planned`.
- [ ] CV PDF tersedia di `assets/documents/cv.pdf` dan terhubung ke tombol Download CV.
- [ ] Semua tautan kontak dikonfirmasi (email, WhatsApp, LinkedIn, GitHub, Instagram). Kontak dan footer masih placeholder.
- [ ] Alt teks gambar bermakna untuk seluruh aset final (MoneyNote, Campify, dan BANTENLY sudah memiliki alt; aset lain belum tersedia).
- **Status:** Berjalan
- **Catatan audit:** Diskominfo, MoneyNote, Campify, dan BANTENLY sudah lengkap pada data, screenshot, serta informasi teknologi. Diskominfo mempertahankan tautan GitHub dan mencatat konteks kolaborasi serta serah terima. BANTENLY mempertahankan tautan prototipe Figma dan tetap diposisikan sebagai prototipe desain. CV, foto profil, dan tautan kontak masih belum dikonfirmasi.

### M8 — Testing dan debugging

- [ ] FR-01 sampai FR-13 diuji secara manual di browser.
- [ ] 14 kriteria keberhasilan PRD diverifikasi.
- [ ] Download CV dan tautan kontak diuji (keduanya belum tersedia).
- [ ] Keyboard navigation diuji.
- [ ] Console dan resource dimuat tanpa error penting (sintaks JS dan referensi lokal sudah diperiksa, console browser belum).
- [ ] Bug penghalang selesai diperbaiki.
- **Status:** Berjalan
- **Catatan audit:** Pemeriksaan yang sudah dilakukan: `node --check` untuk `main.js`, `theme.js`, dan `projects.js` lolos; 6 referensi lokal di `index.html` valid; 22 referensi gambar proyek (Diskominfo, MoneyNote, Campify, dan BANTENLY) valid. Tidak ada `cv.pdf` di aset. Pengujian headless Chrome terbatas pada modal dan galeri Diskominfo/BANTENLY; pengujian perangkat, keyboard, dan console menyeluruh belum dilakukan.

### M9 — Optimasi performa dan accessibility

- [ ] Gambar dikompresi dan tidak berlebihan.
- [ ] Lazy loading dipertimbangkan dan diterapkan bila aman.
- [ ] Kontras light/dark diverifikasi.
- [ ] Alt teks dan urutan heading diverifikasi.
- [ ] Focus ring dan skip link diverifikasi.
- [ ] Reduced motion diuji ulang.
- [ ] Uji ulang fungsi tidak menunjukkan regresi.
- **Status:** Belum mulai
- **Catatan audit:** Beberapa dasar sudah ada di implementasi (lazy loading pada screenshot, alt untuk gambar MoneyNote, dan reduced motion pada JavaScript), tetapi audit kompresi gambar, kontras, dan aksesibilitas menyeluruh belum dilakukan.

### M10 — Git, GitHub, dan deployment

- [x] `.gitignore` diperiksa (dasar tersedia).
- [ ] Repository siap dan commit awal dibuat.
- [ ] Tidak ada file sensitif di repository (perlu verifikasi saat repo siap).
- [ ] GitHub Pages diaktifkan.
- [ ] Versi publik dapat dibuka.
- [ ] Uji cepat versi publik lolos.
- [ ] Alamat publik tercatat.
- **Status:** Belum mulai
- **Catatan audit:** Workspace ini belum terdeteksi sebagai repository Git, dan GitHub Pages belum aktif. Alamat publik belum tersedia.

### M11 — Dokumentasi dan finalisasi portfolio

- [x] README disinkronkan dengan kondisi implementasi saat ini.
- [ ] README mencantumkan alamat GitHub Pages.
- [ ] Checklist akhir PRD diverifikasi.
- [ ] Checklist konsistensi Design System diverifikasi.
- [ ] Status proyek masih jujur (MoneyNote, Diskominfo, dan BANTENLY sudah ditinjau; finalisasi menunggu aset dan kontak).
- [ ] Tautan publik dan kontak masih berfungsi.
- [ ] Catatan pengembangan lanjutan ditulis.
- [ ] Seluruh milestone ditandai selesai.
- **Status:** Berjalan
- **Catatan audit:** README dan PROJECT-PLAN sudah diperbarui berdasarkan kode aktual. Finalisasi belum dapat ditutup karena GitHub Pages belum aktif dan beberapa aset (foto profil, CV) serta tautan kontak masih placeholder.

---

# 4. Catatan Sinkronisasi dan Perubahan Kebutuhan

Bagian ini mencatat keputusan implementasi yang memperjelas atau menyimpang dari PRD tanpa mengubah isi `docs/PRD.md`. PRD tetap menjadi sumber kebutuhan awal.

1. **Tidak ada perubahan kebutuhan PRD.** Seluruh catatan di bawah ini adalah hasil sinkronisasi implementasi, bukan penggantian ruang lingkup.
2. **Kategori MoneyNote** ditampilkan sebagai `Mobile App Development` di `js/projects.js`, sedangkan PRD menulis `Mobile Application Development`. Perbedaan ini hanya label tampilan.
3. **Teknologi MoneyNote** mencantumkan Flutter, Dart, SQLite, sqflite, intl, dan fl_chart. PRD menyebut "library pendukung"; rincian library dicatat dari data proyek yang tersedia.
4. **Aset MoneyNote** berupa lima screenshot asli di `assets/images/moneynote/` dan tautan GitHub `https://github.com/nailagnovitasari-dotcom/MoneyNote` sudah terintegrasi. Tidak ada demo URL yang dibuat.
5. **BANTENLY** terintegrasi sebagai `Completed — Academic Project` dengan tools Figma dan AI-assisted design workflow. Tautan prototipe Figma tetap dipertahankan, dan tiga screenshot asli (homepage, explore places, place detail) tampil dalam galeri showcase responsif. BANTENLY tetap diposisikan sebagai prototipe desain, bukan website fungsional dengan backend atau database.
6. **Diskominfo** tetap berstatus `Completed / Internship Project` sebagai proyek unggulan dengan tautan GitHub yang tidak diubah. Empat screenshot asli (homepage, news, alumni, kontak) tampil dalam galeri lebar responsif. Teknologi mengikuti repository saat ini sebagai aplikasi native PHP, bukan Laravel. Fitur dicatat sebagai fitur repository, bukan klaim implementasi pribadi atas semuanya; konteks kolaborasi, serah terima, dan kelanjutan oleh intern lain tetap dipertahankan.
7. **Campify** kini terintegrasi sebagai `Academic Project` dengan enam screenshot asli dan informasi teknologi dari data proyek yang tersedia. Campify tidak menampilkan Live Demo atau GitHub karena aplikasi lokal tidak dapat diakses dan repository sumber tidak tersedia. **Personal Task Manager** dan **Expense Tracker Website** tetap `Planned`.
8. **Fitur yang belum tersedia:** CV PDF, tautan kontak aktif, dan foto profil. Fitur-fitur ini tidak ditandai selesai.
9. **Back to top** tersedia sebagai tautan footer dengan smooth scroll, tetapi perilaku floating/fade sesuai DESIGN-SYSTEM belum diterapkan.
10. **GitHub Pages** belum aktif dan alamat publik belum tersedia.

# 5. Catatan Penutup Rencana

Milestone boleh berjalan bertahap, tetapi kriteria selesai tidak boleh dilompati. Jika ada perubahan kebutuhan, perbarui PRD terlebih dahulu, lalu sesuaikan Design System dan Project Plan agar ketiganya tetap selaras.

**Pembaruan status (berdasarkan sinkronisasi dokumentasi):** M2 dan M3 selesai. M1, M4, M5, M6, M7, M8, dan M11 berjalan sebagian. M9 dan M10 belum dikerjakan. Item yang membutuhkan konfirmasi pengguna (kontak, CV, aset/screenshot, detail proyek, deployment) tetap tidak ditandai selesai.
