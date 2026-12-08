# Happy Birthday, Ayuk!

Website kejutan ulang tahun interaktif berbasis web dengan konsep digital scrapbook minimalis, dibuat mobile-first agar nyaman dibuka langsung dari tautan WhatsApp di smartphone.

## Fitur Utama

- **5 Scene Interaktif**:
  1. **Secret Envelope**: Amplop 3D dusty rose dengan segel lilin bunga, pita dekoratif, dan animasi membuka surat.
  2. **Happy Birthday**: Heading typewriter, bingkai polaroid foto Ayuk dengan ornamen bunga, dan ucapan pembuka dengan opsi *Tampilkan Semua*.
  3. **A Little Reminder**: Surat digital bertekstur kertas cream dengan animasi fade-in bertahap per paragraf saat di-scroll, kalimat motivasi typewriter dengan aksen glow lembut, dan tanda tangan tulisan tangan.
  4. **Make a Wish**: Ilustrasi kue ulang tahun SVG dengan 3 lilin menyala yang dapat ditiup, animasi asap lembut, efek confetti dari dua sisi layar, dan pesan harapan.
  5. **Final Message**: Pesan penutup minimalis dengan tombol *Buka Ulang Kejutan* untuk mengulang seluruh pengalaman dari awal.
- **Kontrol Musik & Animasi**: Tombol putar/jeda musik latar di pojok kanan atas serta tombol jeda/lanjutkan animasi latar (mendukung `prefers-reduced-motion`).
- **Mobile-First & Aksesibel**: Dioptimalkan untuk layar 320px hingga 430px (`100dvh`, `safe-area-inset`, tanpa horizontal overflow, area sentuh minimal 44px, kontras WCAG AA, dan navigasi keyboard penuh).

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:5173` di browser.

Untuk membangun versi produksi:

```bash
npm run build
npm run preview
```

## Cara Mengganti Foto, Musik, dan Ucapan

### 1. Mengganti Foto Ayuk
Ganti file foto lokal di:
```text
public/images/ayuk.jpg
```
Tips:
- Gunakan foto berorientasi portrait (rasio 3:4 atau 4:5) agar proporsional di dalam bingkai polaroid.
- Posisi crop diatur ke `object-[50%_18%]` di `src/components/Scene02HappyBirthday.tsx` agar wajah tidak terpotong.
- Jika file foto dihapus atau belum tersedia, bingkai otomatis menampilkan fallback dekoratif tanpa error.

### 2. Menambahkan atau Mengganti Musik Latar
Letakkan file audio soft piano instrumental di:
```text
public/music/birthday.mp3
```
Tips:
- Gunakan file MP3 ringan (128–192 kbps) agar cepat dimuat di jaringan seluler.
- Musik diputar otomatis dari event sentuhan pertama saat amplop dibuka, berulang (loop), dengan volume awal 30% dan efek fade-in pada browser yang mendukung.
- Jika file `birthday.mp3` belum ditambahkan, website tetap berjalan normal dan tombol musik otomatis menampilkan status nonaktif.

### 3. Mengubah Teks Ucapan, Nama, Tanggal, atau Pengaturan Animasi
Semua konten terpusat di satu file:
```text
src/config/birthday.ts
```
Ubah nilai `recipientName`, `senderName`, `signature`, `dateEn`, `dateId`, `assets`, `audio`, `animation`, atau isi teks setiap scene (`scene01` hingga `scene05`) sesuai kebutuhan.

## Deploy ke Vercel

### Cara 1: Melalui GitHub + Vercel Dashboard
1. Push repository project ini ke GitHub.
2. Masuk ke [vercel.com](https://vercel.com) lalu pilih **Add New Project**.
3. Import repository Anda. Vercel otomatis mendeteksi **Vite**:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Klik **Deploy**. Setelah selesai, bagikan tautan Vercel ke WhatsApp.

### Cara 2: Melalui Vercel CLI
```bash
npm install -g vercel
vercel --prod
```
