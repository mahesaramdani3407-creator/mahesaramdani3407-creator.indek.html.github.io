# Bersatu — Toko Online Modern & Profesional

Website toko online kurasi gaya hidup modern dengan **1.020+ koleksi pakaian lokal** (total **1.026 produk** termasuk tas kulit nabati, perlengkapan rumah stoneware, dan paket bundling), desain responsif, serta perhitungan harga, promo, ongkir, dan PPN yang akurat.

## Fitur Utama
- **Katalog skala besar 1.026 produk (1.021 produk pakaian)** dalam 8 subkategori (`Kemeja`, `Kaos & Polo`, `Jaket & Luaran`, `Celana`, `Dress & Rok`, `Batik & Etnik`, `Rajut & Sweater`, `Olahraga & Aktif`) lengkap dengan SKU unik, varian warna & ukuran, tabel spesifikasi material, serta paginasi cepat (`12 / 24 / 48` produk per halaman).
- **Visual garmen adaptif**: setiap pakaian hasil katalog menampilkan siluet ilustrasi studio minimalis yang langsung berubah warna sesuai swatch yang dipilih, sementara produk unggulan menampilkan foto studio produk.
- **Filter & pencarian cepat (*debounced*)**: filter kategori, subkategori, rentang harga, stok aman, pengurutan harga/rating/diskon/nama A–Z, dan pencarian instan berdasarkan nama, bahan, warna, maupun SKU.
- **Keranjang belanja & Wishlist persisten** (`localStorage`) dengan indikator progres gratis ongkir reguler (min. Rp 500.000) dan toggle rincian **PPN 11%**.
- **Kode promo aktif (simulasi)**:
  - `BERSATU10` — Diskon 10% (maks. Rp 150.000)
  - `HEMAT50` — Potongan Rp 50.000 (min. belanja Rp 350.000)
  - `ONGKIRFREE` — Gratis ongkir Reguler
- **Checkout & validasi lengkap**: pilihan kurir, metode pembayaran (QRIS, VA, Kartu, COD untuk total < Rp 1.000.000), validasi format email/WhatsApp Indonesia/kode pos 5 digit, serta struk konfirmasi siap cetak.

## Struktur File
- `index.html` — halaman utama toko online
- `styles.css` — sistem desain responsif, visual kartu garmen, paginasi, dan gaya cetak struk
- `app.js` — data kurasi, generator deterministik 1.020 produk pakaian, filter, paginasi, keranjang, promo, dan checkout
- `*.jpg` — aset foto studio produk unggulan & tim kurasi

> *Catatan: Seluruh transaksi, stok, kode promo, dan testimoni merupakan simulasi demonstrasi.*
