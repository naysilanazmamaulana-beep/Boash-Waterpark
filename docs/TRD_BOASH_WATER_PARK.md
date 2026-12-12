# Technical Requirements Document (TRD)
## Website Profil BOASH Water Park

**Versi:** 1.0  
**Status:** Draft dokumentasi teknis  
**Tanggal:** 12 Desember 2026  
**Penyusun:** Naysila Nazma Maulana  
**NIM:** 25903460035  
**Kelas:** TRM2B1

---

## 1. Tujuan Dokumen

Dokumen ini menjelaskan rancangan teknis Website Profil BOASH Water Park berdasarkan struktur dan implementasi kode pada repository. Dokumen digunakan sebagai acuan pengembangan, pemeliharaan, dan pengujian.

## 2. Gambaran Sistem

Website merupakan aplikasi web statis berbasis sisi klien (client-side). Browser memuat dokumen HTML, stylesheet CSS, JavaScript, aset gambar, serta pustaka eksternal. Tidak terdapat layanan backend, database, autentikasi, atau API aplikasi khusus pada versi yang didokumentasikan.

- **URL:** https://boash-waterpark.vercel.app/
- **Repository:** https://github.com/naysilanazmamaulana-beep/Boash-Waterpark
- **Hosting:** Vercel

## 3. Teknologi yang Digunakan

| Teknologi | Penggunaan |
|---|---|
| HTML5 | Struktur konten dan bagian website. |
| CSS3 | Styling, layout, responsivitas, dan animasi melalui file stylesheet proyek. |
| Tailwind CSS | Utility CSS yang dimuat melalui CDN `https://cdn.tailwindcss.com`. |
| JavaScript ES Modules | Interaksi navigasi, form kontak, observer, dan logika halaman. |
| Three.js 0.160.0 | Membuat partikel dekoratif pada area hero. Diimpor melalui import map dari jsDelivr. |
| Google Fonts | Memuat font Nunito dan Poppins. |
| Vercel | Hosting dan deployment website. |
| WhatsApp Click to Chat | Tujuan pengiriman pesan dari form kontak. |
| Google Maps | Tautan pencarian lokasi. |

## 4. Struktur Repository

Struktur utama repository yang teridentifikasi:

```text
Boash-Waterpark/
├── assets/
│   ├── logo_boash-removebg-preview.png
│   ├── foto dan gambar wahana
│   ├── gambar fasilitas/galeri
│   └── poster harga tiket dan promo
├── css/
│   └── style.css
├── js/
│   └── script.js
├── docs/
│   ├── README.md
│   ├── PRD_BOASH_WATER_PARK.md
│   └── TRD_BOASH_WATER_PARK.md
├── index.html
└── README.md
```

Catatan: daftar file dalam folder `assets/` di atas merupakan pengelompokan berdasarkan fungsi, bukan daftar nama lengkap setiap file.

## 5. Arsitektur Aplikasi

Arsitektur sederhana aplikasi:

```mermaid
flowchart TD
    A[Pengunjung] --> B[Browser]
    B --> C[index.html]
    C --> D[css/style.css]
    C --> E[js/script.js]
    C --> F[Folder assets]
    E --> G[Three.js melalui CDN]
    C --> H[Tailwind CSS melalui CDN]
    C --> I[Google Fonts]
    E --> J[WhatsApp Click to Chat]
    C --> K[Google Maps]
    B --> L[Vercel Hosting]
```

Browser menampilkan konten HTML, menerapkan CSS, menjalankan JavaScript, dan memuat aset. JavaScript mengelola interaksi halaman serta membuat URL WhatsApp dari data formulir. Google Maps dan WhatsApp merupakan layanan eksternal yang dibuka oleh browser.

## 6. Rancangan Komponen Halaman

| Bagian | Elemen/ID | Fungsi |
|---|---|---|
| Header/Navigasi | `#navbar`, `#navMenu`, `#menuToggle` | Navigasi utama dan menu mobile. |
| Hero | `#home`, `#three-container` | Pengantar utama dan latar partikel Three.js. |
| About | `#about` | Profil dan latar belakang BOASH Water Park. |
| Wahana | `#wahana` | Kartu informasi wahana. |
| Harga dan promo | `#promo` | Poster harga tiket dan promo. |
| Fasilitas | `#fasilitas` | Informasi fasilitas pengunjung. |
| Galeri | `#gallery` | Kumpulan foto. |
| Ulasan | Section review | Tautan menuju pencarian ulasan Google. |
| Contact | `#contact` | Alamat, WhatsApp, jam operasional, dan form pesan. |
| Footer | `footer` | Navigasi tambahan, informasi kontak, dan tahun otomatis. |

## 7. Rancangan JavaScript

File utama JavaScript adalah `js/script.js` dan dijalankan sebagai ES module melalui:

```html
<script type="module" src="js/script.js"></script>
```

### 7.1 Navigasi Mobile

- Mengambil elemen `menuToggle` dan `navMenu`.
- Ketika tombol menu ditekan, class `open` ditambahkan atau dilepas.
- Ketika tautan navigasi dipilih, menu mobile ditutup.

### 7.2 Efek Navbar saat Scroll

Event `scroll` memeriksa posisi scroll halaman. Class `scrolled` ditambahkan pada navbar ketika posisi scroll lebih dari 50 piksel.

### 7.3 Penanda Navigasi Aktif

`IntersectionObserver` mengamati bagian halaman yang memiliki ID. Tautan navigasi yang sesuai diberi class `active` ketika bagian tersebut berada pada area pengamatan.

### 7.4 Scroll Reveal

`IntersectionObserver` mengamati elemen dengan class `reveal`. Ketika elemen masuk viewport, class `show` ditambahkan dan pengamatan elemen tersebut dihentikan.

### 7.5 Formulir Kontak ke WhatsApp

Elemen form menggunakan ID `contactForm` dan membaca tiga input:
- `name`
- `phone`
- `message`

Ketika form dikirim:
1. Event submit dicegah agar tidak melakukan reload halaman.
2. Nilai input dibaca dan dihapus spasi di awal/akhir.
3. Jika ada kolom kosong, browser menampilkan peringatan.
4. Pesan disusun dan dienkode menggunakan `encodeURIComponent()`.
5. Browser membuka URL WhatsApp Click to Chat dengan nomor tujuan yang dikonfigurasi pada JavaScript.

**Catatan:** Nomor tujuan pada kode saat ini adalah `6281398404384`. Pastikan nomor tersebut benar dan merupakan nomor resmi yang disetujui pengelola sebelum website dipublikasikan.

### 7.6 Tahun Footer

JavaScript mengambil tahun saat ini melalui `new Date().getFullYear()` dan mengisinya ke elemen dengan ID `year`.

### 7.7 Visualisasi Three.js

- Three.js diimpor sebagai modul.
- Scene dan perspective camera dibuat pada area hero.
- WebGL renderer menggunakan transparansi dan antialiasing.
- Geometri partikel menggunakan `BufferGeometry` dan material `PointsMaterial`.
- Jumlah partikel ditetapkan sebanyak 100.
- `requestAnimationFrame` menjalankan animasi partikel.
- Event mouse memengaruhi rotasi partikel.
- Event resize menyesuaikan rasio kamera dan ukuran renderer.
- Animasi tidak diinisialisasi ketika media query `prefers-reduced-motion: reduce` terdeteksi.
- Renderer dibersihkan ketika halaman meninggalkan lifecycle melalui event `pagehide`.

## 8. Integrasi Eksternal

### 8.1 Tailwind CSS CDN

Tailwind CSS dimuat dari CDN melalui elemen script pada bagian head. Ketersediaan styling utility bergantung pada koneksi ke layanan CDN.

### 8.2 Three.js CDN

Import map memetakan nama modul `three` ke versi 0.160.0 pada jsDelivr. Modul digunakan untuk membuat visualisasi partikel di hero.

### 8.3 Google Fonts

Font Nunito dan Poppins dimuat dari Google Fonts. Jika layanan tidak tersedia, browser menggunakan fallback font dari CSS.

### 8.4 WhatsApp

Website menggunakan pola URL WhatsApp Click to Chat:
`https://wa.me/{nomor}?text={pesan}`

Website tidak mengirim pesan secara otomatis dan tidak menyimpan data formulir ke server. Pengunjung tetap perlu meninjau dan mengirim pesan melalui WhatsApp.

### 8.5 Google Maps

Tautan alamat membuka pencarian lokasi BOASH Water Park di Google Maps. Website tidak menggunakan Google Maps API atau peta tertanam pada versi yang didokumentasikan.

### 8.6 Tautan Ulasan

Tombol ulasan membuka halaman pencarian Google untuk BOASH Water Park. Website tidak memiliki database atau sistem ulasan internal.

## 9. Data dan Penyimpanan

- Konten profil dan informasi halaman ditulis langsung pada HTML.
- Foto dan poster disimpan sebagai aset di repository.
- Data form kontak hanya digunakan di browser untuk menyusun teks pesan WhatsApp.
- Tidak ada database aplikasi.
- Tidak ada API backend.
- Tidak ada sistem akun atau autentikasi.
- Tidak ada penyimpanan pesanan maupun transaksi.

## 10. Deployment dan Hosting

Website dipublikasikan melalui Vercel dan terhubung dengan repository GitHub.

Alur deployment umum:
1. Perubahan kode disimpan dan di-commit ke repository.
2. Perubahan di-push ke branch yang terhubung dengan Vercel.
3. Vercel menjalankan deployment sesuai konfigurasi proyek.
4. Website diperiksa melalui URL deployment.

Perubahan konfigurasi deployment harus mengikuti pengaturan aktual proyek Vercel. Dokumen ini tidak mengasumsikan adanya pipeline build khusus karena website menggunakan HTML, CSS, dan JavaScript langsung.

## 11. Persyaratan Lingkungan

### Pengembangan
- Visual Studio Code atau editor teks sejenis.
- Browser modern.
- Git dan akun GitHub untuk version control.
- Koneksi internet untuk memuat CDN, Google Fonts, WhatsApp, dan Google Maps.

### Penggunaan
- Browser modern pada desktop atau perangkat mobile.
- Koneksi internet.
- WhatsApp atau WhatsApp Web untuk melanjutkan komunikasi melalui tombol kontak.

## 12. Keamanan dan Privasi

- Jangan menambahkan data sensitif pada formulir kontak.
- Formulir saat ini tidak menyimpan input pada server.
- Validasi kolom kosong dilakukan di sisi klien dan bukan pengganti validasi server untuk aplikasi yang kelak memakai backend.
- Pertahankan atribut `rel="noopener noreferrer"` pada tautan eksternal yang menggunakan `target="_blank"`.
- Pastikan nomor WhatsApp dan tautan eksternal adalah tujuan resmi.
- Hindari menaruh credential, token, atau secret di file frontend.
- Gunakan HTTPS pada hosting dan tautan eksternal.

## 13. Rencana Pengujian

| ID | Skenario | Langkah Pengujian | Hasil yang Diharapkan |
|---|---|---|---|
| TC-01 | Akses website | Buka URL website. | Halaman utama tampil tanpa error fatal. |
| TC-02 | Navigasi desktop | Klik setiap menu navigasi. | Browser berpindah ke bagian yang dituju. |
| TC-03 | Navigasi mobile | Buka website pada layar kecil dan tekan tombol menu. | Menu terbuka dan dapat ditutup. |
| TC-04 | Profil dan konten | Periksa About, Wahana, Harga/Promo, Fasilitas, dan Galeri. | Teks dan gambar tampil sesuai konten. |
| TC-05 | Tautan Maps | Klik tautan lokasi. | Google Maps membuka pencarian lokasi. |
| TC-06 | Tautan WhatsApp | Klik tombol WhatsApp. | WhatsApp terbuka dengan nomor tujuan. |
| TC-07 | Validasi form | Kirim form dengan salah satu kolom kosong. | Peringatan tampil dan WhatsApp tidak dibuka. |
| TC-08 | Form lengkap | Isi semua kolom dan kirim. | WhatsApp terbuka dengan pesan yang telah disusun. |
| TC-09 | Ulasan | Klik tombol ulasan. | Halaman pencarian ulasan Google terbuka. |
| TC-10 | Responsivitas | Periksa pada desktop dan mobile. | Konten tetap terbaca dan tidak meluber secara horizontal. |
| TC-11 | Reduced motion | Aktifkan preferensi reduced motion pada perangkat. | Animasi Three.js tidak diinisialisasi. |
| TC-12 | Tahun footer | Periksa teks tahun pada footer. | Tahun mengikuti tahun saat ini. |

## 14. Pemeliharaan

- Perbarui teks dan aset saat terdapat perubahan informasi resmi.
- Optimalkan ukuran gambar sebelum ditambahkan ke folder assets.
- Uji tautan eksternal secara berkala.
- Periksa tampilan desktop dan mobile setelah perubahan CSS.
- Periksa console browser untuk error JavaScript.
- Perbarui PRD dan TRD jika fitur atau teknologi berubah.

## 15. Batasan Teknis

- Website memerlukan koneksi internet untuk memuat layanan eksternal.
- Formulir WhatsApp bergantung pada aplikasi/layanan WhatsApp di perangkat pengunjung.
- Konten harga dan promo berupa aset visual yang harus diperbarui secara manual.
- Tidak tersedia dashboard pengelolaan konten.
- Tidak tersedia pencatatan pengunjung, transaksi, maupun pesan di server.
- Animasi Three.js bergantung pada dukungan WebGL browser/perangkat.

## 16. Referensi

- Website: https://boash-waterpark.vercel.app/
- Repository: https://github.com/naysilanazmamaulana-beep/Boash-Waterpark
- Tailwind CSS: https://tailwindcss.com/
- Three.js: https://threejs.org/
- Vercel: https://vercel.com/docs
- WhatsApp Click to Chat: https://faq.whatsapp.com/5913398998672934/
