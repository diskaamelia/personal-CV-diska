# Personal Portfolio & Digital CV — Diska Amelia

Website **Personal Portfolio & Digital CV** bergaya **Bold Green Editorial — Playful Creative Portfolio** untuk **Diska Amelia**, mahasiswa Teknik Telekomunikasi dengan fokus pada **Networking & Telecommunications**, **RF Engineering**, **Internet of Things**, dan **Web Development**.

---

## 1. Deskripsi Website

Website single-page portfolio interaktif yang memadukan estetika editorial modern, tipografi tegas, kolase foto polaroid, ornamen grafis pixelated, marquee berjalan, serta animasi scroll dan micro-interactions yang halus. Seluruh konten disusun berdasarkan dokumen asli, sertifikat resmi, dan dokumentasi lapangan yang tersedia.

## 2. Tujuan Website

- Memperkenalkan identitas, profil pribadi, serta karakter profesional **Diska Amelia**.
- Menampilkan riwayat pendidikan secara runtut (**SMK Negeri 1 Pati** & **Politeknik Negeri Semarang**).
- Memperlihatkan kompetensi teknis di bidang Networking, RF Engineering (bersertifikat BNSP), IoT, Web Development, serta Soft Skills.
- Memaparkan pengalaman magang di bidang instalasi dan pemeliharaan jaringan **FTTH (Fiber To The Home)**.
- Memamerkan 3 proyek pilihan beserta detail konsep, proses, teknologi, dan dokumentasi.
- Menyediakan galeri sertifikat resmi (**CCNA Series** & **RF Engineer LSP Telekomunikasi**) yang dapat dilihat langsung dan diperbesar.
- Menyediakan jalur kontak profesional serta fitur unduh CV dalam format PDF.

## 3. Teknologi yang Digunakan

- **React 19** + **Vite 6**
- **HTML5**, **CSS3** (CSS Variables, Editorial Grid, Responsive Layout) & **JavaScript (ES2023+)**
- **GSAP** + **GSAP ScrollTrigger** (Animasi pembukaan hero, scroll reveal, stagger proyek, animasi gelombang RF, dan marquee)
- **Lenis** (Smooth scrolling terintegrasi dengan GSAP ticker & ScrollTrigger)
- **Motion for React (`motion`)** (Transisi modal dengan `AnimatePresence`, hover/tap interaksi, dan drawer navigasi mobile)
- **PDF.js (`pdfjs-dist`)** (Rendering langsung halaman sertifikat PDF pada galeri & modal viewer dengan kontrol zoom dan navigasi halaman)
- **Lucide React** (Ikon antarmuka)

## 4. Fitur Utama

1. **Sticky Lavender Navbar & Mobile Motion Drawer** dengan indikator section aktif dan underline animasi saat hover.
2. **Hero Formal Portrait** menampilkan satu foto formal Diska Amelia berlatar merah dalam bingkai editorial, ornamen pixelated geometric blocks, dan tombol **Explore My Profile** serta **Download CV** (`CV_Diska_Amelia.pdf`).
3. **About Me & Marquee Stack** menampilkan profil ringkas, ketertarikan bidang teknologi, dan karakter personal.
4. **Education Timeline** dengan animasi ScrollTrigger untuk **SMKN 1 Pati (2020–2023 | Teknik Jaringan Komputer)** dan **Politeknik Negeri Semarang (D4 Teknik Telekomunikasi | Sarjana Terapan)**.
5. **Skills & Radio Frequency Engineering (RFE)** mencakup 5 kategori kemampuan, penjelasan ringkas RFE, daftar software terkait RFE (*Forsk Atoll, Google Earth Pro, TEMS Investigation, MapInfo Professional, Nemo Outdoor, Microsoft Excel*), serta modal **EXPLORE RF SKILLS** berisi 14 unit kompetensi SKKNI BNSP.
6. **Experience (3 Kategori)** menampilkan pengalaman magang di **PT Mega Data Perkasa (Perkasa Networks)**, **Praktikum & Praktik Teknik** (termasuk perancangan antena mikrostrip, IoT, Cisco, MikroTik, dan fiber optik), serta **Broadcasting & Media** (*Camera Person — Talkshow Edukatif* dan *Reporter & Interviewer — Proyek Broadcasting*).
7. **Selected Works (3 Proyek Utama)** dengan asymmetric grid dan **Project Modal** interaktif:
   - *IoT Patient Health Monitoring System*
   - *Website Pencatatan Meteran Air (Water Management System)* — Tugas Besar Semester 4
   - *Fiber Optic Network Installation*
8. **Certificates & Achievements Gallery** dengan pratinjau langsung dokumen PDF asli dan **Certificate Modal** (zoom in/out, navigasi multi-halaman, buka/unduh PDF).
9. **Contact & Editorial Footer** dengan tautan kontak profesional dan dukungan `prefers-reduced-motion` serta custom cursor khusus perangkat desktop.

## 5. Struktur Folder

```text
e:\personal cv diska\
├── public/
│   ├── certificates/                # File PDF sertifikat asli untuk akses publik & viewer
│   ├── CV_Diska_Amelia.pdf          # Dokumen CV siap unduh
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   ├── certificates/            # Arsip sertifikat sumber
│   │   └── images/                  # Foto profil dan dokumentasi asli FTTH
│   ├── components/
│   │   ├── About.jsx
│   │   ├── CertificateModal.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── DecorativeElements.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── MagneticButton.jsx
│   │   ├── Navbar.jsx
│   │   ├── PdfPageCanvas.jsx
│   │   ├── ProjectModal.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectVisual.jsx
│   │   ├── RFSkills.jsx
│   │   └── Skills.jsx
│   ├── data/
│   │   └── portfolioData.js         # Pusat data & placeholder yang mudah disesuaikan
│   ├── hooks/
│   │   ├── useLenisGsap.js
│   │   └── useReducedMotion.js
│   ├── styles/
│   │   ├── animations.css
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## 6. Cara Instalasi Dependencies

Pastikan **Node.js** (disarankan v18+) dan **npm** sudah terpasang di komputer Anda, lalu jalankan perintah berikut pada direktori proyek:

```bash
npm install
```

## 7. Cara Menjalankan Website Secara Lokal

Jalankan development server Vite:

```bash
npm run dev
```

Setelah berjalan, buka URL lokal yang tampil di terminal (umumnya `http://localhost:5173`).

## 8. Cara Melakukan Production Build

Untuk membangun bundel statis siap produksi ke folder `dist/`:

```bash
npm run build
```

Untuk meninjau hasil build produksi secara lokal sebelum deployment:

```bash
npm run preview
```

## 9. Panduan Deployment ke Vercel

1. Push repository proyek ini ke akun **GitHub** Anda (pastikan tidak menyertakan file rahasia, API key, atau `.env` sensitif).
2. Masuk ke dashboard **Vercel** ([https://vercel.com](https://vercel.com)) dan pilih **Add New Project**.
3. Import repository GitHub proyek ini.
4. Pastikan pengaturan build terdeteksi otomatis sebagai **Vite**:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Klik **Deploy** dan tunggu hingga proses build selesai serta domain Vercel aktif.

---

> **Catatan Kustomisasi Data:** Seluruh data profil, tautan media sosial (LinkedIn, GitHub, Instagram), keterangan periode magang, maupun program studi dapat diperbarui dengan mudah pada file `src/data/portfolioData.js`.
