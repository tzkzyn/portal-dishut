export type KpiStat = {
  id: string;
  value: string;
  label: string;
  icon: "park" | "groups" | "eco";
};

export type ProfileItem = {
  id: string;
  title: string;
  description: string;
  meta?: string;
  badge: string;
  badgeVariant: "success" | "info";
  icon: "book" | "eye" | "document";
  href: string;
  theme: "blue" | "purple" | "pink";
};

export type NewsItem = {
  id: string;
  slug: string;
  date: string;
  category: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  imageAlt: string;
};

export type ProductCategory = "Semua" | "Madu Hutan" | "Kopi Lokal" | "Hasil Bumi";

export type ProductItem = {
  id: string;
  index: string;
  name: string;
  category: Exclude<ProductCategory, "Semua">;
  icon: "honey" | "coffee" | "spice";
  shortDescription: string;
  fullDescription: string;
  managerGroup: string;
  origin: string;
  whatsappNumber: string;
  image: string;
  imageAlt: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  caption: string;
  location: string;
  date: string;
  image: string;
  imageAlt: string;
};

export const KPI_STATS: KpiStat[] = [
  {
    id: "area",
    value: "42.850 Ha",
    label: "Luas Kawasan Hutan Kabupaten",
    icon: "park",
  },
  {
    id: "villages",
    value: "38 Desa",
    label: "Desa Binaan Perhutanan Sosial",
    icon: "groups",
  },
  {
    id: "products",
    value: "12 Produk",
    label: "Komoditas Unggulan Daerah",
    icon: "eco",
  },
];

export const PROFILE_TIMELINE: ProfileItem[] = [
  {
    id: "sejarah",
    title: "Sejarah Singkat",
    description:
      "Berdiri sejak tahun 1998 sebagai pelaksana urusan pemerintahan daerah di bidang pelestarian hutan lindung, rehabilitasi lahan kritis, dan tata kelola hasil hutan bukan kayu.",
    meta: "Sejak 1998",
    badge: "Terlaksana",
    badgeVariant: "success",
    icon: "book",
    href: "#berita",
    theme: "blue",
  },
  {
    id: "visi-misi",
    title: "Visi & Misi",
    description:
      "Mewujudkan hutan kabupaten yang lestari dan masyarakat desa hutan yang mandiri melalui konservasi partisipatif, pengawasan kawasan, dan hilirisasi produk lokal.",
    badge: "Target",
    badgeVariant: "success",
    icon: "eye",
    href: "#produk",
    theme: "purple",
  },
  {
    id: "tugas-fungsi",
    title: "Tugas & Fungsi",
    description:
      "Menyelenggarakan pembinaan kelompok tani hutan, pendampingan sertifikasi mutu hasil bumi, patroli perlindungan hutan, dan layanan informasi kehutanan publik.",
    badge: "Operasional",
    badgeVariant: "info",
    icon: "document",
    href: "/struktur",
    theme: "pink",
  },
];

export const NEWS_ITEMS: NewsItem[] = [
  {
    id: "reboisasi-lereng-timur",
    slug: "penanaman-5000-bibit-pohon-endemik-lereng-timur",
    date: "22 DES 2026",
    category: "REBOISASI",
    title: "Penanaman 5.000 Bibit Pohon Endemik di Kawasan Lereng Timur",
    summary:
      "Kegiatan kolaboratif bersama 12 kelompok tani hutan untuk memperkuat daerah tangkapan air kabupaten.",
    content:
      "Dinas Kehutanan Kabupaten bersama 12 Kelompok Tani Hutan (KTH) dan relawan masyarakat desa melaksanakan penanaman serentak 5.000 bibit pohon endemik di zona penyangga Kawasan Lereng Timur. Jenis bibit yang ditanam meliputi meranti, ulin, suren, dan tanaman buah lokal yang berperan ganda menjaga kestabilan tanah sekaligus mendukung ketahanan pangan masyarakat sekitar hutan.",
    image: "/images/news-reboisasi.jpg",
    imageAlt: "Relawan dan petugas menanam bibit pohon endemik di lereng pegunungan hijau",
  },
  {
    id: "panen-raya-madu-kopi",
    slug: "panen-raya-madu-hutan-dan-kopi-rakyat-desa-binaan",
    date: "14 DES 2026",
    category: "PEMBERDAYAAN",
    title: "Panen Raya Madu Hutan & Kopi Rakyat Desa Binaan",
    summary:
      "Kualitas panen musim ini meningkat 18% dengan pendampingan standar pengemasan higienis dari dinas.",
    content:
      "Program pendampingan budidaya lestari dan pascapanen selama satu tahun terakhir membuahkan hasil positif pada panen raya desa binaan. Mutu kadar air madu hutan dan konsistensi sangrai kopi rakyat meningkat hingga 18%, membuka akses pasar ritel daerah dan pemesanan daring melalui katalog resmi Dinas Kehutanan Kabupaten.",
    image: "/images/news-panen.jpg",
    imageAlt: "Petani hutan memanen madu dari kotak lebah di tengah hutan pegunungan",
  },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Semua",
  "Madu Hutan",
  "Kopi Lokal",
  "Hasil Bumi",
];

export const PRODUCT_ITEMS: ProductItem[] = [
  {
    id: "madu-hutan",
    index: "01",
    name: "Madu Hutan",
    category: "Madu Hutan",
    icon: "honey",
    shortDescription:
      "Madu nektar multiflora murni panen lestari dari hutan rimba pegunungan.",
    fullDescription:
      "Dipanen secara selektif oleh pemburu madu berpengalaman dengan metode lestari tanpa merusak sarang. Mengandung nektar alami flora hutan pegunungan dengan aroma khas, dikemas higienis tanpa pemanasan berlebih.",
    managerGroup: "KTH Rimba Lestari — Desa Lembah Hijau",
    origin: "Kawasan Penyangga Lereng Timur (900 mdpl)",
    whatsappNumber: "6281234567890",
    image: "/images/product-madu.jpg",
    imageAlt: "Ilustrasi botani madu hutan murni dengan sarang lebah dan bunga liar",
  },
  {
    id: "kopi-lokal",
    index: "02",
    name: "Kopi Lokal",
    category: "Kopi Lokal",
    icon: "coffee",
    shortDescription:
      "Arabika & Robusta dataran tinggi diolah kelompok tani hutan berstandar mutu.",
    fullDescription:
      "Biji kopi petik merah hasil sistem agroforestri di bawah naungan pohon hutan. Diolah melalui proses natural dan honey process dengan kontrol kualitas sangrai oleh rumah produksi binaan dinas.",
    managerGroup: "KTH Bukit Kopi Sejahtera — Desa Sinar Jaya",
    origin: "Dataran Tinggi Utara (1.100–1.400 mdpl)",
    whatsappNumber: "6281234567890",
    image: "/images/product-kopi.jpg",
    imageAlt: "Ilustrasi botani kopi dataran tinggi dengan ceri kopi dan karung goni",
  },
  {
    id: "hasil-bumi",
    index: "03",
    name: "Hasil Bumi",
    category: "Hasil Bumi",
    icon: "spice",
    shortDescription:
      "Kayu manis, kemiri, pala, dan rebung segar hasil agroforestri berkelanjutan.",
    fullDescription:
      "Komoditas rempah dan hasil hutan bukan kayu (HHBK) unggulan dari kebun campur masyarakat desa hutan. Dipetik sesuai masa matang alami, dikeringkan secara higienis, dan siap untuk kebutuhan rumah tangga maupun industri kuliner.",
    managerGroup: "KTH Tani Makmur Agroforestri — Desa Karya Mukti",
    origin: "Sabuk Hijau Barat & Selatan",
    whatsappNumber: "6281234567890",
    image: "/images/product-hasil-bumi.jpg",
    imageAlt: "Ilustrasi botani rempah kayu manis, kemiri, pala, dan rebung segar dalam keranjang",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "galeri-reboisasi",
    title: "Reboisasi Lahan Kritis Lereng Timur",
    caption: "Reboisasi Lahan Kritis Lereng Timur",
    location: "Kawasan Lereng Timur",
    date: "Desember 2026",
    image: "/images/gallery-reboisasi.jpg",
    imageAlt: "Warga dan petugas kehutanan menanam bibit pohon bersama di lereng bukit",
  },
  {
    id: "galeri-pelatihan",
    title: "Pelatihan Kelompok Tani Hutan",
    caption: "Pelatihan Kelompok Tani Hutan",
    location: "Balai Desa Binaan Rimba Lestari",
    date: "November 2026",
    image: "/images/gallery-pelatihan.jpg",
    imageAlt: "Peserta kelompok tani hutan berdiskusi di pendopo bambu dikelilingi hutan",
  },
  {
    id: "galeri-patroli",
    title: "Patroli Kawasan Hutan Lindung",
    caption: "Patroli Kawasan Hutan Lindung",
    location: "Zona Inti Hutan Lindung Utara",
    date: "Oktober 2026",
    image: "/images/gallery-patroli.jpg",
    imageAlt: "Dua petugas kehutanan berpatroli menyusuri jalur hutan tropis",
  },
];

export const NAV_LINKS = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Profil", href: "/#profil" },
  { label: "Berita", href: "/#berita" },
  { label: "Produk", href: "/#produk" },
  { label: "Galeri", href: "/#galeri" },
  { label: "Struktur", href: "/struktur" },
];

export type OrgDivision = {
  id: string;
  title: string;
  description: string;
  icon: "park" | "storefront" | "shield";
};

export const ORG_LEADERSHIP = {
  level1: {
    role: "Pimpinan Utama",
    title: "Kepala Dinas Kehutanan",
  },
  level2: {
    role: "Koordinasi Administrasi",
    title: "Sekretariat Dinas",
  },
};

export const ORG_DIVISIONS: OrgDivision[] = [
  {
    id: "konservasi",
    title: "Bidang Konservasi Hutan",
    description:
      "Reboisasi lahan kritis, pembibitan pohon endemik, dan penataan kawasan tangkapan air daerah.",
    icon: "park",
  },
  {
    id: "hasil-hutan",
    title: "Bidang Hasil Hutan & UMKM",
    description:
      "Pembinaan kelompok tani hutan, standardisasi kemasan, dan pemasaran produk unggulan daerah.",
    icon: "storefront",
  },
  {
    id: "perlindungan",
    title: "Bidang Perlindungan Hutan",
    description:
      "Patroli pengawasan kawasan hutan lindung, mitigasi kebakaran hutan, dan penegakan aturan kehutanan.",
    icon: "shield",
  },
];
