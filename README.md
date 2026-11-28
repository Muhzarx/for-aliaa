# 🌿 kebun kecil buat aliaa

kebun yang hidup, dari hafizz buat sayang tercinta, aliaa.
dimulai sejak **10 november 2025**.

## 🔗 live demo

**https://muhzarx.github.io/for-aliaa/**

buka di hp, nyalakan suaranya, lalu sentuh bijinya 🎧

## isi kebun

- 🌱 pembuka: biji yang tumbuh jadi tunas, lalu kebun senja muncul
- 🎵 musik latar youtube (tombol ♪ di pojok kanan atas untuk jeda)
- ✨ kunang-kunang yang mengikuti jari, kupu-kupu, kelopak berjatuhan, rumput bergoyang
- 🌷 6 kuncup yang mekar saat disentuh:
  - **detik kita**: hitungan tahun, bulan, hari, dan detik yang jalan terus
  - **kenapa sayang**: kartu alasan yang bisa dibalik
  - **kenangan**: timeline
  - **tebak hafizz**: kuis
  - **ikrar kecil**: sentuh untuk menyegel tiap janji
  - **titipan hati**: amplop yang dibuka, lalu surat tulisan tangan
- 🌱 sentuh tanah untuk menanam bunga, tiap bunga membawa satu doa
- 💐 setelah semua kuncup mekar, muncul buket penutup
- 📷 menu potret kita (muncul otomatis kalau `foto` di `CONFIG` diisi)

## deploy ke github pages

```bash
git init
git add .
git commit -m "kebun kecil buat aliaa"
git branch -M main
git remote add origin https://github.com/Muhzarx/for-aliaa.git
git push -u origin main
```

lalu di github: **settings → pages → deploy from a branch → `main` / `(root)` → save**.

> nama repo `for-aliaa` hanya contoh. kalau pakai nama lain, ganti link live demo di atas.

## ubah isi

semua teks, tanggal, id lagu, dan foto ada di bagian `CONFIG` paling atas `script.js`.

## struktur

```
index.html   → kerangka halaman
style.css    → tampilan kebun
script.js    → bunga, efek, interaksi + isi teks (CONFIG)
```

dibuat dengan 💗 oleh hafizz.
