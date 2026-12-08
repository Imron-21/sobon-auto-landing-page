// 1. KONFIGURASI PROFIL SHOWROOM (SOBON AUTO - KOTA DEPOK)
const SHOWROOM_CONFIG = {
  namaShowroom: "Sobon Auto",
  subJudul: "Kota Depok",
  inisialLogo: "S",
  nomorWA: "+6287852487593", // Ganti dengan nomor WA untuk testing / nomor resmi showroom
  nomorTampil: "087852487593",
  alamat:
    "Jl. Kinan No. 114, Sukmajaya, Kec. Sukmajaya, Kota Depok, Jawa Barat 16412",
  jamBuka: "Setiap Hari (09.00 – 17.30 WIB)",
};

// 2. DATA STOK MOBIL (Disesuaikan dengan stok harga terjangkau khas Sobon Auto Depok)
const CARS_DATA = [
  {
    id: 1,
    nama: "Toyota Alphard 3.0 V6 th 2006 matic",
    kategori: "MPV",
    tahun: 2010,
    km: "125.000 km",
    transmisi: "matic",
    pajak: "Hidup (07/2027)",
    harga: 118000000,
    status: "Unit Terlaris",
    gambar: "assets/images/Alphard.jpg",
    galeri: [
      "assets/images/satu.jpg",
      "assets/images/dua.jpg",
      "assets/images/tiga.jpg",
      "assets/images/empat.jpg",
      "assets/images/lima.jpg",
      "assets/images/enam.jpg",
    ],
    deskripsi:
      " Kondisi mobil siap pakai: Surat lengkap Stnk Bpkb Faktur,Pajak telat 1x (2021/Stnk 2025,Kelistrikan semua normal ,Sunroof normal,Elektrikal normal,Mesin sehat,Matic sehat ,Ac dingin ,Kaki enak,Km 142 rb,Siap pakai. ",
  },

  {
    id: 2,
    nama: "Toyota Kijang Innova G AT 2012",
    kategori: "MPV",
    tahun: 2012,
    km: "118.000 km",
    transmisi: "Automatic",
    pajak: "Hidup (09/2027)",
    harga: 145000000,
    status: "Siap Pakai",
    gambar: "assets/images/chevrolet.jpg",
    galeri: ["assets/images/", "assets/images/", "assets/images/"],
    deskripsi:
      "Mobil keluarga paling bandel, interior bersih rapi, AC double blower dingin, siap pakai jalan jauh bersama keluarga.",
  },
  {
    id: 3,
    nama: "Toyota Vios G MT 2011",
    kategori: "Sedan",
    tahun: 2011,
    km: "110.000 km",
    transmisi: "Manual",
    pajak: "Hidup (04/2027)",
    harga: 78000000,
    status: "Harga Bajong",
    gambar: "assets/images/crv.jpg",
    galeri: ["assets/images/", "assets/images/", "assets/images/"],
    deskripsi:
      "Bukan bekas taksi (asli tipe G pribadi), mesin sangat irit BBM, bodi mulus, kelistrikan normal semua.",
  },
  {
    id: 4,
    nama: "Honda Brio Satya E CVT 2019",
    kategori: "City Car",
    tahun: 2019,
    km: "48.000 km",
    transmisi: "Automatic",
    pajak: "Hidup (11/2027)",
    harga: 138000000,
    status: "Promo",
    gambar: "assets/images/fortuner.jpg",
    deskripsi:
      "City car lincah dan sangat irit untuk harian di Depok/Jakarta. Ban tebal, interior wangi, bebas tabrak & banjir.",
  },
  {
    id: 5,
    nama: "Nissan X-Trail ST AT 2011",
    kategori: "SUV",
    tahun: 2011,
    km: "120.000 km",
    transmisi: "Automatic",
    pajak: "Hidup (02/2027)",
    harga: 89000000,
    status: "Harga Miring",
    gambar: "assets/images/nisan.jpg",
    deskripsi:
      "SUV gagah dengan harga sangat terjangkau, suspensi empuk khas Nissan, mesin sehat siap langsung tancap gas.",
  },
  {
    id: 6,
    nama: "Honda Civic FD 1.8 AT 2009",
    kategori: "Sedan",
    tahun: 2009,
    km: "132.000 km",
    transmisi: "Automatic",
    pajak: "Hidup (06/2027)",
    harga: 112000000,
    status: "Tersedia",
    gambar: "assets/images/sedan.jpg",
    deskripsi:
      "Sedan favorit anak muda, model tetap keren, tarikan mesin responsif, dokumen lengkap siap cek fisik.",
  },
];
