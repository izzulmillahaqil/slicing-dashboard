# Bankku. — Financial Dashboard

Dashboard perbankan responsif yang dibangun menggunakan **Vue 3 (Composition API)** dan **Tailwind CSS v4**.

## Live Demo
- URL: *(isi link Vercel/Netlify setelah deploy)*

## Tech Stack
- **Framework:** Vue 3 + Vite
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide Vue Next
- **Charts:** Chart.js (`vue-chartjs`)

## Fitur Utama
- **Overview Dashboard:** My Cards, Recent Transactions, Weekly Activity Chart, Expense Statistics Chart, Quick Transfer, dan Balance History Chart.
- **Loans:** Ringkasan statistik pinjaman & tabel Active Loans dengan tombol aksi *Repay*.
- **Settings:** 3 tab interaktif (*Edit Profile*, *Preferences*, dan *Security*) lengkap dengan toggle switch.
- **Interaktivitas:** Real-time search/filter dengan *empty state*, *skeleton loading* saat perpindahan menu, dan sistem notifikasi *toast* global.
- **Responsif:** Mendukung tampilan Desktop, Tablet, hingga Mobile (dilengkapi *mobile sidebar drawer*).

## Cara Menjalankan di Lokal
```bash
# 1. Install dependencies
npm install

# 2. Jalankan development server
npm run dev

# 3. Build untuk production
npm run build