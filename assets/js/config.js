/* =========================================================
   DATA TOKO — Rifgi Play Game
   Ubah data di file ini saja; semua halaman ikut berubah.
   Baris bertanda "KONFIRMASI" belum dipastikan pemilik toko.
   ========================================================= */
window.RPG = {
  nama: 'Rifgi Play Game',
  tagline: 'Sale · Rental · Servis',

  // Nomor WA dalam format internasional tanpa + dan spasi
  waUtama: '6282250872463',      // tombol WA melayang, katalog, reseller
  waRental: '6282250872463',     // KONFIRMASI: rental hanya di Suryanata?
  waServis: '6282255101074',     // KONFIRMASI: servis di Otista?

  // Jam buka. Biarkan 'buka' kosong bila belum pasti -> tampil "Tutup pukul 22.00"
  jam: { buka: '', tutup: '22.00', hari: 'Setiap hari' }, // KONFIRMASI

  cabang: [
    {
      id: 'otista',
      nama: 'Cabang Otista',
      fokus: 'Jual & Servis',
      alamat: 'Jl. Otto Iskandardinata No.8, Sungai Dama, Kec. Samarinda Ilir, Samarinda 75111',
      wa: '6282255101074',
      waTampil: '0822-5510-1074',
      rating: '4,8', ulasan: 245,
      maps: 'https://maps.app.goo.gl/wAikBPTT1y8Wmj8b6',
      foto: 'assets/img/otista-etalase.jpg',
      fotoAlt: 'Etalase kaca berisi konsol di Cabang Otista'
    },
    {
      id: 'suryanata',
      nama: 'Cabang Suryanata',
      fokus: 'Jual, Rental & Ruang VIP',
      alamat: 'Jl. P. Suryanata No.73, Air Putih, Kec. Samarinda Ulu, Samarinda 75243',
      wa: '6282250872463',
      waTampil: '0822-5087-2463',
      rating: '4,7', ulasan: 208,
      maps: 'https://maps.app.goo.gl/ZN4urMtrun47Huf26',
      foto: 'assets/img/suryanata-depan.jpg',
      fotoAlt: 'Tampak depan toko Cabang Suryanata'
    }
  ],

  // Harga rental dalam ribu rupiah
  rental: [
    { unit: 'PS4', durasi: '12 jam', harga: 75 },
    { unit: 'PS4', durasi: '1 hari', harga: 100 },
    { unit: 'Playbox', durasi: '1 hari', harga: 125 },
    { unit: 'Playbox', durasi: '2 hari', harga: 210 }
  ],

  sosmed: {
    instagram: 'https://www.instagram.com/rifgiplaygame/',
    tiktok: 'https://www.tiktok.com/@tokoplaygame',
    shopee: 'https://shopee.co.id/rifgigamesmd'
  },

  // Bar promo di atas setiap halaman. Kosongkan 'judul' untuk menyembunyikannya.
  promo: {
    judul: 'Promo 12.12',
    isi: 'Natal & Tahun Baru. Tanyakan ke admin unit yang ikut promo.'
  }
};
