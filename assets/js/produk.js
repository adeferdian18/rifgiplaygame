/* =========================================================
   DAFTAR PRODUK — tampil di Katalog & Beranda
   Cara ubah:
   - harga: angka rupiah tanpa titik (4075000), atau null -> "Tanya harga"
   - kondisi: 'BARU' / 'SECOND' / '' (kosong = tidak tampil)
   - foto: path di assets/img/ atau '' (kosong = kotak nama produk)
   - unggulan: true -> ikut tampil di Beranda (maks. 4)
   - shopee: true -> muncul tombol "Shopee" (ke toko Shopee)
   - stok: 'ready' / 'habis'
   Harga yang terisi diambil dari Shopee Rifgi Play Game SMD (Des 2026).
   ========================================================= */
window.PRODUK = [
  { nama: 'PS5 Slim Digital', kategori: 'PS5', kondisi: 'BARU', harga: null, foto: 'assets/img/ps5.jpg', unggulan: true, shopee: false, stok: 'ready' },
  { nama: 'PS4 Pro 1TB', kategori: 'PS4', kondisi: 'SECOND', harga: null, foto: 'assets/img/ps4-pro.jpg', unggulan: true, shopee: false, stok: 'ready' },
  { nama: 'PS4 Slim 500GB HEN 9.00 Full Game', kategori: 'PS4', kondisi: 'SECOND', harga: 4075000, foto: 'assets/img/ps4-slim.jpg', unggulan: true, shopee: true, stok: 'ready' },
  { nama: 'Nintendo Switch', kategori: 'Nintendo', kondisi: '', harga: null, foto: 'assets/img/switch.jpg', unggulan: true, shopee: false, stok: 'ready' },
  { nama: 'Stik DualSense PS5', kategori: 'Aksesoris', kondisi: '', harga: null, foto: 'assets/img/stik.jpg', unggulan: false, shopee: false, stok: 'ready' },
  { nama: 'BD-JB Disk Aktivasi HEN PS4 9.00–12.02', kategori: 'Aksesoris', kondisi: 'BARU', harga: 64000, foto: '', unggulan: false, shopee: true, stok: 'ready' },
  { nama: 'Stik PC Ucom Double & Single', kategori: 'Aksesoris', kondisi: 'BARU', harga: 79100, foto: '', unggulan: false, shopee: true, stok: 'ready' },
  { nama: 'Kabel HDMI 1,5 m High Speed', kategori: 'Aksesoris', kondisi: 'BARU', harga: 30000, foto: '', unggulan: false, shopee: true, stok: 'ready' },
  { nama: 'Dus PS3 Slim Original', kategori: 'Sparepart', kondisi: 'SECOND', harga: 95000, foto: '', unggulan: false, shopee: true, stok: 'ready' },
  { nama: 'PCB Stik PS3 Original', kategori: 'Sparepart', kondisi: 'BARU', harga: 10000, foto: '', unggulan: false, shopee: true, stok: 'ready' }
];
