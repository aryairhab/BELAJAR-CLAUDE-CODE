import type {
  Availability, BusinessType, BusinessTypeSlug, Category, CategorySlug, Product,
} from "./types";

/* ---------------------------------------------------------------------------
 * DEMO CONTENT. Every product, price, availability and condition below is
 * illustrative sample data (isDemo: true) until verified by FURNISHARE.
 * No real inventory, brand or price is implied.
 * ------------------------------------------------------------------------- */

export const categories: Category[] = [
  { slug: "furnitur-komersial", name: "Furnitur Komersial", description: "Meja makan, kursi, sofa, bar stool, bar counter, furnitur outdoor, dan meja kasir." },
  { slug: "peralatan-dapur-komersial", name: "Peralatan Dapur Komersial", description: "Kompor, fryer, oven, meja kerja stainless, sink, exhaust hood, chiller/freezer, dan dishwasher." },
  { slug: "peralatan-minuman", name: "Peralatan Minuman", description: "Mesin espresso, grinder, blender, ice maker, dan juicer." },
  { slug: "peralatan-display", name: "Peralatan Display", description: "Showcase kue, display pendingin, food warmer, dan rak roti." },
];

export const businessTypes: BusinessType[] = [
  { slug: "coffee-shop", name: "Coffee Shop", description: "Bar kopi, area duduk, dan display kue." },
  { slug: "bakery", name: "Bakery", description: "Produksi roti dan kue, plus etalase penjualan." },
  { slug: "restoran", name: "Restoran", description: "Dapur layanan penuh dan area makan." },
  { slug: "tenant-fnb", name: "F&B Tenant", description: "Gerai atau kios kompak di food court atau pusat perbelanjaan." },
];

function p(
  slug: string,
  name: string,
  categorySlug: CategorySlug,
  kind: Product["kind"],
  shortDescription: string,
  description: string,
  specs: [string, string][],
  dims: [number, number, number],
  material: string,
  condition: string,
  availability: Availability,
  demoMonthlyPrice: number,
): Product {
  return {
    slug, name, categorySlug, kind, shortDescription, description,
    specifications: specs.map(([label, value]) => ({ label, value })),
    dimensions: { widthCm: dims[0], depthCm: dims[1], heightCm: dims[2] },
    material, condition, availability, demoMonthlyPrice, isDemo: true,
  };
}

const FUR = "furnitur-komersial" as const;
const KIT = "peralatan-dapur-komersial" as const;
const BEV = "peralatan-minuman" as const;
const DIS = "peralatan-display" as const;

export const products: Product[] = [
  p("meja-makan-kayu-4-orang", "Meja Makan Kayu Solid 4 Orang", FUR, "dining-table",
    "Meja makan persegi panjang untuk 4 orang dengan finishing tahan noda.",
    "Meja makan komersial dengan permukaan tahan goresan dan noda untuk penggunaan harian di area makan. Cocok untuk tata letak kafe maupun restoran kecil.",
    [["Kapasitas", "4 orang"], ["Finishing", "Doff, tahan noda"], ["Sambungan kaki", "Baut rakit, mudah dibongkar"]],
    [120, 70, 75], "Kayu solid dengan lapisan pelindung", "Sangat baik (contoh demo)", "available", 350000),
  p("kursi-kafe-stackable", "Kursi Kafe Stackable", FUR, "chair",
    "Kursi ringan yang dapat ditumpuk, nyaman untuk durasi duduk menengah.",
    "Kursi stackable dengan rangka kuat dan dudukan berbantalan tipis. Dapat ditumpuk untuk memudahkan penyimpanan dan penataan ulang ruang.",
    [["Kapasitas beban", "Contoh: hingga 120 kg"], ["Tumpukan maksimal", "4 unit"], ["Dudukan", "Berbantalan tipis"]],
    [45, 52, 82], "Rangka metal, dudukan kain tahan noda", "Baik (contoh demo)", "available", 75000),
  p("sofa-lounge-2-dudukan", "Sofa Lounge 2 Dudukan", FUR, "sofa",
    "Sofa dua dudukan untuk area santai dan ruang tunggu.",
    "Sofa dua dudukan berlapis bahan komersial yang mudah dibersihkan. Cocok untuk sudut santai kafe atau ruang tunggu tenant.",
    [["Kapasitas", "2 orang"], ["Pelapis", "Bahan sintetis mudah dibersihkan"], ["Rangka", "Kayu rekayasa"]],
    [160, 75, 80], "Rangka kayu, pelapis sintetis", "Baik (contoh demo)", "available", 450000),
  p("bar-stool-adjustable", "Bar Stool Tinggi Adjustable", FUR, "bar-stool",
    "Bar stool dengan tinggi dapat diatur dan sandaran kaki.",
    "Bar stool berputar dengan penyetel tinggi pneumatik dan sandaran kaki. Dirancang untuk area bar dan counter.",
    [["Rentang tinggi dudukan", "60–80 cm"], ["Mekanisme", "Pneumatik, putar 360°"], ["Sandaran kaki", "Ya"]],
    [42, 42, 95], "Baja berlapis krom, dudukan sintetis", "Sangat baik (contoh demo)", "available", 90000),
  p("bar-counter-modular", "Bar Counter Modular 2 Meter", FUR, "bar-counter",
    "Counter bar modular dengan rak penyimpanan bagian bawah.",
    "Bar counter modular yang dapat dirangkai. Dilengkapi rak penyimpanan di sisi dalam. Dimensi dan konfigurasi dikonfirmasi sebelum pengiriman.",
    [["Panjang modul", "200 cm"], ["Penyimpanan", "Rak terbuka sisi dalam"], ["Modular", "Dapat dirangkai"]],
    [200, 60, 105], "Rangka kayu rekayasa, permukaan laminasi", "Baik (contoh demo)", "reserved", 1200000),
  p("set-meja-outdoor", "Set Meja Outdoor + 2 Kursi", FUR, "outdoor-set",
    "Set meja bundar dan dua kursi untuk area teras atau outdoor.",
    "Set outdoor ringan berbahan tahan cuaca untuk teras dan area semi-terbuka. Perawatan mudah.",
    [["Isi set", "1 meja + 2 kursi"], ["Tahan cuaca", "Untuk area semi-terbuka"], ["Diameter meja", "70 cm"]],
    [70, 70, 74], "Aluminium bubuk-cat", "Baik (contoh demo)", "available", 500000),
  p("counter-kasir", "Counter Kasir Komersial", FUR, "cashier-counter",
    "Counter kasir dengan laci dan ruang kabel tersembunyi.",
    "Counter kasir dengan permukaan kerja luas, ruang untuk perangkat POS, dan laci penyimpanan. Lubang kabel tersembunyi.",
    [["Lubang kabel", "Ya"], ["Laci", "1 laci terkunci"], ["Permukaan", "Tahan panas dan goresan"]],
    [140, 60, 105], "Kayu rekayasa, top laminasi", "Sangat baik (contoh demo)", "available", 800000),

  p("kompor-gas-4-tungku", "Kompor Gas 4 Tungku + Oven Bawah", KIT, "stove",
    "Kompor gas komersial 4 tungku dengan oven di bagian bawah.",
    "Kompor gas empat tungku berbahan stainless dengan oven bawah. Cocok untuk dapur restoran dan tenant dengan menu tumis dan rebus.",
    [["Jumlah tungku", "4"], ["Bahan bakar", "LPG / gas kota (dikonfirmasi)"], ["Oven bawah", "Ya"]],
    [90, 80, 85], "Stainless steel", "Baik (contoh demo)", "available", 600000),
  p("deep-fryer-ganda", "Deep Fryer Ganda", KIT, "fryer",
    "Fryer listrik dua bak dengan kontrol suhu terpisah.",
    "Fryer dua bak dengan kontrol suhu terpisah. Cocok untuk menu gorengan dengan kebutuhan dua jenis produk sekaligus.",
    [["Jumlah bak", "2"], ["Kontrol suhu", "Terpisah per bak"], ["Daya", "Contoh: 2 × 3 kW (dikonfirmasi)"]],
    [60, 55, 40], "Stainless steel", "Baik (contoh demo)", "rented", 550000),
  p("oven-konveksi-5-tray", "Oven Konveksi 5 Tray", KIT, "oven",
    "Oven konveksi 5 tray untuk roti, kue, dan pastry.",
    "Oven konveksi listrik dengan lima tray dan kontrol suhu serta timer. Pas untuk produksi bakery skala kecil hingga menengah.",
    [["Kapasitas", "5 tray"], ["Kontrol", "Suhu dan timer"], ["Tipe", "Konveksi listrik"]],
    [80, 75, 70], "Stainless steel", "Sangat baik (contoh demo)", "available", 900000),
  p("meja-kerja-stainless", "Meja Kerja Stainless Steel", KIT, "worktable",
    "Meja kerja stainless dengan rak bawah dan backsplash.",
    "Meja persiapan dapur dengan permukaan stainless higienis, rak bawah, dan backsplash untuk melindungi dinding.",
    [["Rak bawah", "Ya"], ["Backsplash", "Ya"], ["Kaki", "Dapat disetel tinggi"]],
    [150, 70, 90], "Stainless steel", "Sangat baik (contoh demo)", "available", 400000),
  p("sink-stainless-2-bak", "Sink Stainless 2 Bak", KIT, "sink",
    "Sink dapur komersial dua bak dengan rak pengering.",
    "Sink dua bak untuk mencuci dan membilas. Dilengkapi keran tinggi dan rak bawah.",
    [["Jumlah bak", "2"], ["Keran", "Tinggi, putar"], ["Rak bawah", "Ya"]],
    [150, 65, 90], "Stainless steel", "Baik (contoh demo)", "available", 450000),
  p("exhaust-hood-stainless", "Exhaust Hood Stainless", KIT, "hood",
    "Hood penyedot asap dengan filter baffle yang mudah dilepas.",
    "Exhaust hood dengan filter baffle yang mudah dibersihkan. Instalasi saluran dikonfirmasi pada tahap survei.",
    [["Filter", "Baffle stainless"], ["Lampu", "Ya"], ["Instalasi", "Dikonfirmasi saat survei"]],
    [150, 80, 55], "Stainless steel", "Baik (contoh demo)", "available", 700000),
  p("chiller-freezer-2-pintu", "Chiller/Freezer 2 Pintu", KIT, "chiller",
    "Lemari pendingin dua pintu untuk bahan baku dan produk.",
    "Lemari pendingin dua pintu berbahan stainless untuk penyimpanan bahan baku. Pilihan mode chiller atau freezer dikonfirmasi saat pemesanan.",
    [["Pintu", "2"], ["Mode", "Chiller / freezer (dikonfirmasi)"], ["Rak", "Dapat disetel"]],
    [130, 80, 200], "Stainless steel", "Sangat baik (contoh demo)", "available", 1100000),
  p("dishwasher-undercounter", "Dishwasher Undercounter", KIT, "dishwasher",
    "Mesin cuci piring undercounter untuk dapur kompak.",
    "Dishwasher undercounter dengan siklus cepat. Cocok untuk kafe dan tenant dengan ruang dapur terbatas. Kebutuhan air dan listrik dikonfirmasi saat survei.",
    [["Tipe", "Undercounter"], ["Siklus", "Cepat"], ["Kebutuhan instalasi", "Dikonfirmasi saat survei"]],
    [60, 60, 85], "Stainless steel", "Baik (contoh demo)", "available", 1300000),

  p("mesin-espresso-2-group", "Mesin Espresso 2 Group", BEV, "espresso",
    "Mesin espresso semi-otomatis dua group head.",
    "Mesin espresso dua group dengan steam wand. Cocok untuk coffee shop dengan volume menengah. Barista dan pelatihan tidak termasuk.",
    [["Group head", "2"], ["Steam wand", "Ya"], ["Sambungan air", "Direct plumb / tangki (dikonfirmasi)"]],
    [75, 55, 52], "Stainless steel dan panel baja", "Sangat baik (contoh demo)", "available", 1800000),
  p("grinder-kopi-komersial", "Grinder Kopi Komersial", BEV, "grinder",
    "Grinder dengan burr datar dan pengaturan kehalusan presisi.",
    "Grinder komersial dengan hopper besar dan pengaturan kehalusan bertahap.",
    [["Hopper", "Contoh: 1 kg"], ["Burr", "Datar"], ["Pengaturan", "Bertahap"]],
    [22, 30, 60], "Aluminium dan baja", "Baik (contoh demo)", "available", 450000),
  p("blender-komersial", "Blender Komersial", BEV, "blender",
    "Blender berdaya tinggi untuk smoothie dan minuman blended.",
    "Blender komersial dengan pitcher kapasitas besar untuk smoothie, frappe, dan minuman blended lainnya.",
    [["Kapasitas pitcher", "Contoh: 2 liter"], ["Kontrol", "Variabel"], ["Peredam suara", "Tidak termasuk"]],
    [22, 24, 50], "Plastik tahan benturan, bilah stainless", "Baik (contoh demo)", "available", 350000),
  p("ice-maker-50kg", "Ice Maker 50 kg/hari", BEV, "icemaker",
    "Mesin pembuat es kubus dengan bin penyimpanan.",
    "Ice maker kubus dengan bin penyimpanan terintegrasi. Cocok untuk kafe dan gerai minuman. Kebutuhan pembuangan air dikonfirmasi.",
    [["Produksi", "Contoh: 50 kg/hari"], ["Bentuk es", "Kubus"], ["Kebutuhan instalasi", "Air masuk dan pembuangan"]],
    [50, 60, 90], "Stainless steel", "Sangat baik (contoh demo)", "reserved", 1000000),
  p("juicer-komersial", "Juicer Komersial", BEV, "juicer",
    "Juicer dengan corong lebar untuk buah utuh.",
    "Juicer komersial dengan corong lebar dan wadah ampas besar untuk jus segar harian.",
    [["Corong", "Lebar, buah utuh"], ["Wadah ampas", "Besar"], ["Daya", "Dikonfirmasi"]],
    [30, 40, 60], "Stainless steel dan plastik food grade", "Baik (contoh demo)", "available", 300000),

  p("showcase-kue-kaca", "Showcase Kue Kaca", DIS, "showcase",
    "Showcase kaca berpendingin untuk kue dan pastry.",
    "Showcase kaca dengan pendingin dan pencahayaan LED untuk memajang kue dan pastry secara menarik dan higienis.",
    [["Rak", "2 rak kaca"], ["Pencahayaan", "LED"], ["Pendingin", "Ya"]],
    [120, 65, 120], "Kaca tempered, rangka baja", "Sangat baik (contoh demo)", "available", 750000),
  p("display-pendingin-minuman", "Display Pendingin Minuman", DIS, "display-fridge",
    "Lemari display berpintu kaca untuk minuman dingin.",
    "Display pendingin pintu kaca satu pintu dengan lampu LED dan rak dapat disetel.",
    [["Pintu", "1 pintu kaca"], ["Rak", "4, dapat disetel"], ["Pencahayaan", "LED"]],
    [65, 65, 190], "Rangka baja, kaca tempered", "Baik (contoh demo)", "available", 900000),
  p("food-warmer-kaca", "Food Warmer Kaca", DIS, "warmer",
    "Penghangat makanan berkaca untuk display di counter.",
    "Food warmer dengan kaca depan dan lampu penghangat untuk menjaga suhu makanan siap saji.",
    [["Pemanas", "Lampu dan elemen listrik"], ["Rak", "Dapat dilepas"], ["Kontrol suhu", "Ya"]],
    [90, 50, 60], "Stainless steel dan kaca", "Baik (contoh demo)", "available", 500000),
  p("rak-display-roti", "Rak Display Roti", DIS, "bread-rack",
    "Rak display roti bertingkat dengan nampan.",
    "Rak display bertingkat untuk roti dan kue kering, dilengkapi nampan dan roda berkunci.",
    [["Tingkat", "4"], ["Roda", "Berkunci"], ["Nampan", "Termasuk"]],
    [80, 45, 160], "Rangka kayu dan baja", "Baik (contoh demo)", "available", 250000),
];

/** Demo recommendation slugs per business type. These are suggestions, never fixed packages. */
export const recommendations: Record<BusinessTypeSlug, string[]> = {
  "coffee-shop": [
    "mesin-espresso-2-group", "grinder-kopi-komersial", "blender-komersial", "ice-maker-50kg",
    "showcase-kue-kaca", "display-pendingin-minuman", "meja-makan-kayu-4-orang",
    "kursi-kafe-stackable", "bar-stool-adjustable", "bar-counter-modular", "counter-kasir",
    "sofa-lounge-2-dudukan", "chiller-freezer-2-pintu",
  ],
  bakery: [
    "oven-konveksi-5-tray", "meja-kerja-stainless", "showcase-kue-kaca", "rak-display-roti",
    "chiller-freezer-2-pintu", "sink-stainless-2-bak", "counter-kasir",
    "meja-makan-kayu-4-orang", "kursi-kafe-stackable",
  ],
  restoran: [
    "kompor-gas-4-tungku", "deep-fryer-ganda", "oven-konveksi-5-tray", "meja-kerja-stainless",
    "sink-stainless-2-bak", "exhaust-hood-stainless", "chiller-freezer-2-pintu",
    "dishwasher-undercounter", "meja-makan-kayu-4-orang", "kursi-kafe-stackable",
    "sofa-lounge-2-dudukan", "counter-kasir", "food-warmer-kaca",
  ],
  "tenant-fnb": [
    "meja-kerja-stainless", "kompor-gas-4-tungku", "deep-fryer-ganda", "chiller-freezer-2-pintu",
    "sink-stainless-2-bak", "counter-kasir", "food-warmer-kaca", "display-pendingin-minuman",
    "meja-makan-kayu-4-orang", "kursi-kafe-stackable",
  ],
};

export const durationOptions = [1, 3, 6, 12] as const;

export const getProduct = (slug: string) => products.find((x) => x.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getBusinessType = (slug: string) => businessTypes.find((b) => b.slug === slug);
export const isBusinessTypeSlug = (s: string | null | undefined): s is BusinessTypeSlug =>
  !!s && businessTypes.some((b) => b.slug === s);

export function relatedProducts(product: Product, limit = 4): Product[] {
  const same = products.filter((x) => x.slug !== product.slug && x.categorySlug === product.categorySlug);
  const other = products.filter((x) => x.slug !== product.slug && x.categorySlug !== product.categorySlug);
  return [...same, ...other].slice(0, limit);
}
