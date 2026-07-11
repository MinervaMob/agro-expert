# AgroExpert - Sistem Pakar Diagnosis Penyakit Padi

AgroExpert adalah sebuah aplikasi web *Single-Page Application* (SPA) berbasis Sistem Pakar untuk mendiagnosis penyakit pada tanaman padi berdasarkan gejala fisik yang diobservasi oleh pengguna.

Aplikasi ini dibangun untuk memenuhi keperluan tugas/proyek akademik (Sistem Pakar) dengan menggunakan metode inferensi **Forward Chaining**.

## Fitur Utama

- **Antarmuka Modern & Premium**: Menggunakan desain *glassmorphism* dan mode gelap elegan dengan CSS murni (*Vanilla CSS*).
- **Client-Side Processing**: Berjalan sepenuhnya di *browser* menggunakan JavaScript (tidak memerlukan server/backend kompleks).
- **Mesin Inferensi (Inference Engine)**: Logika *Forward Chaining* yang sangat terdokumentasi (lihat `app.js`) agar mudah dipresentasikan dan dipahami.

## Cara Menjalankan Aplikasi di Local Environment

Aplikasi ini dibuat menggunakan HTML, CSS, dan JavaScript murni, sehingga tidak memerlukan proses instalasi atau *build* (tanpa Node.js, Webpack, dll).

Anda dapat menjalankannya dengan salah satu cara berikut:

### Cara 1: Buka Langsung (Paling Mudah)
1. Buka folder proyek `UAS-SistemPakar-Padi` di File Explorer komputer Anda.
2. Klik ganda (`double click`) pada file `index.html`.
3. Aplikasi akan langsung terbuka dan siap digunakan di *browser* default Anda.

### Cara 2: Menggunakan VS Code Live Server (Direkomendasikan)
Jika Anda ingin melihat hasil dengan *auto-reload*:
1. Buka folder proyek `UAS-SistemPakar-Padi` di Visual Studio Code.
2. Pastikan ekstensi **Live Server** (oleh Ritwick Dey) sudah terpasang.
3. Klik kanan pada file `index.html` dan pilih **"Open with Live Server"**.
4. Aplikasi akan terbuka di `http://127.0.0.1:5500/`.

### Cara 3: Menggunakan Python HTTP Server
Jika Anda memiliki Python terinstal di komputer:
1. Buka terminal/Command Prompt, arahkan ke direktori proyek ini.
2. Jalankan perintah: `python -m http.server 8000` (Python 3)
3. Buka *browser* dan akses URL: `http://localhost:8000`

## Struktur File

- `index.html`: Kerangka UI utama, memuat form dan tampilan hasil (SPA).
- `style.css`: File styling (*Vanilla CSS*) yang mencakup tata letak, warna premium, dan animasi.
- `app.js`: Logika utama aplikasi, termasuk *Knowledge Base*, *Inference Engine (Forward Chaining)*, dan manipulasi DOM.
- `prd.md`: *Product Requirements Document* yang menjadi acuan pembuatan aplikasi ini.

## Catatan Akademis: Forward Chaining
Anda dapat menemukan logika Mesin Inferensi (*Inference Engine*) di dalam file `app.js` pada fungsi `forwardChainingInference()`. Fungsi ini telah diberi komentar penjelasan mendetail langkah demi langkah mengenai implementasi aturan `IF-THEN` dan pengumpulan fakta yang sangat berguna untuk presentasi atau laporan Anda.
