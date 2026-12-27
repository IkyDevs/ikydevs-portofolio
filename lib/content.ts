// Semua isi situs ada di sini. Ubah teks/tanggal di file ini saja.
export const site = {
  name: "Ahmad Rofiki",
  // Diisi lewat .env.local (dan Environment Variables di hosting). Kosong = tombol email disembunyikan.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
  github: "https://github.com/IkyDevs",
  instagram: "https://www.instagram.com/rfky_ahmadz/",
  url: process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  description: "Ahmad Rofiki, developer di Indonesia dan pembuat Seviro, aplikasi kasir, stok, dan laporan untuk bisnis banyak outlet.",
};

export const contact = site.email ? `mailto:${site.email}` : site.instagram;

export const seviro = {
  url: "https://www.seviro.my.id/",
  tagline: "Kasir, stok, dan laporan untuk bisnis dengan banyak outlet.",
  features: [
    ["Kasir", "Cari atau pindai produk, lalu berikan nota."],
    ["Stok", "Dihitung per outlet, dengan peringatan saat menipis."],
    ["Banyak outlet", "Satu akun untuk beberapa bisnis dan karyawannya."],
    ["Pembelian dan kas", "Pembelian ke pemasok dan rekap kas tiap shift."],
  ],
};

export const jobs = [
  { since: "2021", place: "Dream Tech", role: "Teknisi servis HP", text: "Mendiagnosis dan memperbaiki kerusakan perangkat." },
  { since: "2024", place: "Villa Bali", role: "Wall finishing", text: "Pengerjaan plester dan pengecatan dinding villa." },
  { since: "2025", place: "Boddington Villas", role: "Staf housekeeping", text: "Menjaga kebersihan dan kerapian area villa." },
];
