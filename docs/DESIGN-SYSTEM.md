# DESIGN SYSTEM — Naila. Creative Developer Portfolio

**Versi:** 1.0  
**Status:** Siap diimplementasi  
**Sumber:** `docs/PRD.md` versi 1.0  
**Berlaku untuk:** seluruh halaman dan komponen website portfolio Naila.

---

# 1. Tujuan dan Karakter Visual

Design system ini menerjemahkan PRD menjadi keputusan visual yang konkret dan konsisten. Website tidak memakai pola portofolio mahasiswa yang generik. Identitas visual dibangun dari tipografi besar, komposisi editorial, ruang kosong yang disengaja, serta warna hangat yang tetap profesional.

## 1.1 Karakter visual

| Karakter | Terjemahan visual |
|---|---|
| Friendly | Warna cream hangat, sudut membulat pada tombol dan badge, bahasa visual yang tidak kaku. |
| Creative | Tipografi display dominan, penomoran proyek, aksen garis dan highlight lime, komposisi asimetris. |
| Professional | Grid yang rapi, kontras tinggi, hierarki jelas, tidak ada dekorasi berlebihan. |
| Curious | Label eksplorasi seperti "Currently Learning", animasi halus, dan variasi status proyek yang jujur. |

## 1.2 Keputusan utama

1. **Editorial, bukan dashboard.** Heading besar menjadi elemen utama; kartu dan badge mendukung, bukan mendominasi.
2. **Proyek adalah pusat perhatian.** Project 01 ditampilkan sebagai feature story, bukan kartu biasa.
3. **Satu aksen hangat, satu aksen segar.** Terracotta untuk ajakan bertindak, Soft Lime untuk highlight dan konfirmasi.
4. **Warna tidak menyampaikan status sendirian.** Setiap status tetap memiliki teks.
5. **Gerak mendukung makna.** Animasi hanya untuk memberi umpan balik dan fokus, bukan dekorasi terus-menerus.

---

# 2. Color Palette

Palet hanya memakai empat warna utama dari PRD. Turunan visual berupa opasitas dari warna yang sama, bukan warna baru.

| Peran | Nama | Hex | Fungsi |
|---|---|---|---|
| `color-bg` | Warm Cream | `#F5F1E8` | Latar utama mode terang, latar kartu, latar navbar. |
| `color-ink` | Deep Navy | `#17212B` | Teks utama, garis, ikon, latar footer, teks di atas Terracotta dan Soft Lime. |
| `color-accent` | Soft Lime | `#C5D7A5` | Highlight kata, isi badge selesai, hover sekunder, aksen dark mode. |
| `color-cta` | Terracotta | `#E58B65` | Tombol primer, titik brand, penanda dekoratif, garis aksen section. |

## 2.1 Turunan yang diizinkan

| Token | Mode terang | Mode gelap | Catatan |
|---|---|---|---|
| `color-surface` | Warm Cream 100% | Deep Navy 100% | Kartu memakai latar yang sama dengan halaman; dibedakan oleh border. |
| `color-text-muted` | Deep Navy 72% | Warm Cream 72% | Untuk deskripsi, label, dan meta teks. |
| `color-border` | Deep Navy 14% | Warm Cream 18% | Border kartu, input, dan pembagi. |
| `color-border-strong` | Deep Navy 32% | Warm Cream 36% | Border aktif, dashed badge, dan pembagi penting. |
| `color-overlay` | Deep Navy 8% | Warm Cream 8% | Overlay hover pada tombol primer. |
| `color-focus` | Deep Navy | Warm Cream | Focus ring; selalu kontras dengan latar sekitar. |

## 2.2 Aturan penggunaan warna

- **Deep Navy di atas Warm Cream** adalah pasangan teks default.
- **Warm Cream di atas Deep Navy** adalah pasangan teks default dark mode dan footer.
- **Soft Lime tidak boleh dipakai sebagai teks di atas Warm Cream.** Kontrasnya hanya 1.37:1. Pakai sebagai area isi dengan teks Deep Navy, atau sebagai garis dekoratif yang menemani teks Navy.
- **Terracotta tidak boleh dipakai sebagai teks di atas Warm Cream.** Kontrasnya hanya 2.27:1. Pakai sebagai isi tombol dengan teks Deep Navy, atau sebagai aksen non-utama.
- **Jangan memakai putih murni sebagai teks di atas Terracotta.** Kontrasnya 2.56:1. Teks tombol primer tetap Deep Navy.
- Maksimal dua warna aksen kuat dalam satu layar: Terracotta untuk CTA dan Soft Lime untuk highlight/status.

---

# 3. Typography

## 3.1 Pemilihan font

| Peran | Font | Fallback | Karakter |
|---|---|---|---|
| Heading & brand | **Space Grotesk** | system sans-serif | Tegas, modern, sedikit teknis, cocok untuk identitas developer. |
| Body | **DM Sans** | system sans-serif | Ramah, bersih, nyaman untuk paragraf panjang. |
| Meta & label | **IBM Plex Mono** | monospace | Memberi kesan developer tanpa terlihat berat. |

## 3.2 Peran tipografi

| Elemen | Font | Ukuran desktop | Ukuran mobile | Weight | Line height | Letter spacing |
|---|---|---|---|---|---|---|
| Hero display | Space Grotesk | 5.5rem–7.5rem | 3.25rem–4.5rem | 700 | 0.92 | -0.055em |
| Section title (h2) | Space Grotesk | 3rem–4rem | 2.125rem–2.75rem | 700 | 1.02 | -0.04em |
| Card title (h3) | Space Grotesk | 1.5rem–1.75rem | 1.375rem | 600 | 1.2 | -0.02em |
| Subtitle (h4) | Space Grotesk | 1.125rem | 1.0625rem | 600 | 1.3 | -0.01em |
| Lead paragraph | DM Sans | 1.125rem | 1.0625rem | 400 | 1.7 | 0 |
| Body paragraph | DM Sans | 1rem | 1rem | 400 | 1.65 | 0 |
| Small text | DM Sans | 0.875rem | 0.875rem | 500 | 1.5 | 0 |
| Eyebrow / meta | IBM Plex Mono | 0.75rem | 0.6875rem | 600 | 1.4 | 0.16em, uppercase |
| Button label | DM Sans | 0.9375rem | 0.9375rem | 600 | 1 | 0.01em |

## 3.3 Aturan tipografi

- Hero dan section title memakai **hanya huruf pertama kapital** untuk kata biasa; nama proper tetap kapital sesuai ejaan.
- Panjang baris paragraf maksimal **62 karakter**. Judul hero maksimal **14 karakter per baris** agar tetap editorial.
- Jangan memakai tekstur, gradient teks, atau outline tipografi pada heading. Karakter dibentuk dari ukuran, spacing, dan warna.
- Satu kata penting di hero boleh mendapat highlight Soft Lime dengan teks Deep Navy. Maksimal satu highlight per layar.
- Label mono dipakai untuk: eyebrow section, nomor proyek, kategori, status, teknologi, dan copyright.

---

# 4. Aturan Ukuran, Ketebalan, dan Line Height

## 4.1 Skala font

Gunakan skala berikut tanpa ukuran acak:

`0.6875rem · 0.75rem · 0.875rem · 0.9375rem · 1rem · 1.0625rem · 1.125rem · 1.375rem · 1.5rem · 1.75rem · 2.125rem · 2.75rem · 3rem · 4rem · 5.5rem · 7.5rem`

## 4.2 Ketebalan

| Weight | Pemakaian |
|---|---|
| 400 | Paragraf dan deskripsi. |
| 500 | Small text, label mono non-utama. |
| 600 | Tombol, subtitle, card title, eyebrow. |
| 700 | Hero display, section title, brand. |

## 4.3 Line height

| Jenis teks | Line height |
|---|---|
| Display dan heading besar | 0.92–1.05 |
| Judul kartu | 1.2 |
| Paragraf pendek | 1.6 |
| Paragraf panjang | 1.65–1.7 |
| Label mono | 1.4 |

## 4.4 Paragraf

- Jarak antar paragraf: **16px**.
- Jarak antara eyebrow dan judul: **12px**.
- Jarak antara judul dan paragraf pertama: **24px**.
- Jangan memakai `text-align: justify`; gunakan rata kiri.

---

# 5. Layout, Grid, Container, dan Spacing

## 5.1 Container

| Breakpoint | Container maksimal | Padding samping |
|---|---|---|
| Mobile `<768px` | 100% | 20px |
| Tablet `768–1023px` | 100% | 32px |
| Desktop `>=1024px` | 1200px | 56px |
| Wide `>=1440px` | 1200px, tetap terpusat | 56px |

## 5.2 Grid

- Grid utama memakai **12 kolom** pada tablet dan desktop.
- Mobile memakai **1 kolom penuh**; tidak ada dua kartu bersampingan.
- Gutter: **16px** di mobile, **24px** di tablet/desktop.
- Section header memakai 8 kolom pertama, menyisakan ruang kosong di kanan sebagai ciri editorial.
- Konten teks penting tidak boleh melebihi **8 dari 12 kolom**.

## 5.3 Komposisi per section

| Section | Desktop | Tablet | Mobile |
|---|---|---|---|
| Hero | Teks 7 kolom, foto 5 kolom | Teks 8 kolom, foto 4 kolom | Teks penuh, lalu foto penuh |
| About | Foto 5 kolom, teks 7 kolom | Foto 4 kolom, teks 8 kolom | Foto penuh, lalu teks penuh |
| Skills | Empat grup kategori dalam 2 baris | Empat grup dalam 2 baris | Empat grup bertumpuk |
| Projects | Feature 12 kolom dengan bagian dalam 7/5; empat kartu berikutnya 6/6 | Feature bertumpuk; kartu 6/6 | Semua kartu 12/12 |
| Contact | Dua kolom: pesan 5, tautan 7 | Dua kolom: 4/8 | Satu kolom |

## 5.4 Spacing scale

Gunakan hanya nilai ini:

`4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 88 · 120 · 160`

| Konteks | Desktop | Tablet | Mobile |
|---|---|---|---|
| Section padding atas-bawah | 120px | 88px | 64px |
| Jarak antar kartu | 24px | 24px | 20px |
| Jarak card inner | 24px | 24px | 20px |
| Jarak navbar ke konten | 72px | 72px | 64px |
| Jarak section title ke grid | 48px | 40px | 32px |

## 5.5 Garis editorial

- Pembagi section: garis 1px `color-border`, panjang maksimal 1200px.
- Garis aksen sebelum eyebrow: 32px × 2px Terracotta di mode terang, 32px × 2px Soft Lime di mode gelap.
- Penomoran section memakai mono, misalnya `01 / ABOUT`, ditempatkan 24px sebelum eyebrow.

---

# 6. Gaya Komponen

## 6.1 Navbar

| Properti | Keputusan |
|---|---|
| Posisi | Sticky di atas, tinggi 72px desktop dan 64px mobile. |
| Latar | Warm Cream 94% dengan blur ringan di mode terang; Deep Navy 94% di mode gelap. |
| Border bawah | 1px `color-border`. |
| Brand | Space Grotesk 1.25rem, weight 700. Titik setelah "Naila" berwarna Terracotta di terang dan Soft Lime di gelap. |
| Menu desktop | Lima tautan mono 0.8125rem, uppercase, jarak 32px. |
| Menu aktif | Teks Deep Navy/Warm Cream + garis bawah 2px Terracotta/Soft Lime. |
| Menu mobile | Tombol hamburger 44×44px; panel membuka penuh dengan latar Warm Cream/Deep Navy dan border bawah. |
| Theme toggle | Ikon 44×44px dengan label tersembunyi secara visual; status dinyatakan lewat `aria-pressed`. |

Aturan tambahan:

- Saat pengguna menggulir, navbar tetap terlihat dan diberi bayangan tipis 0 8px 24px Deep Navy 8% hanya di mode terang.
- Ukuran area klik minimum semua item navbar: **44×44px**.
- Jangan memakai dropdown bertingkat.

## 6.2 Button

| Varian | Gaya | Teks | Pemakaian |
|---|---|---|---|
| Primary | Isi Terracotta, radius pill, padding 14px 24px, bayangan 0 8px 20px Deep Navy 10% | Deep Navy, 0.9375rem, 600 | Explore My Work, Download CV, Contact Me |
| Secondary | Transparan, border 1.5px Deep Navy/Warm Cream, radius pill, padding 14px 24px | Deep Navy/Warm Cream | View Details, aksi alternatif |
| Text link | Garis bawah 1px Deep Navy/Warm Cream, offset 6px | Deep Navy/Warm Cream | "Lihat source code", navigasi ringan |
| Icon button | Lingkaran 44×44px, border `color-border` | Ikon Deep Navy/Warm Cream | Theme toggle, back to top |

Aturan:

- Primary button tidak memakai teks putih.
- Hover primary menambah overlay Deep Navy 8% dan naik 2px.
- Hover secondary mengisi Soft Lime dengan teks Deep Navy.
- Semua button memakai radius pill; kartu dan badge tidak mengikuti radius penuh ini.

## 6.3 Project card

| Elemen | Keputusan |
|---|---|
| Latar | Warm Cream/Deep Navy, sama dengan halaman. |
| Border | 1px `color-border`, radius 8px. |
| Gambar | Aspect ratio 4:3 untuk kartu biasa, 16:10 untuk feature; `object-fit: cover`. |
| Padding konten | 24px desktop, 20px mobile. |
| Struktur | Nomor + kategori (mono) → judul (h3) → deskripsi → badge teknologi → status → action link. |
| Judul | Space Grotesk 1.5rem–1.75rem, 600. |
| Deskripsi | DM Sans 0.9375rem, line height 1.6, maksimal 3 baris. |
| Action link | Teks Navy/Cream + panah; panah bergeser 4px saat hover. |
| Feature card | Project 01 penuh 12 kolom; gambar 7 kolom, konten 5 kolom pada desktop. |

Aturan khusus proyek:

- Status ditulis eksplisit: `Completed`, `Planned`, atau `In Progress`.
- Proyek Planned tidak boleh menampilkan tombol "View Live" yang tidak berfungsi.
- Jika source code belum tersedia, tombol dihilangkan, bukan dinonaktifkan sebagai dekorasi.
- Gambar proyek wajib memiliki teks alternatif yang menjelaskan hasil pekerjaan, bukan nama file.

## 6.4 Badge

| Jenis | Gaya | Teks |
|---|---|---|
| Teknologi | Pill, padding 6px 12px, border 1px Navy 24%, latar transparan | Mono 0.75rem, 500, Deep Navy/Warm Cream |
| Status Completed | Isi Soft Lime, tanpa border | Deep Navy, mono 0.75rem, 600 |
| Status Planned | Border dashed 1px Navy 32%, latar transparan, titik Terracotta 6px | Deep Navy 72%, mono |
| Status In Progress | Border solid 1px Navy 24%, titik Terracotta | Deep Navy, mono |
| "Currently Learning" | Border dashed 1px Navy 24%, latar transparan | Deep Navy 72%, mono |

Badge teknologi bersifat non-interaktif. Jika badge dijadikan filter, ia harus berubah menjadi button dan mengikuti aturan focus/active di bagian 7.

## 6.5 Form

Form bukan kebutuhan kontak utama PRD; spesifikasi ini hanya dipakai jika input ditambahkan di masa depan.

| Elemen | Keputusan |
|---|---|
| Label | DM Sans 0.875rem, 600, Deep Navy/Warm Cream, jarak 8px ke input. |
| Input | Tinggi 48px, latar transparan, border 1px `color-border`, radius 4px, padding 12px 14px. |
| Placeholder | Deep Navy 48% di terang; Warm Cream 48% di gelap. |
| Focus | Border berubah ke `color-focus`, ditambah ring 3px `color-accent` di gelap atau ring 2px Navy di terang. |
| Error | Garis kiri 3px Terracotta + pesan teks Deep Navy/Warm Cream. Warna saja tidak boleh menjadi satu-satunya penanda error. |
| Disabled | Latar Deep Navy 6%, teks 45%, tidak menerima klik, ditandai `aria-disabled`. |
| Submit | Memakai primary button. |

## 6.6 Footer

| Properti | Keputusan |
|---|---|
| Latar | Deep Navy di kedua mode. |
| Teks | Warm Cream. |
| Padding | 96px desktop, 64px mobile. |
| Border atas | 1px Warm Cream 18%. |
| Kolom | Brand 4 kolom, navigasi 4 kolom, sosial 4 kolom pada desktop; bertumpuk di mobile. |
| Brand | Space Grotesk 1.5rem, 700; titik memakai Soft Lime. |
| Copyright | Mono 0.75rem, Warm Cream 70%. |
| Back to top | Pill berborder Warm Cream; hover isi Soft Lime dengan teks Deep Navy. |

Footer selalu gelap agar menjadi penutup visual yang kuat dan memisahkan halaman dari latar terang.

---

# 7. Aturan Hover, Focus, Active, dan Disabled

| State | Aturan umum | Primary button | Project card | Link/nav |
|---|---|---|---|---|
| Default | Stabil, tanpa dekorasi tersembunyi. | Terracotta + teks Navy. | Border `color-border`, bayangan ringan di terang. | Teks Navy/Cream, underline tipis. |
| Hover | Durasi 160–240ms; ubah maksimal dua properti. Overlay Navy 8%, naik 2px, bayangan sedikit lebih kuat. | Overlay Navy 8%, naik 2px, bayangan 0 12px 28px Navy 14%. | Naik 6px, border Navy/Cream penuh, gambar scale 1.03, panah geser 4px. | Warna tetap Navy/Cream; garis bawah menebal 2px atau berubah ke Terracotta/Soft Lime sebagai dekorasi. |
| Focus | Wajib terlihat. Ring 3px Deep Navy di terang, Warm Cream di gelap, offset 3px. Jangan menghapus indikator fokus tanpa pengganti. | Ring mengikuti bentuk pill. | Ring mengikuti radius 8px saat kartu menerima fokus keyboard. | Ring mengikuti area klik 44×44px. |
| Active | Durasi 100–120ms, respons cepat. | Tekan turun 0px, overlay Navy 14%. | Scale 0.99. | Garis bawah tetap terlihat. |
| Disabled | Tidak menerima pointer, tidak masuk tab urutan bila memungkinkan, tetap diberi `aria-disabled` bila perlu dibaca pembaca layar. | Opacity 45%, tanpa bayangan. | Tidak dipakai untuk proyek; kartu tidak boleh palsu. | Tautan mati harus dihapus, bukan dibiarkan sebagai dekorasi. |

Aturan tambahan:

- Hover tidak boleh menjadi satu-satunya cara membaca informasi. Status dan aksi selalu tersedia dalam teks.
- Di perangkat sentuh, efek hover tidak diandalkan; gunakan state active dan fokus yang jelas.
- Transisi warna tema tidak boleh mengubah ukuran elemen.

---

# 8. Dark Mode dan Light Mode

## 8.1 Mode default

- Mode awal mengikuti preferensi sistem.
- Jika tidak ada preferensi, pakai **light mode**.
- Pilihan pengguna disimpan dan diterapkan sebelum halaman tampil agar tidak terjadi kilat warna.
- Theme toggle memakai ikon matahari/bulan dengan label yang menyatakan tujuan, bukan status saat ini.

## 8.2 Pemetaan token

| Token | Light mode | Dark mode |
|---|---|---|
| `color-bg` | `#F5F1E8` | `#17212B` |
| `color-surface` | `#F5F1E8` | `#17212B` |
| `color-text` | `#17212B` | `#F5F1E8` |
| `color-text-muted` | Deep Navy 72% | Warm Cream 72% |
| `color-border` | Deep Navy 14% | Warm Cream 18% |
| `color-accent` | `#C5D7A5` | `#C5D7A5` |
| `color-cta` | `#E58B65` | `#E58B65` |
| `color-cta-text` | `#17212B` | `#17212B` |
| `color-focus` | `#17212B` | `#F5F1E8` |
| `color-footer-bg` | `#17212B` | `#17212B` |
| Garis aksen section | Terracotta | Soft Lime |
| Titik brand | Terracotta | Soft Lime |

## 8.3 Perilaku khusus

- Card, navbar, dan input tidak mengubah warna dasar saat tema berganti; yang berubah adalah teks, border, dan overlay.
- Soft Lime lebih sering dipakai di dark mode sebagai pengganti peran Terracotta pada garis dan underline.
- Terracotta tetap dipakai sebagai tombol primer di dua mode karena kontrasnya aman dengan teks Deep Navy.
- Transisi pergantian tema: **200ms ease-in-out** hanya untuk warna dan border.
- Jika reduced-motion aktif, pergantian tema langsung tanpa transisi.

---

# 9. Responsive Design

## 9.1 Breakpoint

| Kategori | Rentang | Perilaku utama |
|---|---|---|
| Desktop | `>=1024px` | Grid 12 kolom, navbar horizontal, hero 7/5, project feature 7/5. |
| Tablet | `768–1023px` | Grid 12 kolom, hamburger mulai dipakai, hero 8/4, feature bertumpuk. |
| Mobile | `<768px` | Satu kolom, hamburger, tombol penuh, tidak ada card bersampingan. |
| Small mobile | `<360px` | Padding 16px, ukuran hero minimum, label mono boleh dipendekkan, tidak boleh ada scroll horizontal. |

## 9.2 Penyesuaian komponen

| Komponen | Desktop | Tablet | Mobile |
|---|---|---|---|
| Navbar | Menu penuh + theme toggle | Hamburger + theme toggle | Hamburger + theme toggle |
| Hero | Dua kolom, foto di kanan | Dua kolom, foto lebih sempit | Foto di bawah teks |
| Button | Auto width | Auto width | Lebar penuh dalam satu baris |
| Project grid | Feature + 2×2 | Feature + 2×2 | Satu kolom |
| Badge | Satu baris | Boleh wrap | Wrap, jarak 8px |
| Contact | Dua kolom | Dua kolom | Satu kolom, tautan penuh |
| Footer | Tiga kolom | Dua kolom | Satu kolom |

## 9.3 Prioritas konten mobile

1. Nama dan professional title.
2. Tagline dan CTA.
3. Proyek unggulan.
4. Skills dan About.
5. Contact.

Elemen dekoratif seperti penomoran besar atau garis tambahan boleh disembunyikan di mobile bila bersaing dengan konten utama.

---

# 10. Animasi dan Transisi

## 10.1 Durasi dan easing

| Jenis | Durasi | Easing | Catatan |
|---|---|---|---|
| Micro feedback | 120ms | ease-out | Active state, checkbox, ikon kecil. |
| Standar | 240ms | ease-out | Hover kartu, button, tautan. |
| Reveal | 600ms | ease-out | Elemen masuk saat scroll. |
| Theme | 200ms | ease-in-out | Warna dan border saja. |

## 10.2 Animasi yang dipakai

| Animasi | Spesifikasi |
|---|---|
| Scroll reveal | Elemen mulai 16px lebih rendah dan opacity 0, lalu naik ke posisi akhir. Delay antar item 80ms. Animation hanya sekali per elemen. |
| Typing hero | Hanya untuk professional title. Kecepatan ketik 80ms per karakter, jeda 1600ms, hapus 40ms per karakter. Maksimal tiga frasa. |
| Caret | Garis 1px Terracotta di light, Soft Lime di dark; berkedip 1 detik dengan langkah diskrit. |
| Project card | Gambar scale 1.03, kartu naik 6px, panah geser 4px. |
| Back to top | Muncul setelah halaman digulir 400px, fade 200ms, posisi tetap kanan bawah 24px dari tepi. |
| Navbar | Border bawah dan bayangan muncul setelah halaman digulir 24px. |

Frasa typing yang disetujui:

1. `Aspiring Web Developer`
2. `Frontend Explorer`
3. `Lifelong Learner`

## 10.3 Reduced motion

Jika pengguna memilih reduced motion:

- Animasi typing dimatikan; tampilkan teks akhir `Aspiring Web Developer`.
- Scroll reveal langsung menampilkan elemen tanpa perpindahan.
- Tidak ada parallax, custom cursor, atau loading animation.
- Caret tidak berkedip.
- Transisi hover dibatasi maksimal 1ms atau dinonaktifkan; perubahan warna tetap bisa terjadi agar umpan balik tidak hilang.
- Back to top tetap muncul, tetapi tanpa fade.

## 10.4 Batasan performa

- Hanya menganimasikan `transform` dan `opacity`.
- Jangan menganimasikan width, height, margin, atau filter blur pada elemen besar.
- Custom cursor dan loading animation tidak dipakai secara default karena manfaatnya kecil dibanding risiko performa dan kenyamanan.

---

# 11. Accessibility dan Kontras Warna

## 11.1 Rasio kontras palet

| Kombinasi | Rasio | Keputusan |
|---|---|---|
| Deep Navy di atas Warm Cream | 14.45:1 | Lolos AAA. Pasangan teks default light mode. |
| Warm Cream di atas Deep Navy | 14.45:1 | Lolos AAA. Pasangan teks default dark mode dan footer. |
| Deep Navy di atas Soft Lime | 10.58:1 | Lolos AAA. Dipakai untuk badge Completed dan hover secondary. |
| Soft Lime di atas Deep Navy | 10.58:1 | Lolos AAA. Dipakai sebagai teks aksen di dark mode. |
| Deep Navy di atas Terracotta | 6.37:1 | Lolos AA untuk teks normal dan AAA untuk teks besar. Teks tombol primer. |
| Terracotta di atas Warm Cream | 2.27:1 | Tidak lolos. Dilarang untuk teks dan focus ring di light mode. |
| Soft Lime di atas Warm Cream | 1.37:1 | Tidak lolos. Dilarang untuk teks dan focus ring di light mode. |
| Putih di atas Terracotta | 2.56:1 | Tidak lolos. Dilarang untuk teks tombol. |

## 11.2 Aturan aksesibilitas

- Target interaktif minimal **44×44px**.
- Urutan tab mengikuti urutan visual: brand → nav → theme toggle → CTA → konten → footer.
- Sediakan tautan skip ke konten utama sebelum navbar.
- Navbar aktif memakai penanda `aria-current`.
- Theme toggle memakai `aria-pressed`.
- Setiap gambar proyek dan foto profil memiliki alt yang bermakna.
- Status proyek tidak hanya berwarna; selalu ada teks `Completed`, `Planned`, atau `In Progress`.
- Error form tidak hanya berwarna; selalu ada pesan teks.
- Heading berurutan: satu `h1` di hero, `h2` per section, `h3` per kartu.
- Teks tautan menjelaskan tujuan, bukan "klik di sini".
- Fokus keyboard tidak boleh terpotong oleh overflow kartu.
- Reduced motion dihormati tanpa menghilangkan informasi.

---

# 12. Contoh Penerapan Visual

## 12.1 Hero

Latar Warm Cream. Di kiri atas, label mono `ASPIRING WEB DEVELOPER` dengan garis Terracotta 32px di sebelahnya. Judul utama memakai Space Grotesk 7.5rem, teks Deep Navy, dengan satu kata seperti `ideas` diberi blok Soft Lime dan teks Deep Navy. Di bawahnya, tagline "Building ideas into digital experiences." memakai DM Sans 1.125rem, warna Deep Navy 72%, maksimal dua baris.

Tombol `Explore My Work` memakai Terracotta berisi dengan teks Deep Navy. Tombol `Download CV` memakai border Navy dan teks Navy. Foto profil di kolom kanan memakai radius 8px, border Navy 14%, dan bayangan tipis. Penomoran `01 / 05` di dekat foto memakai mono 0.75rem.

## 12.2 Section heading

Setiap section diawali nomor mono, garis aksen 32px, lalu eyebrow uppercase. Judul section memakai ukuran 4rem di desktop, 2.75rem di mobile, dengan maksimal 14 karakter per baris. Paragraf pembuka dibatasi 62 karakter per baris dan ditempatkan di 8 kolom pertama.

## 12.3 Project feature

Project 01 memakai kartu penuh lebar container. Bagian gambar mengambil 7 kolom dengan rasio 16:10. Bagian konten mengambil 5 kolom dengan padding 32px. Di atas judul ada mono `01 — WEB DEVELOPMENT`. Badge status `Completed` berisi Soft Lime dengan teks Deep Navy. Badge teknologi HTML, CSS, PHP memakai pill transparan berborder Navy 24%. Di bawah konten ada tautan `View project details` dengan panah yang bergeser 4px saat hover.

Empat proyek lain memakai kartu 6 kolom dengan gambar 4:3. Project 04 dan 05 memakai badge `Planned` dashed dan tidak menampilkan tombol live.

## 12.4 Skills

Skills dibagi menjadi empat blok: Programming Languages, Frameworks & Libraries, Database, dan Development Tools. Setiap blok dipisahkan garis 1px Navy 14%. Item teknologi memakai badge pill. Teknologi yang masih dipelajari memakai dashed border dan label `Currently Learning`; tidak ada persentase kemampuan.

## 12.5 Contact dan footer

Contact memakai latar Warm Cream dengan dua kolom. Kolom kiri berisi heading dan ajakan singkat. Kolom kanan berisi daftar tautan Email, WhatsApp, LinkedIn, GitHub, dan Instagram sebagai baris berborder bawah 1px Navy 14%, tinggi minimal 56px. Saat hover, panah pada baris bergeser 4px dan warna garis menjadi Navy penuh.

Footer memakai Deep Navy. Brand `Naila.` memakai titik Soft Lime. Navigasi singkat dan tautan sosial memakai mono Warm Cream 72%. Baris paling bawah berisi copyright dan tombol back to top berbentuk pill berborder Warm Cream.

---

# 13. Checklist Konsistensi

Sebelum komponen dianggap selesai, pastikan:

1. Warna berasal dari empat warna palet atau opasitasnya.
2. Teks memakai salah satu dari tiga font yang ditentukan.
3. Ukuran font berasal dari skala yang ditetapkan.
4. Spacing berasal dari skala spacing.
5. Radius kartu 8px; radius button dan badge pill.
6. Status proyek tertulis jelas dan jujur.
7. Focus ring terlihat di light dan dark mode.
8. Hover tidak mengubah informasi penting.
9. Reduced motion sudah dipertimbangkan.
10. Tidak ada tombol atau tautan yang hanya menjadi dekorasi.

---

**Design System versi 1.0 selesai.**
