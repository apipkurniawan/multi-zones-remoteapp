export type BankProduct = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  limit: string;
  rate: string;
  tenor: string;
  highlight: string;
  requirements: string[];
};

export const bankProducts: BankProduct[] = [
  {
    slug: "kredit-modal-kerja",
    name: "Kredit Modal Kerja",
    category: "Pinjaman Bisnis",
    summary:
      "Pembiayaan fleksibel untuk stok barang, operasional harian, dan ekspansi usaha produktif.",
    limit: "Hingga Rp2 Miliar",
    rate: "Mulai 0,75% / bulan",
    tenor: "12 - 48 bulan",
    highlight: "Cocok untuk UMKM aktif yang butuh tambahan arus kas cepat.",
    requirements: [
      "Usaha berjalan minimal 2 tahun",
      "Mutasi rekening 6 bulan terakhir",
      "Dokumen legalitas usaha",
    ],
  },
  {
    slug: "rekening-bisnis-prioritas",
    name: "Rekening Bisnis Prioritas",
    category: "Simpanan",
    summary:
      "Rekening operasional dengan limit transaksi besar, dashboard kas, dan laporan otomatis.",
    limit: "Setoran awal Rp5 Juta",
    rate: "Biaya admin mulai Rp0",
    tenor: "Aktif selama rekening terbuka",
    highlight: "Membantu pemilik bisnis memantau arus masuk dan keluar dana.",
    requirements: [
      "Identitas pemilik atau direksi",
      "NPWP pribadi atau badan usaha",
      "Nomor telepon dan email aktif",
    ],
  },
  {
    slug: "kartu-korporat",
    name: "Kartu Korporat",
    category: "Kartu Bisnis",
    summary:
      "Kartu transaksi perusahaan dengan kontrol limit, kategori belanja, dan rekonsiliasi tagihan.",
    limit: "Limit sampai Rp500 Juta",
    rate: "Bunga 0% bila lunas tepat waktu",
    tenor: "Siklus tagihan bulanan",
    highlight: "Praktis untuk pembelian vendor, perjalanan dinas, dan kebutuhan tim.",
    requirements: [
      "Perusahaan beroperasi minimal 1 tahun",
      "Laporan keuangan sederhana",
      "Surat kuasa penanggung jawab kartu",
    ],
  },
  {
    slug: "deposito-valas-bisnis",
    name: "Deposito Valas Bisnis",
    category: "Investasi Kas",
    summary:
      "Penempatan dana valuta asing untuk menjaga nilai kas perusahaan dan kebutuhan impor.",
    limit: "Mulai USD 1.000",
    rate: "Bunga kompetitif valas",
    tenor: "1, 3, 6, atau 12 bulan",
    highlight: "Pilihan untuk bisnis dengan pendapatan atau kewajiban valuta asing.",
    requirements: [
      "Rekening sumber dana aktif",
      "Dokumen identitas pemilik rekening",
      "Profil risiko nasabah",
    ],
  },
];

export function findProduct(slug?: string | string[]) {
  if (!slug || Array.isArray(slug)) {
    return undefined;
  }

  return bankProducts.find((product) => product.slug === slug);
}
