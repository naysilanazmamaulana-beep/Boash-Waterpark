# Product Requirements Document (PRD)
## Website Profil BOASH Water Park

**Versi:** 1.0  
**Status:** Draft dokumentasi proyek  
**Tanggal:** 12 Desember 2026  
**Penyusun:** Naysila Nazma Maulana  
**NIM:** 25903460035  
**Kelas:** TRM2B1

---

## 1. Ringkasan Produk

Website Profil BOASH Water Park adalah website informasi yang memperkenalkan BOASH Water Park kepada masyarakat. Website menampilkan profil tempat wisata, wahana, fasilitas, informasi harga tiket dan promo, galeri foto, serta informasi kontak.

Website dapat diakses melalui browser desktop maupun perangkat mobile. Pengunjung dapat menghubungi pengelola melalui WhatsApp dan membuka lokasi melalui Google Maps.

**Website:** https://boash-waterpark.vercel.app/  
**Repository:** https://github.com/naysilanazmamaulana-beep/Boash-Waterpark

## 2. Latar Belakang

BOASH Water Park merupakan taman rekreasi air di Bogor yang berada dalam kawasan yayasan pendidikan terpadu. Nama BOASH merupakan singkatan dari Borcess Ashokal Hajar. Fasilitas ini pada awalnya dibangun untuk menunjang kegiatan olahraga renang siswa dan juga dibuka untuk masyarakat umum sebagai pilihan rekreasi keluarga.

Calon pengunjung membutuhkan informasi yang mudah ditemukan sebelum berkunjung, seperti gambaran tempat, wahana, fasilitas, harga/promo, lokasi, dan cara menghubungi pengelola. Website profil menjadi sarana untuk menyajikan informasi tersebut dalam satu tempat yang mudah diakses.

## 3. Pernyataan Masalah

Informasi mengenai destinasi rekreasi dapat tersebar di beberapa media sehingga calon pengunjung perlu mencari informasi dari berbagai sumber. Hal ini dapat menyulitkan pengunjung untuk memperoleh gambaran yang utuh mengenai BOASH Water Park.

Website ini dirancang untuk:
- Mengumpulkan informasi utama BOASH Water Park dalam satu website.
- Membantu calon pengunjung mengenal wahana dan fasilitas.
- Memudahkan pengunjung menemukan informasi lokasi dan kontak.
- Menyediakan akses langsung ke WhatsApp dan Google Maps.

## 4. Tujuan Produk

1. Menyediakan pusat informasi digital BOASH Water Park.
2. Memperkenalkan profil dan daya tarik BOASH Water Park.
3. Menampilkan informasi wahana, fasilitas, harga tiket, promo, dan galeri.
4. Mempermudah pengunjung menghubungi pengelola.
5. Menyediakan tampilan yang menarik, responsif, dan mudah digunakan.

## 5. Target Pengguna

| Pengguna | Kebutuhan |
|---|---|
| Calon pengunjung/keluarga | Mengetahui profil, wahana, fasilitas, harga, dan lokasi. |
| Pengunjung yang pernah datang | Membuka kembali informasi dan tautan ulasan. |
| Masyarakat umum | Menemukan kontak dan informasi dasar BOASH Water Park. |
| Pengelola BOASH Water Park | Memiliki media informasi resmi yang dapat dibagikan kepada calon pengunjung. |

## 6. Persona Pengguna

### Persona 1 — Calon Pengunjung Keluarga
- **Tujuan:** Merencanakan kunjungan rekreasi bersama keluarga.
- **Kebutuhan:** Informasi wahana, fasilitas, harga tiket, jam operasional, dan alamat.
- **Kendala:** Informasi yang tersebar membuat pencarian menjadi kurang praktis.

### Persona 2 — Pengunjung dari Luar Area
- **Tujuan:** Menemukan lokasi dan menghubungi pengelola sebelum datang.
- **Kebutuhan:** Tautan Google Maps dan WhatsApp yang mudah ditemukan.
- **Kendala:** Tidak mengetahui rute dan kontak tempat wisata.

## 7. Solusi Produk

Membangun website profil satu halaman dengan navigasi menuju bagian-bagian informasi. Konten disajikan menggunakan teks, gambar, kartu informasi, animasi, dan tautan eksternal.

## 8. Ruang Lingkup Produk

### 8.1 Termasuk dalam Ruang Lingkup (In Scope)

- Halaman utama/hero.
- Profil/About Us.
- Informasi wahana.
- Informasi harga tiket dan promo melalui materi visual.
- Informasi fasilitas.
- Galeri foto.
- Bagian ajakan untuk memberikan ulasan melalui tautan eksternal.
- Informasi kontak, alamat, telepon/WhatsApp, dan jam operasional.
- Formulir pesan yang menyusun pesan dan mengarahkannya ke WhatsApp.
- Navigasi responsif dan interaksi visual.

### 8.2 Tidak Termasuk dalam Ruang Lingkup (Out of Scope)

- Pemesanan tiket secara online.
- Pembayaran digital atau payment gateway.
- Login dan registrasi pengguna.
- Dashboard admin.
- Pengelolaan data pengunjung.
- Database dan API backend.
- Sistem verifikasi tiket, QR code, atau barcode.
- Sistem ulasan internal dengan penyimpanan data.

## 9. Kebutuhan Fungsional

| ID | Kebutuhan | Deskripsi | Prioritas |
|---|---|---|---|
| FR-01 | Navigasi website | Pengunjung dapat berpindah ke bagian Home, About Us, Wahana, Fasilitas, dan Contact melalui navigasi. | Tinggi |
| FR-02 | Informasi profil | Website menampilkan pengenalan dan latar belakang BOASH Water Park. | Tinggi |
| FR-03 | Informasi wahana | Website menampilkan foto, nama, dan deskripsi wahana. | Tinggi |
| FR-04 | Harga dan promo | Website menampilkan poster/informasi harga tiket dan promo yang tersedia pada aset website. | Tinggi |
| FR-05 | Informasi fasilitas | Website menampilkan fasilitas pendukung pengunjung. | Sedang |
| FR-06 | Galeri | Website menampilkan kumpulan foto suasana dan aktivitas. | Sedang |
| FR-07 | Tautan ulasan | Pengunjung dapat membuka halaman pencarian ulasan BOASH Water Park di Google. | Sedang |
| FR-08 | Informasi kontak | Website menampilkan alamat, nomor telepon/WhatsApp, dan informasi jam operasional. | Tinggi |
| FR-09 | Peta lokasi | Pengunjung dapat membuka pencarian lokasi BOASH Water Park melalui Google Maps. | Tinggi |
| FR-10 | Formulir WhatsApp | Pengunjung mengisi nama, nomor telepon, dan pesan; website menyusun pesan untuk dibuka melalui WhatsApp. | Tinggi |
| FR-11 | Navigasi mobile | Menu navigasi dapat dibuka dan ditutup pada perangkat dengan layar kecil. | Sedang |
| FR-12 | Interaksi visual | Website menampilkan animasi elemen saat halaman digulir dan partikel visual Three.js pada area hero jika dukungan perangkat tersedia. | Rendah |

## 10. Kebutuhan Non-Fungsional

- **NFR-01 Responsif:** Konten harus dapat digunakan pada ukuran layar desktop dan mobile.
- **NFR-02 Kemudahan penggunaan:** Navigasi, judul bagian, dan tautan kontak harus mudah dikenali.
- **NFR-03 Kinerja:** Gambar dan animasi tidak boleh menghalangi akses terhadap informasi utama.
- **NFR-04 Kompatibilitas:** Website diuji pada browser modern seperti Chrome, Edge, dan Firefox.
- **NFR-05 Aksesibilitas dasar:** Gambar penting memiliki teks alternatif dan kontrol navigasi memiliki label yang sesuai.
- **NFR-06 Keamanan:** Formulir tidak meminta kata sandi atau informasi pembayaran. Tautan eksternal yang dibuka di tab baru menggunakan atribut keamanan yang sesuai.
- **NFR-07 Pemeliharaan:** File HTML, CSS, JavaScript, dan aset disimpan dalam struktur direktori yang terpisah.

## 11. Alur Pengguna Utama

1. Pengunjung membuka website BOASH Water Park.
2. Pengunjung melihat bagian Home dan ringkasan daya tarik.
3. Pengunjung memilih bagian About Us untuk mengenal profil.
4. Pengunjung melihat informasi wahana, harga/promo, fasilitas, dan galeri.
5. Pengunjung membuka tautan ulasan jika ingin melihat informasi ulasan.
6. Pengunjung menuju Contact untuk melihat alamat dan nomor WhatsApp.
7. Pengunjung dapat membuka Google Maps atau mengisi formulir pesan untuk diteruskan melalui WhatsApp.

## 12. Kriteria Penerimaan (Acceptance Criteria)

- **AC-01:** Website dapat dibuka melalui URL deployment.
- **AC-02:** Menu navigasi mengarah ke bagian halaman yang sesuai.
- **AC-03:** Informasi profil, wahana, fasilitas, harga/promo, dan galeri tampil.
- **AC-04:** Tautan Google Maps membuka pencarian lokasi BOASH Water Park.
- **AC-05:** Tautan WhatsApp membuka percakapan dengan nomor tujuan yang dikonfigurasi.
- **AC-06:** Formulir tidak mengirim jika nama, nomor telepon, atau pesan kosong.
- **AC-07:** Formulir yang lengkap menyusun pesan dan membuka WhatsApp.
- **AC-08:** Menu navigasi mobile dapat dibuka dan ditutup.
- **AC-09:** Animasi dekoratif tidak dijalankan ketika preferensi reduced motion terdeteksi.
- **AC-10:** Tampilan dasar tetap dapat dibaca jika animasi Three.js gagal dimuat.

## 13. Indikator Keberhasilan

- Pengunjung dapat menemukan informasi utama tanpa harus membuka banyak halaman.
- Tautan lokasi dan kontak dapat digunakan.
- Seluruh bagian utama dapat diakses melalui navigasi.
- Website dapat digunakan pada perangkat desktop dan mobile.
- Tidak terdapat kesalahan fungsional utama pada pengujian navigasi dan formulir kontak.

## 14. Asumsi dan Ketergantungan

- Informasi alamat, nomor WhatsApp, jam operasional, harga, dan promo disediakan atau dikonfirmasi oleh pengelola.
- Akses WhatsApp dan Google Maps bergantung pada layanan eksternal dan koneksi internet pengguna.
- Pemuatan Tailwind CSS, Google Fonts, dan Three.js menggunakan layanan CDN/eksternal.
- Ketersediaan website bergantung pada layanan hosting Vercel.

## 15. Risiko dan Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Harga atau promo berubah | Informasi website menjadi tidak sesuai. | Periksa dan perbarui poster secara berkala. |
| Nomor WhatsApp atau alamat tidak aktif/salah | Pengunjung gagal menghubungi atau menemukan lokasi. | Konfirmasi data kontak kepada pengelola. |
| CDN tidak dapat diakses | Styling atau animasi eksternal tidak termuat. | Pastikan konten inti tetap terbaca dan evaluasi penggunaan aset lokal bila diperlukan. |
| Gambar terlalu besar | Waktu muat website meningkat. | Optimalkan ukuran dan format gambar. |
| Animasi mengganggu pengguna tertentu | Pengalaman akses menurun. | Hormati preferensi reduced motion dan pertahankan informasi utama tanpa animasi. |

## 16. Batasan dan Catatan

Dokumen ini mendeskripsikan versi website yang terdapat pada repository saat penyusunan. Website merupakan media informasi, bukan platform transaksi. Jam operasional, harga tiket, promo, dan nomor kontak harus diverifikasi kepada pengelola sebelum dijadikan informasi final untuk publik.

## 17. Referensi

- Website: https://boash-waterpark.vercel.app/
- Repository: https://github.com/naysilanazmamaulana-beep/Boash-Waterpark
