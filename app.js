/* ==========================================================================
   Bersatu Store — Katalog Lengkap 1.446 Produk (1.441 Busana & Pelengkap)
   13 Subkategori · Ilustrasi Garmen SVG Berlapis · Swatch Interaktif
   ========================================================================== */

(() => {
  'use strict';

  const FREE_SHIPPING_THRESHOLD = 500000;
  const TAX_RATE = 0.11; // PPN 11%
  const COD_MAX_TOTAL = 1000000;
  const STORAGE_KEYS = {
    cart: 'bersatu_store_cart_v1',
    wishlist: 'bersatu_store_wishlist_v1',
    promo: 'bersatu_store_promo_v1',
    showTax: 'bersatu_store_show_tax_v1',
  };

  /* ---------- Produk Kurasi Foto Studio (Unggulan) ---------- */
  const FEATURED_PRODUCTS = [
    {
      id: 'kemeja-linen-sage',
      sku: 'BRS-PK-001',
      name: 'Kemeja Linen Sage',
      category: 'Pakaian',
      subCategory: 'Kemeja',
      price: 389000,
      comparePrice: 459000,
      rating: 4.9,
      reviews: 142,
      stock: 18,
      badge: 'Terlaris',
      image: 'olive_sage_linen_shirt_studio_1798429651058.jpg',
      materialShort: 'Linen 165 gsm',
      colors: [
        { name: 'Sage Zaitun', hex: '#7f8970' },
        { name: 'Putih Tulang', hex: '#ebe6dc' },
        { name: 'Arang', hex: '#393b39' },
      ],
      sizes: ['S', 'M', 'L', 'XL'],
      description:
        'Kemeja potongan santai berbahan 100% linen serat panjang yang sejuk di iklim tropis. Dilengkapi kancing cangkang alami dan jahitan ganda yang tahan cuci berkali-kali.',
      specs: {
        Material: '100% Linen 165 gsm',
        Potongan: 'Relaxed Fit Unisex',
        Perawatan: 'Cuci air dingin, setrika uap',
        Asal: 'Bandung, Indonesia',
      },
    },
    {
      id: 'tote-kulit-nabati',
      sku: 'BRS-TS-002',
      name: 'Tote Bag Kulit Nabati',
      category: 'Tas & Harian',
      subCategory: null,
      price: 749000,
      comparePrice: null,
      rating: 4.9,
      reviews: 96,
      stock: 7,
      badge: 'Baru',
      image: 'cognac_leather_tote_bag_1798429643519.jpg',
      materialShort: 'Kulit Nabati',
      colors: [
        { name: 'Cognac', hex: '#9b5a34' },
        { name: 'Espresso', hex: '#3c2a21' },
      ],
      sizes: ['One Size (34×31×12 cm)'],
      description:
        'Tas kerja terstruktur dari kulit sapi samak nabati (vegetable-tanned) tanpa pelapis sintetis berlebih. Kompartemen utama muat laptop hingga 14 inci dengan pengait kuningan solid.',
      specs: {
        Material: 'Kulit Nabati Full-Grain',
        Kapasitas: 'Laptop 14" + dokumen A4',
        Berat: '680 gram',
        Asal: 'Yogyakarta, Indonesia',
      },
    },
    {
      id: 'mug-keramik-set',
      sku: 'BRS-RM-003',
      name: 'Set Mug Keramik Stoneware',
      category: 'Rumah & Meja',
      subCategory: null,
      price: 185000,
      comparePrice: 220000,
      rating: 4.8,
      reviews: 214,
      stock: 26,
      badge: 'Terlaris',
      image: 'minimalist_ceramic_mugs_ecommerce_1798429643808.jpg',
      materialShort: 'Stoneware 320 ml',
      colors: [
        { name: 'Gading & Hijau Hutan', hex: '#344c40' },
        { name: 'Gading Ganda', hex: '#e9e4d8' },
      ],
      sizes: ['Set 2 pcs (320 ml)'],
      description:
        'Sepasang mug keramik buatan tangan yang dibakar pada suhu 1.240°C untuk ketahanan optimal terhadap panas. Glasir matte bebas timbal dengan alas tanah liat ekspos yang hangat.',
      specs: {
        Material: 'Stoneware Bakar Tinggi',
        Kapasitas: '2 × 320 ml',
        Aman: 'Microwave & Dishwasher',
        Asal: 'Bali, Indonesia',
      },
    },
    {
      id: 'lampu-meja-keramik',
      sku: 'BRS-RM-004',
      name: 'Lampu Meja Keramik Kubah',
      category: 'Rumah & Meja',
      subCategory: null,
      price: 529000,
      comparePrice: null,
      rating: 4.9,
      reviews: 63,
      stock: 4,
      badge: 'Stok Terbatas',
      image: 'minimalist_ceramic_table_lamp_1798429647092.jpg',
      materialShort: 'Keramik & Linen',
      colors: [{ name: 'Oatmeal Alami', hex: '#ded7c8' }],
      sizes: ['Ø 28 × T 38 cm'],
      description:
        'Lampu aksen pahatan dengan kaki keramik bertekstur pasir dan kap kubah kain linen tenun yang meredam cahaya menjadi hangat. Cocok untuk meja kerja maupun nakas kamar tidur.',
      specs: {
        Material: 'Keramik & Linen Tenun',
        Bohlam: 'LED E27 5W Warm White (termasuk)',
        Kabel: 'Kabel kain 1,8 m + sakelar',
        Asal: 'Jakarta & Jepara',
      },
    },
    {
      id: 'botol-termos-baja',
      sku: 'BRS-TS-005',
      name: 'Botol Termos Baja 550 ml',
      category: 'Tas & Harian',
      subCategory: null,
      price: 239000,
      comparePrice: null,
      rating: 4.8,
      reviews: 178,
      stock: 32,
      badge: null,
      image: 'matte_green_tumbler_studio_1798429651618.jpg',
      materialShort: 'Stainless 304',
      colors: [
        { name: 'Hijau Hutan', hex: '#234237' },
        { name: 'Abu Batu', hex: '#767a77' },
      ],
      sizes: ['550 ml'],
      description:
        'Tumbler insulasi vakum dinding ganda berbahan baja tahan karat food-grade 304. Menjaga minuman dingin hingga 24 jam atau panas hingga 12 jam tanpa embun di permukaan luar.',
      specs: {
        Material: 'Stainless Steel 304 (BPA-Free)',
        Insulasi: 'Dingin 24 jam / Panas 12 jam',
        Berat: '310 gram',
        Asal: 'Kurasi Bersatu',
      },
    },
    {
      id: 'paket-meja-harian',
      sku: 'BRS-BD-006',
      name: 'Paket Kurasi "Meja & Harian"',
      category: 'Paket Bundling',
      subCategory: null,
      price: 779000,
      comparePrice: 953000,
      rating: 5.0,
      reviews: 41,
      stock: 5,
      badge: 'Bundle',
      isBundle: true,
      bundleImages: [
        'minimalist_ceramic_table_lamp_1798429647092.jpg',
        'minimalist_ceramic_mugs_ecommerce_1798429643808.jpg',
        'matte_green_tumbler_studio_1798429651618.jpg',
      ],
      image: 'minimalist_ceramic_table_lamp_1798429647092.jpg',
      materialShort: '3 Produk Hemat 18%',
      colors: [{ name: 'Set Forest & Oatmeal', hex: '#2e473c' }],
      sizes: ['1 Lampu + 2 Mug + 1 Termos'],
      description:
        'Paket lengkap penyempurna meja kerja dan rutinitas pagi Anda: berisi 1 Lampu Meja Keramik Kubah, 1 Set Mug Keramik Stoneware (2 pcs), dan 1 Botol Termos Baja 550 ml dengan kemasan kado premium.',
      specs: {
        Isi: '3 Produk (total 4 unit)',
        NilaiNormal: 'Rp 953.000',
        Hemat: 'Rp 174.000 (18%)',
        Kemasan: 'Kotak kraft + pelindung aman',
      },
    },
  ];

  /* ---------- Palet Warna & Metadata ---------- */
  const COLOR_PALETTE = [
    { name: 'Hijau Hutan', hex: '#26443a' },
    { name: 'Sage Zaitun', hex: '#7f8970' },
    { name: 'Putih Tulang', hex: '#e8e2d6' },
    { name: 'Arang', hex: '#373938' },
    { name: 'Navy Tua', hex: '#1f3044' },
    { name: 'Coklat Tanah', hex: '#7d563c' },
    { name: 'Terakota', hex: '#a65e3e' },
    { name: 'Krem Pasir', hex: '#d4c5ad' },
    { name: 'Abu Batu', hex: '#787b78' },
    { name: 'Biru Langit', hex: '#6c8ea4' },
    { name: 'Olive Gelap', hex: '#4c5439' },
    { name: 'Mocca Hangat', hex: '#8b6f5b' },
    { name: 'Burgundy', hex: '#662f37' },
    { name: 'Khaki Muda', hex: '#baa888' },
    { name: 'Hitam Pekat', hex: '#242423' },
  ];

  const SERIES = [
    'Nusantara', 'Tropis', 'Atelier', 'Kasual', 'Kota', 'Esensial',
    'Klasik', 'Komuter', 'Studio', 'Pesisir', 'Harian', 'Minimal',
  ];

  const ORIGINS = [
    'Bandung, Indonesia', 'Yogyakarta, Indonesia', 'Solo, Indonesia',
    'Jakarta, Indonesia', 'Pekalongan, Indonesia', 'Garut, Indonesia', 'Bali, Indonesia',
  ];

  /* ---------- 13 Subkategori Busana Lengkap (1.440 item baru) ---------- */
  const CLOTHING_GROUPS = [
    {
      subCategory: 'Kemeja', code: 'KM', icon: 'shirt', count: 150,
      patterns: ['plain', 'stripes', 'check'],
      models: [
        'Kemeja Linen Relaxed', 'Kemeja Oxford Formal', 'Kemeja Poplin Mandarin',
        'Kemeja Flanel Lembut', 'Kemeja Chambray Pendek', 'Kemeja Twill Oversize',
        'Kemeja Katun Resort', 'Kemeja Kerja Regular', 'Kemeja Koko Lengan Panjang',
        'Kemeja Seersucker Ringan',
      ],
      materials: [
        { short: 'Linen 165 gsm', full: '100% Linen 165 gsm', care: 'Cuci air dingin, setrika uap' },
        { short: 'Katun Oxford', full: 'Katun Oxford 180 gsm', care: 'Cuci mesin lembut, hindari pemutih' },
        { short: 'Poplin Organik', full: 'Katun Poplin Organik 140 gsm', care: 'Cuci air dingin, jemur teduh' },
        { short: 'Flanel Twill', full: 'Katun Flanel 210 gsm', care: 'Cuci terbalik suhu normal' },
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'], priceMin: 219000, priceMax: 449000,
      fit: 'Regular / Relaxed Fit',
    },
    {
      subCategory: 'Kaos & Polo', code: 'KP', icon: 'tee', count: 150,
      patterns: ['plain', 'stripes'],
      models: [
        'Kaos Katun Combed 24s', 'Kaos Heavyweight Boxy', 'Polo Pique Rajut',
        'Kaos Henley Lengan Pendek', 'Kaos Raglan Dua Warna', 'Kaos Lengan Panjang Rib',
        'Polo Kerah Mandarin', 'Kaos Saku Dada Minimalis', 'Kaos Supima Halus',
        'Kaos Oversize Drop Shoulder',
      ],
      materials: [
        { short: 'Combed 24s', full: '100% Katun Combed 24s (190 gsm)', care: 'Cuci terbalik air dingin' },
        { short: 'Heavyweight 260 gsm', full: 'Katun Carded 260 gsm', care: 'Jangan gunakan pengering panas' },
        { short: 'Pique Katun', full: 'Katun Pique Knit 220 gsm', care: 'Cuci lembut, setrika suhu sedang' },
        { short: 'Bambu Katun', full: 'Campuran Katun & Serat Bambu', care: 'Cuci tangan/mesin lembut' },
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'], priceMin: 99000, priceMax: 239000,
      fit: 'Unisex Regular / Boxy',
    },
    {
      subCategory: 'Jaket & Luaran', code: 'JK', icon: 'jacket', count: 140,
      patterns: ['plain', 'check'],
      models: [
        'Jaket Kanvas Chore', 'Overshirt Katun Twill', 'Jaket Bomber Ringan',
        'Blazer Linen Santai', 'Jaket Harrington Klasik', 'Jaket Coach Minimalis',
        'Hoodie Fleece 320 gsm', 'Jaket Utility 4 Saku', 'Parka Tahan Gerimis',
        'Kimono Outer Twill',
      ],
      materials: [
        { short: 'Kanvas 10 oz', full: 'Katun Kanvas Heavy 10 oz', care: 'Cuci terpisah, jemur gantung' },
        { short: 'Twill Tahan Angin', full: 'Katun Twill Brushed 270 gsm', care: 'Cuci lembut suhu rendah' },
        { short: 'Fleece Katun', full: 'Cotton Fleece 320 gsm', care: 'Cuci terbalik, keringkan datar' },
        { short: 'Linen Blend', full: 'Linen 55% & Katun 45%', care: 'Dry clean atau cuci lembut' },
      ],
      sizes: ['S', 'M', 'L', 'XL'], priceMin: 289000, priceMax: 689000,
      fit: 'Relaxed Layering Fit',
    },
    {
      subCategory: 'Celana', code: 'CL', icon: 'pants', count: 140,
      patterns: ['plain', 'stripes'],
      models: [
        'Celana Chino Slim', 'Celana Linen Panjang', 'Celana Pendek Twill',
        'Celana Kargo Tapered', 'Celana Bahan Pleated', 'Celana Denim Raw',
        'Celana Ankle Pants', 'Celana Wide Leg Katun', 'Celana Kerja Stretch',
        'Celana Pantai Drawstring',
      ],
      materials: [
        { short: 'Chino Twill', full: 'Katun Twill Stretch 98/2', care: 'Cuci terbalik, hindari pemutih' },
        { short: 'Linen Tropis', full: 'Linen Katun Bernapas 180 gsm', care: 'Cuci air dingin, setrika uap' },
        { short: 'Denim 13 oz', full: 'Selvedge Denim 13 oz', care: 'Cuci jarang dengan air dingin' },
        { short: 'Wool Blend', full: 'Poly-Viscose Ringan Anti Kusut', care: 'Cuci lembut, setrika rendah' },
      ],
      sizes: ['28', '30', '32', '34', '36'], priceMin: 199000, priceMax: 429000,
      fit: 'Slim / Tapered / Wide',
    },
    {
      subCategory: 'Dress & Rok', code: 'DR', icon: 'dress', count: 120,
      patterns: ['plain', 'stripes', 'batik'],
      models: [
        'Dress Midi Linen', 'Dress Kemeja Katun', 'Rok Plisket Minimalis',
        'Rok A-Line Twill', 'Tunik Poplin Modern', 'Dress Maxi Tiered',
        'Rok Wrap Satin Matte', 'Dress Lengan Balon', 'Rok Midi Kancing Depan',
        'Blouse Peplum Alami',
      ],
      materials: [
        { short: 'Linen Alami', full: 'Linen Washed 155 gsm', care: 'Cuci lembut, jemur teduh' },
        { short: 'Katun Poplin', full: 'Katun Poplin Halus 145 gsm', care: 'Setrika uap suhu sedang' },
        { short: 'Rayon Premium', full: 'Rayon Viscose Jatuh Rapi', care: 'Cuci tangan dengan air dingin' },
        { short: 'Twill Ringan', full: 'Katun Twill Soft 195 gsm', care: 'Cuci mesin mode halus' },
      ],
      sizes: ['S', 'M', 'L', 'XL'], priceMin: 219000, priceMax: 489000,
      fit: 'A-Line / Relaxed Silhouette',
    },
    {
      subCategory: 'Batik & Etnik', code: 'BT', icon: 'batik', count: 120,
      patterns: ['batik'],
      models: [
        'Kemeja Batik Parang Halus', 'Kemeja Batik Kawung Modern', 'Blouse Tenun Ikat',
        'Outer Lurik Jogja', 'Kemeja Batik Mega Mendung', 'Tunik Batik Sogan',
        'Kemeja Koko Tenun', 'Rok Lilit Batik Cap', 'Outer Endek Bali',
        'Kemeja Batik Sekar Jagad',
      ],
      materials: [
        { short: 'Katun Primisima', full: 'Katun Primisima Batik Cap', care: 'Cuci tangan dengan lerak/sabun lembut' },
        { short: 'Tenun ATBM', full: 'Tenun Ikat Alat Tenun Bukan Mesin', care: 'Jemur di tempat teduh' },
        { short: 'Lurik Katun', full: 'Lurik Tradisional Benang Katun', care: 'Hindari pemutih dan peras kuat' },
        { short: 'Dobby Batik', full: 'Katun Dobby Motif Timbul', care: 'Setrika bagian dalam suhu sedang' },
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'], priceMin: 229000, priceMax: 549000,
      fit: 'Modern Tailored Fit',
    },
    {
      subCategory: 'Rajut & Sweater', code: 'RJ', icon: 'knit', count: 100,
      patterns: ['knit', 'stripes'],
      models: [
        'Sweater Crewneck Rajut', 'Cardigan Kancing Kayu', 'Vest Rajut Kabel',
        'Turtleneck Halus', 'Knit Pullover Santai', 'Cardigan V-Neck Tipis',
        'Sweater Waffle Knit', 'Pullover Kerah Polo Rajut', 'Shrug Rajut Minimalis',
        'Sweater Raglan Ribbed',
      ],
      materials: [
        { short: 'Rajut Katun 12G', full: '100% Cotton Yarn 12 Gauge', care: 'Cuci datar, jangan digantung basah' },
        { short: 'Merino Blend', full: 'Campuran Wol Merino & Katun', care: 'Cuci tangan air dingin' },
        { short: 'Acrylic Soft', full: 'Fine Knit Anti Gatal', care: 'Gunakan kantong cuci lembut' },
        { short: 'Waffle Knit', full: 'Katun Waffle 280 gsm', care: 'Keringkan di permukaan datar' },
      ],
      sizes: ['S', 'M', 'L', 'XL'], priceMin: 249000, priceMax: 469000,
      fit: 'Regular / Relaxed Knit',
    },
    {
      subCategory: 'Olahraga & Aktif', code: 'OL', icon: 'sport', count: 100,
      patterns: ['plain', 'stripes'],
      models: [
        'Kaos Dry-Fit Ringan', 'Celana Jogger Stretch', 'Jaket Windbreaker Lipat',
        'Short Running 2-in-1', 'Longsleeve UV Protection', 'Tank Top Bernapas',
        'Celana Training Tapered', 'Hoodie Olahraga Tipis', 'Kaos Kompresi Aktif',
        'Jaket Tracksuit Minimalis',
      ],
      materials: [
        { short: 'Dry-Fit Daur Ulang', full: 'Poliester Daur Ulang Quick-Dry', care: 'Cuci air dingin tanpa pelembut' },
        { short: 'Nylon Spandex', full: '4-Way Stretch Nylon Spandex', care: 'Jemur teduh, jangan disetrika' },
        { short: 'Micro Ripstop', full: 'Ripstop Ultra-Ringan Tahan Angin', care: 'Cuci lembut suhu rendah' },
        { short: 'UPF 50+ Jersey', full: 'Active Jersey Anti-UV UPF 50+', care: 'Cuci mesin air dingin' },
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'], priceMin: 129000, priceMax: 319000,
      fit: 'Athletic Ergonomic Fit',
    },
    /* --- 5 Kategori Baru yang Sebelumnya Kurang --- */
    {
      subCategory: 'Hijab & Muslim', code: 'HJ', icon: 'hijab', count: 100,
      patterns: ['plain', 'batik'],
      models: [
        'Hijab Pashmina Ceruty', 'Hijab Voal Laser Cut', 'Gamis Linen Minimalis',
        'Koko Kurta Modern', 'Mukena Katun Jepang', 'Khimar Instan Premium',
        'Tunik Syar\'i Santai', 'Bergo Rayon Adem', 'Kaftan Rayon Alami',
        'Sarung Tenun Halus',
      ],
      materials: [
        { short: 'Voal Ultrafine', full: 'Katun Voal Ultrafine Tegak di Dahi', care: 'Cuci tangan lembut, setrika rendah' },
        { short: 'Ceruty Babydoll', full: 'Ceruty Babydoll Jatuh Lembut', care: 'Cuci terpisah air dingin' },
        { short: 'Rayon Viscose', full: 'Rayon Premium Sejuk & Menyerap', care: 'Jangan diperas keras' },
        { short: 'Katun Toyobo', full: 'Katun Toyobo Fodu Tidak Menerawang', care: 'Cuci mesin mode lembut' },
      ],
      sizes: ['All Size', 'S', 'M', 'L', 'XL'], priceMin: 79000, priceMax: 399000,
      fit: 'Modest Flowing Fit',
    },
    {
      subCategory: 'Sepatu & Sandal', code: 'SP', icon: 'shoes', count: 80,
      patterns: ['plain'],
      models: [
        'Sneakers Kanvas Minimalis', 'Loafers Kulit Nabati', 'Derby Formal Matte',
        'Sandal Kulit Slide', 'Boots Chelsea Suede', 'Running Shoes Ringan',
        'Espadrilles Linen Santai', 'Flat Shoes Kulit Lembut', 'Mules Suede Hangat',
        'Sandal Gunung Ergonomis',
      ],
      materials: [
        { short: 'Kanvas 12 oz', full: 'Upper Kanvas 12 oz + Sol Karet Vulkanisir', care: 'Bersihkan sikat halus & lap lembap' },
        { short: 'Kulit Full-Grain', full: 'Kulit Sapi Nabati + Insole Busa Memori', care: 'Oles balsam kulit berkala' },
        { short: 'Suede Lembut', full: 'Micro-Suede Halus + Sol Anti Slip', care: 'Sikat khusus suede, hindari air' },
        { short: 'Mesh Bernapas', full: 'Engineered Mesh + Midsole EVA Ringan', care: 'Cuci manual, jemur tidak langsung' },
      ],
      sizes: ['38', '39', '40', '41', '42', '43', '44'], priceMin: 189000, priceMax: 789000,
      fit: 'True to Size (Standard)',
    },
    {
      subCategory: 'Pakaian Dalam & Tidur', code: 'TD', icon: 'sleepwear', count: 80,
      patterns: ['plain', 'stripes', 'check'],
      models: [
        'Piyama Katun Poplin Set', 'Boxer Modal Adem', 'Kaos Dalam Rib Katun',
        'Kimono Rumah Linen', 'Celana Tidur Flanel', 'Loungewear Set Knit',
        'Daster Rayon Alami', 'Kemeja Tidur Lengan Pendek', 'Short Lounge Katun',
        'Setelan Santai Rumah',
      ],
      materials: [
        { short: 'Modal Lenzing', full: '95% Serat Modal Alami + 5% Spandex', care: 'Cuci lembut air dingin' },
        { short: 'Poplin Dingin', full: '100% Katun Poplin Bernapas', care: 'Cuci mesin siklus halus' },
        { short: 'Rayon Adem', full: 'Rayon Twill Jatuh & Sejuk', care: 'Cuci tangan/mesin pelindung' },
        { short: 'Flanel Lembut', full: 'Katun Flanel Brushed Nyaman', care: 'Setrika suhu rendah' },
      ],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'], priceMin: 69000, priceMax: 299000,
      fit: 'Comfort Relaxed Fit',
    },
    {
      subCategory: 'Aksesori & Pelengkap', code: 'AK', icon: 'accessory', count: 80,
      patterns: ['plain', 'stripes', 'check'],
      models: [
        'Topi Baseball Twill', 'Bucket Hat Kanvas', 'Ikat Pinggang Kulit Nabati',
        'Syal Linen Tenun', 'Kaus Kaki Ribbed (3 Pasang)', 'Beanie Rajut Halus',
        'Dasi Sutra Matte', 'Tas Pinggang Kanvas', 'Sapu Tangan Katun Organik',
        'Dompet Kartu Kulit Tipis',
      ],
      materials: [
        { short: 'Katun Twill', full: 'Katun Twill Tebal & Gesper Kuningan', care: 'Lap lembap atau cuci tangan' },
        { short: 'Kulit Nabati', full: 'Kulit Sapi Samak Nabati Asli', care: 'Simpan kering, beri pelembap kulit' },
        { short: 'Linen Tenun', full: '100% Linen Tenun Serat Halus', care: 'Cuci lembut, setrika uap' },
        { short: 'Katun Combed', full: 'Katun Ribbed Menyerap Keringat', care: 'Cuci suhu normal tanpa pemutih' },
      ],
      sizes: ['One Size'], priceMin: 49000, priceMax: 249000,
      fit: 'Adjustable / Universal',
    },
    {
      subCategory: 'Pakaian Anak', code: 'AN', icon: 'kids', count: 80,
      patterns: ['plain', 'stripes', 'check'],
      models: [
        'Kaos Anak Katun Organik', 'Kemeja Anak Linen', 'Dress Anak Katun',
        'Celana Jogger Anak', 'Jaket Hoodie Anak', 'Set Piyama Anak',
        'Batik Anak Modern', 'Polo Anak Pique', 'Celana Pendek Twill Anak',
        'Cardigan Rajut Anak',
      ],
      materials: [
        { short: 'Katun Organik', full: '100% Katun Organik Hipalergenik', care: 'Cuci deterjen lembut bayi/anak' },
        { short: 'Linen Halus', full: 'Linen Washed Lembut Ramah Kulit', care: 'Cuci air dingin, jemur teduh' },
        { short: 'Combed 30s', full: 'Katun Combed 30s Lembut & Adem', care: 'Cuci terbalik mode halus' },
        { short: 'Fleece Lembut', full: 'Cotton Fleece Ringan Tidak Panas', care: 'Keringkan datar di tempat teduh' },
      ],
      sizes: ['2–3 Thn', '4–5 Thn', '6–7 Thn', '8–9 Thn', '10–12 Thn'], priceMin: 69000, priceMax: 219000,
      fit: 'Comfort Kids Fit',
    },
  ];

  /* ---------- Util Warna untuk Gradient & Shading SVG ---------- */
  function adjustHex(hex, amount) {
    const clean = hex.replace('#', '');
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    const r = clamp(parseInt(clean.slice(0, 2), 16) + amount);
    const g = clamp(parseInt(clean.slice(2, 4), 16) + amount);
    const b = clamp(parseInt(clean.slice(4, 6), 16) + amount);
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }

  function luminance(hex) {
    const clean = hex.replace('#', '');
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return 0.299 * r + 0.587 * g + 0.114 * b;
  }

  let svgUid = 0;

  function buildPatternDef(id, pattern, baseHex) {
    const lum = luminance(baseHex);
    const lineCol = lum > 170 ? 'rgba(20,20,19,0.12)' : 'rgba(255,255,255,0.13)';
    const goldCol = lum > 170 ? 'rgba(155,95,48,0.22)' : 'rgba(232,199,138,0.24)';
    switch (pattern) {
      case 'stripes':
        return `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="2" height="8" fill="${lineCol}"/>
        </pattern>`;
      case 'check':
        return `<pattern id="${id}" width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M0 0 H12 V2 H0 Z M0 0 V12 H2 V0 Z" fill="${lineCol}"/>
          <rect x="6" y="6" width="1" height="6" fill="${lineCol}" opacity="0.6"/>
          <rect x="6" y="6" width="6" height="1" fill="${lineCol}" opacity="0.6"/>
        </pattern>`;
      case 'knit':
        return `<pattern id="${id}" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 4 L4 0 L8 4 M0 8 L4 4 L8 8" stroke="${lineCol}" stroke-width="0.9" fill="none"/>
        </pattern>`;
      case 'batik':
        return `<pattern id="${id}" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M9 1 L17 9 L9 17 L1 9 Z" stroke="${goldCol}" stroke-width="1" fill="none"/>
          <circle cx="9" cy="9" r="2.2" fill="${goldCol}"/>
          <circle cx="0" cy="0" r="1.4" fill="${lineCol}"/>
          <circle cx="18" cy="0" r="1.4" fill="${lineCol}"/>
          <circle cx="0" cy="18" r="1.4" fill="${lineCol}"/>
          <circle cx="18" cy="18" r="1.4" fill="${lineCol}"/>
        </pattern>`;
      default:
        return '';
    }
  }

  /* ---------- Ilustrasi Garmen SVG Berlapis (Studio Flat-Lay) ---------- */
  function renderGarmentSVG(icon, fillHex, pattern = 'plain') {
    const uid = `g${++svgUid}`;
    const lum = luminance(fillHex);
    const light = adjustHex(fillHex, 26);
    const dark = adjustHex(fillHex, -30);
    const deeper = adjustHex(fillHex, -48);
    const stroke = lum > 185 ? 'rgba(20,20,19,0.22)' : 'rgba(15,18,16,0.34)';
    const stitch = lum > 175 ? 'rgba(20,20,19,0.25)' : 'rgba(255,255,255,0.34)';
    const btnFill = lum > 175 ? '#5e564b' : '#f2ede4';
    const hasPat = pattern && pattern !== 'plain';
    const patDef = hasPat ? buildPatternDef(`${uid}_p`, pattern, fillHex) : '';
    const patOverlay = (d) => (hasPat ? `<path d="${d}" fill="url(#${uid}_p)"/>` : '');

    const defs = `<defs>
      <linearGradient id="${uid}_grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${light}"/>
        <stop offset="52%" stop-color="${fillHex}"/>
        <stop offset="100%" stop-color="${dark}"/>
      </linearGradient>
      <linearGradient id="${uid}_shd" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="rgba(0,0,0,0.14)"/>
        <stop offset="22%" stop-color="rgba(0,0,0,0)"/>
        <stop offset="78%" stop-color="rgba(0,0,0,0)"/>
        <stop offset="100%" stop-color="rgba(0,0,0,0.18)"/>
      </linearGradient>
      ${patDef}
    </defs>`;

    const wrap = (inner) => `<svg viewBox="0 0 140 150" fill="none" aria-hidden="true">${defs}${inner}</svg>`;

    switch (icon) {
      case 'shirt':
      case 'batik': {
        const body = 'M46 20 Q70 28 94 20 L124 38 L113 78 L99 73 L99 132 Q70 138 41 132 L41 73 L27 78 L16 38 Z';
        const pat = icon === 'batik' && !hasPat ? buildPatternDef(`${uid}_pb`, 'batik', fillHex) : '';
        return `<svg viewBox="0 0 140 150" fill="none" aria-hidden="true">
          ${defs.replace('</defs>', pat + '</defs>')}
          <path d="${body}" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
          ${icon === 'batik' && !hasPat ? `<path d="${body}" fill="url(#${uid}_pb)"/>` : patOverlay(body)}
          <path d="${body}" fill="url(#${uid}_shd)"/>
          <path d="M51 21 Q70 30 89 21 L89 29 Q70 36 51 29 Z" fill="${deeper}" opacity="0.55"/>
          <rect x="63" y="25" width="14" height="5" rx="1" fill="#f3eee5" opacity="0.9"/>
          <path d="M46 20 L60 40 L70 29 L53 20 Z" fill="${light}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M94 20 L80 40 L70 29 L87 20 Z" fill="${light}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>
          <rect x="66.5" y="30" width="7" height="104" fill="${dark}" opacity="0.22"/>
          <line x1="67" y1="30" x2="67" y2="134" stroke="${stitch}" stroke-width="0.9" stroke-dasharray="2 2"/>
          <line x1="73" y1="30" x2="73" y2="134" stroke="${stitch}" stroke-width="0.9" stroke-dasharray="2 2"/>
          ${[44, 61, 78, 95, 112, 126].map((y) => `<circle cx="70" cy="${y}" r="2.1" fill="${btnFill}" stroke="${stroke}" stroke-width="0.6"/>`).join('')}
          <path d="M79 52 H93 V68 Q86 73 79 68 Z" fill="${dark}" opacity="0.14" stroke="${stitch}" stroke-width="1"/>
          <line x1="79" y1="56" x2="93" y2="56" stroke="${stitch}" stroke-width="0.9"/>
          <path d="M41 73 L41 37" stroke="${stitch}" stroke-width="0.9" opacity="0.7"/>
          <path d="M99 73 L99 37" stroke="${stitch}" stroke-width="0.9" opacity="0.7"/>
          <path d="M27 72 L38 77" stroke="${stitch}" stroke-width="1.1"/>
          <path d="M113 72 L102 77" stroke="${stitch}" stroke-width="1.1"/>
          <path d="M41 128 Q70 134 99 128" stroke="${stitch}" stroke-width="1" stroke-dasharray="2 2"/>
        </svg>`;
      }
      case 'tee':
      case 'sport': {
        const body = 'M48 22 Q70 32 92 22 L124 42 L110 70 L97 62 L97 128 Q70 132 43 128 L43 62 L30 70 L16 42 Z';
        return wrap(`
          <path d="${body}" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
          ${patOverlay(body)}
          <path d="${body}" fill="url(#${uid}_shd)"/>
          <path d="M49 23 Q70 35 91 23 L89 29 Q70 40 51 29 Z" fill="${deeper}" opacity="0.5"/>
          <path d="M48 22 Q70 38 92 22" stroke="${light}" stroke-width="3.6" fill="none" stroke-linecap="round"/>
          <path d="M48 22 Q70 38 92 22" stroke="${stroke}" stroke-width="1.1" fill="none"/>
          <rect x="64" y="29" width="12" height="4" rx="1" fill="#f3eee5" opacity="0.88"/>
          ${icon === 'sport'
            ? `<path d="M48 24 Q60 58 43 126" stroke="${stitch}" stroke-width="1.4" opacity="0.85" fill="none"/>
               <path d="M92 24 Q80 58 97 126" stroke="${stitch}" stroke-width="1.4" opacity="0.85" fill="none"/>
               <rect x="78" y="48" width="12" height="3.2" rx="1.6" fill="${btnFill}" opacity="0.85"/>`
            : `<path d="M78 52 H91 V66 Q84.5 70 78 66 Z" fill="${dark}" opacity="0.12" stroke="${stitch}" stroke-width="0.9"/>
               <path d="M44 62 Q47 44 48 24" stroke="${stitch}" stroke-width="0.9" opacity="0.6" fill="none"/>
               <path d="M96 62 Q93 44 92 24" stroke="${stitch}" stroke-width="0.9" opacity="0.6" fill="none"/>`}
          <path d="M43 123 Q70 127 97 123" stroke="${stitch}" stroke-width="1" stroke-dasharray="2 2" fill="none"/>
          <line x1="29" y1="66" x2="18" y2="45" stroke="${stitch}" stroke-width="0.9" stroke-dasharray="2 2"/>
          <line x1="111" y1="66" x2="122" y2="45" stroke="${stitch}" stroke-width="0.9" stroke-dasharray="2 2"/>
        `);
      }
      case 'jacket': {
        const body = 'M45 18 Q70 25 95 18 L125 40 L118 118 L103 116 L99 62 L99 130 Q70 134 41 130 L41 62 L37 116 L22 118 L15 40 Z';
        return wrap(`
          <path d="${body}" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
          ${patOverlay(body)}
          <path d="${body}" fill="url(#${uid}_shd)"/>
          <path d="M52 20 Q70 29 88 20 L88 32 L52 32 Z" fill="${deeper}" opacity="0.6"/>
          <path d="M45 18 L63 46 L70 30 L52 18 Z" fill="${light}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>
          <path d="M95 18 L77 46 L70 30 L88 18 Z" fill="${light}" stroke="${stroke}" stroke-width="1.2" stroke-linejoin="round"/>
          <line x1="70" y1="30" x2="70" y2="132" stroke="${stroke}" stroke-width="2"/>
          <line x1="70" y1="30" x2="70" y2="132" stroke="${btnFill}" stroke-width="0.9" stroke-dasharray="2 2.5"/>
          <rect x="68" y="38" width="4" height="7" rx="1" fill="#d9d2c5" stroke="${stroke}" stroke-width="0.7"/>
          <path d="M48 76 H63 V98 Q55.5 101 48 98 Z" fill="${dark}" opacity="0.2" stroke="${stitch}" stroke-width="1"/>
          <rect x="47" y="74" width="17" height="6" rx="1.5" fill="${light}" opacity="0.65" stroke="${stroke}" stroke-width="0.9"/>
          <path d="M77 76 H92 V98 Q84.5 101 77 98 Z" fill="${dark}" opacity="0.2" stroke="${stitch}" stroke-width="1"/>
          <rect x="76" y="74" width="17" height="6" rx="1.5" fill="${light}" opacity="0.65" stroke="${stroke}" stroke-width="0.9"/>
          <rect x="22" y="109" width="15" height="7" rx="1" fill="${dark}" opacity="0.35"/>
          <rect x="103" y="109" width="15" height="7" rx="1" fill="${dark}" opacity="0.35"/>
          <rect x="41" y="123" width="58" height="7" rx="1" fill="${dark}" opacity="0.26"/>
        `);
      }
      case 'pants': {
        const body = 'M42 18 H98 L104 132 H76 L70 58 L64 132 H36 Z';
        return wrap(`
          <path d="${body}" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
          ${patOverlay(body)}
          <path d="${body}" fill="url(#${uid}_shd)"/>
          <rect x="41" y="18" width="58" height="11" rx="1.5" fill="${dark}" opacity="0.24" stroke="${stroke}" stroke-width="1.1"/>
          ${[49, 63, 77, 91].map((x) => `<rect x="${x - 1.5}" y="19" width="3" height="9" rx="1" fill="${light}" stroke="${stroke}" stroke-width="0.6"/>`).join('')}
          <circle cx="70" cy="23.5" r="2.2" fill="${btnFill}" stroke="${stroke}" stroke-width="0.7"/>
          <path d="M70 29 V50 Q66 53 64 53" stroke="${stitch}" stroke-width="1.2" fill="none"/>
          <path d="M41 34 Q54 38 54 29" stroke="${stitch}" stroke-width="1.2" fill="none"/>
          <path d="M99 34 Q86 38 86 29" stroke="${stitch}" stroke-width="1.2" fill="none"/>
          <line x1="52" y1="42" x2="49" y2="128" stroke="rgba(255,255,255,0.16)" stroke-width="2.4"/>
          <line x1="88" y1="42" x2="91" y2="128" stroke="rgba(255,255,255,0.16)" stroke-width="2.4"/>
          <rect x="35" y="125" width="29" height="7" rx="1" fill="${dark}" opacity="0.22"/>
          <rect x="76" y="125" width="29" height="7" rx="1" fill="${dark}" opacity="0.22"/>
        `);
      }
      case 'dress': {
        const body = 'M50 18 H62 Q70 30 78 18 H90 L96 44 L86 60 L114 134 Q70 140 26 134 L54 60 L44 44 Z';
        return wrap(`
          <path d="${body}" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
          ${patOverlay(body)}
          <path d="${body}" fill="url(#${uid}_shd)"/>
          <path d="M58 19 Q70 33 82 19" fill="${deeper}" opacity="0.45"/>
          <rect x="52" y="57" width="36" height="6" rx="2" fill="${dark}" opacity="0.32"/>
          <path d="M70 63 Q64 98 54 135" stroke="rgba(0,0,0,0.14)" stroke-width="3" fill="none"/>
          <path d="M70 63 Q76 98 86 135" stroke="rgba(0,0,0,0.14)" stroke-width="3" fill="none"/>
          <path d="M62 63 Q51 98 38 134" stroke="rgba(255,255,255,0.14)" stroke-width="2" fill="none"/>
          <path d="M78 63 Q89 98 102 134" stroke="rgba(255,255,255,0.14)" stroke-width="2" fill="none"/>
          <circle cx="70" cy="40" r="1.9" fill="${btnFill}"/>
          <circle cx="70" cy="50" r="1.9" fill="${btnFill}"/>
          <path d="M28 129 Q70 135 112 129" stroke="${stitch}" stroke-width="1" stroke-dasharray="2 2" fill="none"/>
        `);
      }
      case 'knit': {
        const body = 'M46 20 Q70 30 94 20 L124 42 L117 118 L102 115 L98 60 L98 128 Q70 132 42 128 L42 60 L38 115 L23 118 L16 42 Z';
        return wrap(`
          <path d="${body}" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
          ${patOverlay(body)}
          <path d="${body}" fill="url(#${uid}_shd)"/>
          <path d="M46 20 Q70 37 94 20" stroke="${dark}" stroke-width="7" fill="none" stroke-linecap="round"/>
          <path d="M46 20 Q70 37 94 20" stroke="${stitch}" stroke-width="1.4" stroke-dasharray="2 3" fill="none"/>
          <rect x="42" y="119" width="56" height="9" rx="1.5" fill="${dark}" opacity="0.32"/>
          ${[48, 56, 64, 72, 80, 88].map((x) => `<line x1="${x}" y1="119" x2="${x}" y2="128" stroke="${stitch}" stroke-width="1"/>`).join('')}
          <rect x="23" y="109" width="15" height="8" rx="1" fill="${dark}" opacity="0.32"/>
          <rect x="102" y="109" width="15" height="8" rx="1" fill="${dark}" opacity="0.32"/>
          <path d="M56 50 V112 M70 50 V112 M84 50 V112" stroke="${stitch}" stroke-width="1.1" stroke-dasharray="3 4" opacity="0.55"/>
        `);
      }
      case 'hijab': {
        const body = 'M70 18 C40 18 28 42 28 70 C28 96 42 124 70 132 C98 124 112 96 112 70 C112 42 100 18 70 18 Z';
        return wrap(`
          <path d="${body}" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
          ${patOverlay(body)}
          <path d="M70 18 C40 18 28 42 28 70 C28 96 42 124 70 132" fill="rgba(0,0,0,0.08)"/>
          <ellipse cx="70" cy="54" rx="22" ry="26" fill="#f3efe8" stroke="${stroke}" stroke-width="1.4"/>
          <path d="M50 40 C58 28 82 28 90 40 C83 34 57 34 50 40 Z" fill="${dark}" opacity="0.22"/>
          <path d="M40 72 Q70 96 100 72" stroke="${stitch}" stroke-width="1.6" fill="none"/>
          <path d="M36 90 Q70 116 104 90" stroke="${stitch}" stroke-width="1.2" opacity="0.7" fill="none"/>
          <path d="M44 106 Q70 124 96 106" stroke="${stitch}" stroke-width="1" opacity="0.5" fill="none"/>
        `);
      }
      case 'shoes': {
        const body = 'M16 92 C18 68 38 56 54 50 L62 66 C74 70 86 64 96 58 L120 74 C126 78 126 92 124 98 H16 Z';
        return wrap(`
          <path d="${body}" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M16 96 H124 V108 Q122 114 112 114 H24 Q16 114 16 106 Z" fill="#f3efe7" stroke="${stroke}" stroke-width="1.5"/>
          <line x1="16" y1="103" x2="124" y2="103" stroke="rgba(20,20,19,0.14)" stroke-width="1.4"/>
          <path d="M62 66 C72 78 96 76 110 70" stroke="${stitch}" stroke-width="1.2" fill="none"/>
          ${[66, 76, 86].map((x, i) => `<line x1="${x}" y1="${61 + i * 2}" x2="${x + 6}" y2="${69 + i * 2}" stroke="#f3eee6" stroke-width="2.2" stroke-linecap="round"/>`).join('')}
          <path d="M22 92 Q40 72 58 60" stroke="rgba(255,255,255,0.22)" stroke-width="2.4" fill="none"/>
          <circle cx="38" cy="84" r="2" fill="${btnFill}" opacity="0.7"/>
          <circle cx="46" cy="80" r="2" fill="${btnFill}" opacity="0.7"/>
        `);
      }
      case 'sleepwear': {
        return wrap(`
          <path d="M36 22 L54 28 L72 22 L92 36 L84 58 L76 54 L76 82 H32 V54 L24 58 L16 36 Z" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>
          ${patOverlay('M36 22 L54 28 L72 22 L92 36 L84 58 L76 54 L76 82 H32 V54 L24 58 L16 36 Z')}
          <path d="M36 22 L48 36 L54 28 L60 36 L72 22" stroke="${btnFill}" stroke-width="1.5" fill="none"/>
          <line x1="54" y1="28" x2="54" y2="82" stroke="${btnFill}" stroke-width="1.2"/>
          <circle cx="54" cy="44" r="1.8" fill="${btnFill}"/><circle cx="54" cy="58" r="1.8" fill="${btnFill}"/><circle cx="54" cy="72" r="1.8" fill="${btnFill}"/>
          <path d="M72 68 H114 L120 132 H98 L93 96 L88 132 H66 Z" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>
          ${patOverlay('M72 68 H114 L120 132 H98 L93 96 L88 132 H66 Z')}
          <rect x="71" y="68" width="44" height="7" rx="1.5" fill="${dark}" opacity="0.28"/>
          <line x1="68" y1="126" x2="88" y2="126" stroke="${btnFill}" stroke-width="1.2"/>
          <line x1="98" y1="126" x2="118" y2="126" stroke="${btnFill}" stroke-width="1.2"/>
        `);
      }
      case 'accessory': {
        return wrap(`
          <path d="M24 72 C24 38 46 24 72 24 C96 24 114 40 116 70 L24 72 Z" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.6" stroke-linejoin="round"/>
          <path d="M24 72 L116 70 C124 78 122 86 106 86 C86 84 52 84 26 84 C16 84 14 78 24 72 Z" fill="${dark}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M72 24 Q58 46 58 72" stroke="${stitch}" stroke-width="1" fill="none"/>
          <path d="M72 24 Q86 46 86 71" stroke="${stitch}" stroke-width="1" fill="none"/>
          <circle cx="72" cy="24" r="3" fill="${dark}" stroke="${stroke}" stroke-width="0.9"/>
          <rect x="30" y="102" width="80" height="14" rx="4" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.4"/>
          <rect x="61" y="99" width="18" height="20" rx="3" fill="#d9c6a3" stroke="${stroke}" stroke-width="1.3"/>
          <rect x="66" y="104" width="8" height="10" rx="1.5" fill="none" stroke="${stroke}" stroke-width="1.1"/>
        `);
      }
      case 'kids':
      default: {
        return wrap(`
          <path d="M52 28 Q70 37 88 28 L112 44 L102 64 L92 58 L92 94 H48 V58 L38 64 L28 44 Z" fill="url(#${uid}_grad)" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>
          ${patOverlay('M52 28 Q70 37 88 28 L112 44 L102 64 L92 58 L92 94 H48 V58 L38 64 L28 44 Z')}
          <path d="M52 28 Q70 40 88 28" stroke="${light}" stroke-width="3" fill="none"/>
          <path d="M48 92 H92 L96 128 H76 L70 108 L64 128 H44 Z" fill="${dark}" stroke="${stroke}" stroke-width="1.5" stroke-linejoin="round"/>
          <rect x="48" y="90" width="44" height="6" rx="2" fill="${deeper}" opacity="0.4"/>
          <circle cx="70" cy="60" r="9" fill="${btnFill}" opacity="0.26"/>
        `);
      }
    }
  }

  function renderThumbHTML(product, colorName, className = 'cart-item-img') {
    if (product.image) {
      return `<img class="${className}" src="${product.image}" alt="${escapeHTML(product.name)}" />`;
    }
    const foundColor = product.colors.find((c) => c.name === colorName) || product.colors[0];
    return `<div class="garment-thumb">${renderGarmentSVG(product.garmentIcon, foundColor.hex, product.pattern)}</div>`;
  }

  /* ---------- PRNG Deterministik ---------- */
  function createSeededRandom(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function generateClothingCatalog() {
    const rand = createSeededRandom(20261228);
    const items = [];
    let globalIdx = 1;

    for (const group of CLOTHING_GROUPS) {
      const priceSpan = group.priceMax - group.priceMin;
      for (let i = 1; i <= group.count; i++) {
        const model = group.models[(i - 1) % group.models.length];
        const series = SERIES[Math.floor((i - 1) / group.models.length + globalIdx) % SERIES.length];
        const primaryIdx = Math.floor(rand() * COLOR_PALETTE.length);
        const colorCount = 2 + Math.floor(rand() * 3);
        const colors = [];
        for (let c = 0; c < colorCount; c++) {
          colors.push(COLOR_PALETTE[(primaryIdx + c * 3) % COLOR_PALETTE.length]);
        }

        const mat = group.materials[Math.floor(rand() * group.materials.length)];
        const pattern = group.patterns[Math.floor(rand() * group.patterns.length)];
        const origin = ORIGINS[Math.floor(rand() * ORIGINS.length)];

        const rawPrice = group.priceMin + rand() * priceSpan;
        const price = Math.round(rawPrice / 5000) * 5000 - 1000;
        const safePrice = Math.max(group.priceMin, price);

        let comparePrice = null;
        if (rand() < 0.38) {
          const markup = 1.12 + rand() * 0.28;
          comparePrice = Math.ceil((safePrice * markup) / 5000) * 5000;
        }

        const stock = Math.floor(3 + rand() * 44);
        const rating = Math.min(5.0, Math.round((4.5 + rand() * 0.5) * 10) / 10);
        const reviews = 12 + Math.floor(rand() * 240);

        let badge = null;
        if (stock <= 5) badge = 'Stok Terbatas';
        else if (reviews >= 200) badge = 'Terlaris';
        else if (i > group.count - 12) badge = 'Baru';

        const sku = `BRS-${group.code}-${String(i).padStart(4, '0')}`;
        const id = `${group.code.toLowerCase()}-${String(i).padStart(4, '0')}`;
        const primaryColor = colors[0];

        items.push({
          id,
          sku,
          name: `${model} · ${series} — ${primaryColor.name}`,
          category: 'Pakaian',
          subCategory: group.subCategory,
          price: safePrice,
          comparePrice,
          rating,
          reviews,
          stock,
          badge,
          isGenerated: true,
          garmentIcon: group.icon,
          pattern,
          materialShort: mat.short,
          image: null,
          colors,
          sizes: group.sizes,
          description: `${model} dari seri ${series} dengan material ${mat.full}. Dirancang untuk kenyamanan iklim tropis Indonesia, potongan rapi untuk aktivitas harian, serta tersedia dalam ${colors.length} pilihan warna.`,
          specs: {
            Subkategori: group.subCategory,
            Material: mat.full,
            Potongan: group.fit,
            Perawatan: mat.care,
            Asal: origin,
          },
        });

        globalIdx++;
      }
    }

    return items;
  }

  const GENERATED_CLOTHING = generateClothingCatalog();
  const PRODUCTS = [...FEATURED_PRODUCTS, ...GENERATED_CLOTHING];
  const PRODUCT_MAP = new Map(PRODUCTS.map((p) => [p.id, p]));
  const TOTAL_CLOTHING_COUNT = PRODUCTS.filter((p) => p.category === 'Pakaian').length;

  const PROMOS = {
    BERSATU10: {
      code: 'BERSATU10', label: 'Diskon 10% (maks. Rp 150.000)',
      type: 'percent', value: 0.1, maxDiscount: 150000, minSubtotal: 0,
    },
    HEMAT50: {
      code: 'HEMAT50', label: 'Potongan Rp 50.000 (min. Rp 350.000)',
      type: 'fixed', value: 50000, minSubtotal: 350000,
    },
    ONGKIRFREE: {
      code: 'ONGKIRFREE', label: 'Gratis ongkir Reguler',
      type: 'free_shipping', value: 0, minSubtotal: 0,
    },
  };

  const SHIPPING_OPTIONS = [
    { id: 'reguler', name: 'Reguler (JNE / J&T)', eta: 'Estimasi 2–4 hari kerja', cost: 18000, freeEligible: true },
    { id: 'ekspres', name: 'Ekspres (SiCepat BEST)', eta: 'Estimasi 1–2 hari kerja', cost: 32000, freeEligible: false },
    { id: 'instan', name: 'Instan / Same-Day', eta: 'Tiba hari ini (Jabodetabek)', cost: 45000, freeEligible: false },
  ];

  const PAYMENT_METHODS = [
    { id: 'qris', name: 'QRIS Instan', desc: 'GoPay, OVO, DANA, ShopeePay & Mobile Banking' },
    { id: 'va', name: 'Virtual Account Bank', desc: 'BCA, Mandiri, BNI, atau BRI (verifikasi otomatis)' },
    { id: 'card', name: 'Kartu Kredit / Debit', desc: 'Visa, Mastercard, dan JCB (3D Secure)' },
    { id: 'cod', name: 'Bayar di Tempat (COD)', desc: 'Berlaku untuk total belanja di bawah Rp 1.000.000' },
  ];

  /* ---------- State ---------- */
  const state = {
    category: 'Semua',
    subCategory: 'Semua',
    priceRange: 'all',
    search: '',
    sort: 'featured',
    inStockOnly: false,
    page: 1,
    perPage: 24,
    cardColors: {}, // Preview warna aktif per kartu produk
    cart: loadJSON(STORAGE_KEYS.cart, []),
    wishlist: loadJSON(STORAGE_KEYS.wishlist, []),
    promoCode: loadJSON(STORAGE_KEYS.promo, null),
    showTax: loadJSON(STORAGE_KEYS.showTax, false),
    shippingId: 'reguler',
    paymentId: 'qris',
    activeProductId: null,
    selectedColor: '',
    selectedSize: '',
    selectedQty: 1,
  };

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(state.cart));
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(state.wishlist));
      localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(state.promoCode));
      localStorage.setItem(STORAGE_KEYS.showTax, JSON.stringify(state.showTax));
    } catch {
      // Abaikan jika penyimpanan lokal dibatasi
    }
  }

  /* ---------- Helpers ---------- */
  const idrFmt = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });
  const numFmt = new Intl.NumberFormat('id-ID');

  const formatIDR = (amount) => idrFmt.format(Math.round(amount));
  const formatNum = (n) => numFmt.format(n);
  const getProduct = (id) => PRODUCT_MAP.get(id) || null;

  function getDiscountPct(product) {
    if (!product.comparePrice || product.comparePrice <= product.price) return 0;
    return Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100);
  }

  function getActiveColorObj(product) {
    const chosenName = state.cardColors[product.id];
    return product.colors.find((c) => c.name === chosenName) || product.colors[0];
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    container.appendChild(el);
    setTimeout(() => {
      el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      setTimeout(() => el.remove(), 260);
    }, 2600);
  }

  /* ---------- Perhitungan Keuangan Akurat ---------- */
  function calculateTotals(shippingId = state.shippingId) {
    const subtotal = state.cart.reduce((sum, item) => {
      const p = getProduct(item.productId);
      return p ? sum + p.price * item.qty : sum;
    }, 0);

    const promo = state.promoCode ? PROMOS[state.promoCode] : null;
    let discount = 0;
    let promoValid = false;
    let promoNote = '';

    if (promo && subtotal > 0) {
      if (subtotal < promo.minSubtotal) {
        promoNote = `Minimal belanja ${formatIDR(promo.minSubtotal)} untuk kode ${promo.code}.`;
      } else {
        promoValid = true;
        if (promo.type === 'percent') {
          discount = Math.min(Math.round(subtotal * promo.value), promo.maxDiscount);
        } else if (promo.type === 'fixed') {
          discount = Math.min(promo.value, subtotal);
        }
        promoNote = `Kode ${promo.code} aktif: ${promo.label}`;
      }
    }

    const afterDiscount = Math.max(0, subtotal - discount);
    const shippingOpt = SHIPPING_OPTIONS.find((s) => s.id === shippingId) || SHIPPING_OPTIONS[0];
    const freeShippingUnlocked =
      afterDiscount >= FREE_SHIPPING_THRESHOLD || (promoValid && promo.type === 'free_shipping');
    const shippingCost = subtotal > 0 ? (shippingOpt.freeEligible && freeShippingUnlocked ? 0 : shippingOpt.cost) : 0;
    const taxAmount = state.showTax ? Math.round(afterDiscount * TAX_RATE) : 0;
    const total = afterDiscount + shippingCost + taxAmount;

    return {
      subtotal, discount, afterDiscount, shippingCost, shippingOpt, freeShippingUnlocked,
      remainingForFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount),
      taxAmount, total, promoValid, promoNote,
      totalQty: state.cart.reduce((sum, item) => sum + item.qty, 0),
    };
  }

  /* ---------- KPI, Kategori & Subkategori ---------- */
  function renderCatalogKPIs() {
    const el = document.getElementById('catalogKpis');
    if (!el) return;
    el.innerHTML = `
      <div class="catalog-kpi"><strong>${formatNum(PRODUCTS.length)}</strong><span>Total produk</span></div>
      <div class="catalog-kpi"><strong>${formatNum(TOTAL_CLOTHING_COUNT)}</strong><span>Busana &amp; pelengkap</span></div>
      <div class="catalog-kpi"><strong>${CLOTHING_GROUPS.length}</strong><span>Subkategori</span></div>
    `;
  }

  function renderCategoryPills() {
    const counts = { Semua: PRODUCTS.length };
    PRODUCTS.forEach((p) => { counts[p.category] = (counts[p.category] || 0) + 1; });
    const categories = ['Semua', 'Pakaian', 'Tas & Harian', 'Rumah & Meja', 'Paket Bundling'];
    document.getElementById('categoryPills').innerHTML = categories
      .map(
        (cat) => `
          <button type="button" role="tab" aria-selected="${state.category === cat}"
            class="pill-btn ${state.category === cat ? 'active' : ''}" data-cat="${escapeHTML(cat)}">
            ${escapeHTML(cat)} <small style="opacity:0.72;font-weight:500;">(${formatNum(counts[cat] || 0)})</small>
          </button>
        `
      )
      .join('');
  }

  function renderSubcatBar() {
    const bar = document.getElementById('subcatBar');
    if (!bar) return;
    const show = state.category === 'Semua' || state.category === 'Pakaian';
    bar.classList.toggle('is-hidden', !show);
    if (!show) return;

    const counts = {};
    PRODUCTS.forEach((p) => {
      if (p.category === 'Pakaian' && p.subCategory) {
        counts[p.subCategory] = (counts[p.subCategory] || 0) + 1;
      }
    });

    const subcats = ['Semua', ...CLOTHING_GROUPS.map((g) => g.subCategory)];
    bar.innerHTML = subcats
      .map((sc) => {
        const count = sc === 'Semua' ? TOTAL_CLOTHING_COUNT : counts[sc] || 0;
        return `
          <button type="button" class="subcat-chip ${state.subCategory === sc ? 'active' : ''}" data-subcat="${escapeHTML(sc)}">
            ${sc === 'Semua' ? 'Semua Busana' : escapeHTML(sc)} (${formatNum(count)})
          </button>
        `;
      })
      .join('');
  }

  /* ---------- Filtering, Sorting & Pagination ---------- */
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (state.category !== 'Semua' && p.category !== state.category) return false;
      if ((state.category === 'Semua' || state.category === 'Pakaian') && state.subCategory !== 'Semua') {
        if (p.subCategory !== state.subCategory) return false;
      }
      if (state.inStockOnly && p.stock <= 5) return false;
      if (state.priceRange === 'under-200' && p.price >= 200000) return false;
      if (state.priceRange === '200-400' && (p.price < 200000 || p.price > 400000)) return false;
      if (state.priceRange === 'over-400' && p.price <= 400000) return false;
      if (q) {
        const colorNames = p.colors.map((c) => c.name).join(' ');
        const hay = `${p.name} ${p.sku} ${p.category} ${p.subCategory || ''} ${p.materialShort || ''} ${colorNames}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (state.sort) {
      case 'price-asc': list = [...list].sort((a, b) => a.price - b.price); break;
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break;
      case 'rating-desc': list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews); break;
      case 'discount-desc': list = [...list].sort((a, b) => getDiscountPct(b) - getDiscountPct(a)); break;
      case 'name-asc': list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'id')); break;
      default: break;
    }
    return list;
  }

  function renderProducts() {
    const grid = document.getElementById('productGrid');
    const countEl = document.getElementById('catalogCount');
    const list = getFilteredProducts();
    const total = list.length;
    const totalPages = Math.max(1, Math.ceil(total / state.perPage));
    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;

    const startIdx = (state.page - 1) * state.perPage;
    const pageItems = list.slice(startIdx, startIdx + state.perPage);

    if (total === 0) {
      countEl.textContent = 'Menampilkan 0 produk';
      grid.innerHTML = `
        <div class="empty-state">
          <h3>Produk tidak ditemukan</h3>
          <p>Coba ubah kata kunci pencarian, subkategori, atau rentang harga.</p>
          <button type="button" class="btn btn-outline btn-sm" id="resetFilterBtn">Reset Semua Filter</button>
        </div>
      `;
      document.getElementById('paginationBar').classList.add('is-hidden');
      const resetBtn = document.getElementById('resetFilterBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'Semua'; state.subCategory = 'Semua'; state.priceRange = 'all';
          state.search = ''; state.sort = 'featured'; state.inStockOnly = false; state.page = 1;
          document.getElementById('searchInput').value = '';
          document.getElementById('searchClear').classList.remove('visible');
          document.getElementById('priceRangeSelect').value = 'all';
          document.getElementById('sortSelect').value = 'featured';
          document.getElementById('inStockOnly').checked = false;
          renderCategoryPills(); renderSubcatBar(); renderProducts();
        });
      }
      return;
    }

    const endNum = Math.min(startIdx + state.perPage, total);
    countEl.textContent = `Menampilkan ${formatNum(startIdx + 1)}–${formatNum(endNum)} dari ${formatNum(total)} produk (Halaman ${state.page}/${formatNum(totalPages)})`;

    grid.innerHTML = pageItems
      .map((p) => {
        const pct = getDiscountPct(p);
        const wishlisted = state.wishlist.includes(p.id);
        const activeColor = getActiveColorObj(p);
        let mediaInner = '';

        if (p.isBundle) {
          mediaInner = `<div class="bundle-collage" data-open-product="${p.id}">
            ${p.bundleImages.map((src, i) => `<img src="${src}" alt="${escapeHTML(p.name)} bagian ${i + 1}" loading="lazy" />`).join('')}
          </div>`;
        } else if (p.image) {
          mediaInner = `<img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" data-open-product="${p.id}" />`;
        } else {
          mediaInner = `<div class="garment-visual" data-open-product="${p.id}">
            ${renderGarmentSVG(p.garmentIcon, activeColor.hex, p.pattern)}
            <div class="garment-label">
              <span>${escapeHTML(p.subCategory || p.category)}</span>
              <span>${escapeHTML(p.materialShort || '')}</span>
            </div>
          </div>`;
        }

        return `
          <article class="product-card">
            <div class="product-media">
              ${mediaInner}
              <div class="product-badges">
                ${pct > 0 ? `<span class="tag tag-sale">Hemat ${pct}%</span>` : ''}
                ${p.badge === 'Terlaris' ? `<span class="tag tag-best">Terlaris</span>` : ''}
                ${p.badge === 'Baru' ? `<span class="tag tag-new">Baru</span>` : ''}
                ${p.stock <= 5 ? `<span class="tag tag-low">Sisa ${p.stock} unit</span>` : ''}
              </div>
              <button type="button" class="wishlist-btn ${wishlisted ? 'active' : ''}" data-toggle-wishlist="${p.id}"
                aria-label="${wishlisted ? 'Hapus dari' : 'Simpan ke'} wishlist" aria-pressed="${wishlisted}">
                <svg viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round">
                  <path d="M12 20.5s-7.5-4.6-9.4-8.8C1.1 8.4 3.1 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.9 0 5.9 3.9 4.4 7.2-1.9 4.2-9.4 8.8-9.4 8.8z"></path>
                </svg>
              </button>
            </div>

            <div class="product-body">
              <div class="product-top-row">
                <span>${escapeHTML(p.subCategory ? `${p.subCategory} · ${p.sku}` : p.category)}</span>
                <span class="rating-inline" aria-label="Rating ${p.rating} dari 5">
                  <svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .9-5 4.8 1.2 7L12 17.8 5.8 21.2 7 14.2 2 9.4l7-.9L12 2z"/></svg>
                  ${p.rating.toFixed(1).replace('.', ',')} (${p.reviews})
                </span>
              </div>

              <h3 class="product-name" data-open-product="${p.id}">${escapeHTML(p.name)}</h3>

              <div class="swatch-row">
                ${p.colors
                  .map(
                    (c) => `
                      <button type="button" class="swatch-btn ${activeColor.name === c.name ? 'active' : ''}"
                        data-card-swatch="${p.id}" data-color-name="${escapeHTML(c.name)}"
                        title="Pilih warna ${escapeHTML(c.name)}" aria-label="Warna ${escapeHTML(c.name)}">
                        <span class="swatch-dot" style="background:${c.hex}"></span>
                      </button>
                    `
                  )
                  .join('')}
                <span class="swatch-label">${escapeHTML(activeColor.name)}</span>
              </div>

              <div class="product-price-row">
                <span class="price-current">${formatIDR(p.price)}</span>
                ${p.comparePrice ? `<span class="price-old">${formatIDR(p.comparePrice)}</span>` : ''}
              </div>

              <div class="product-actions">
                <button type="button" class="btn btn-primary btn-sm" data-quick-add="${p.id}">+ Keranjang</button>
                <button type="button" class="btn btn-outline btn-sm btn-detail" data-open-product="${p.id}">Detail</button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    renderPagination(totalPages, startIdx + 1, endNum, total);
  }

  function renderPagination(totalPages, from, to, total) {
    const bar = document.getElementById('paginationBar');
    if (totalPages <= 1) {
      bar.classList.add('is-hidden');
      return;
    }
    bar.classList.remove('is-hidden');

    const pages = [];
    const current = state.page;
    const addPage = (n) => { if (!pages.includes(n) && n >= 1 && n <= totalPages) pages.push(n); };
    addPage(1);
    for (let i = current - 1; i <= current + 1; i++) addPage(i);
    addPage(totalPages);
    pages.sort((a, b) => a - b);

    let btns = `<button type="button" class="page-btn" data-page="${current - 1}" ${current <= 1 ? 'disabled' : ''} aria-label="Halaman sebelumnya">‹</button>`;
    let prev = 0;
    for (const p of pages) {
      if (prev && p - prev > 1) btns += `<span class="page-ellipsis">…</span>`;
      btns += `<button type="button" class="page-btn ${p === current ? 'active' : ''}" data-page="${p}" ${p === current ? 'aria-current="page"' : ''}>${p}</button>`;
      prev = p;
    }
    btns += `<button type="button" class="page-btn" data-page="${current + 1}" ${current >= totalPages ? 'disabled' : ''} aria-label="Halaman berikutnya">›</button>`;

    bar.innerHTML = `
      <span class="pagination-info">Item <strong>${formatNum(from)}–${formatNum(to)}</strong> dari <strong>${formatNum(total)}</strong></span>
      <div class="pagination-controls">${btns}</div>
      <form class="page-jump" id="pageJumpForm">
        <label for="pageJumpInput">Ke hal.</label>
        <input id="pageJumpInput" type="number" min="1" max="${totalPages}" value="${current}" aria-label="Nomor halaman" />
        <button type="submit" class="page-btn">Buka</button>
      </form>
    `;

    const jumpForm = document.getElementById('pageJumpForm');
    if (jumpForm) {
      jumpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const val = parseInt(document.getElementById('pageJumpInput').value, 10);
        if (!Number.isNaN(val)) {
          state.page = Math.min(totalPages, Math.max(1, val));
          renderProducts();
          document.getElementById('katalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  }

  /* ---------- Cart Operations ---------- */
  function addToCart(productId, color, size, qty = 1) {
    const product = getProduct(productId);
    if (!product) return;

    const chosenColor = color || getActiveColorObj(product).name;
    const chosenSize = size || product.sizes[0];
    const key = `${productId}__${chosenColor}__${chosenSize}`;

    const totalProductInCart = state.cart
      .filter((item) => item.productId === productId)
      .reduce((sum, item) => sum + item.qty, 0);

    if (totalProductInCart + qty > product.stock) {
      showToast(`Stok tersisa ${product.stock} unit untuk ${product.name}.`);
      return;
    }

    const existing = state.cart.find((item) => item.key === key);
    if (existing) existing.qty += qty;
    else state.cart.push({ key, productId, color: chosenColor, size: chosenSize, qty });

    saveState();
    renderCart();
    showToast(`Ditambahkan: ${product.name} · ${chosenColor} (${qty})`);
  }

  function updateCartQty(key, delta) {
    const item = state.cart.find((i) => i.key === key);
    if (!item) return;
    const product = getProduct(item.productId);
    if (!product) return;

    const nextQty = item.qty + delta;
    if (nextQty <= 0) {
      state.cart = state.cart.filter((i) => i.key !== key);
    } else {
      const otherUnits = state.cart
        .filter((i) => i.productId === item.productId && i.key !== key)
        .reduce((sum, i) => sum + i.qty, 0);
      if (otherUnits + nextQty > product.stock) {
        showToast(`Maksimal ${product.stock} unit sesuai stok tersedia.`);
        return;
      }
      item.qty = nextQty;
    }
    saveState();
    renderCart();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((i) => i.key !== key);
    saveState();
    renderCart();
  }

  function renderCart() {
    const t = calculateTotals();
    document.getElementById('cartBadge').textContent = t.totalQty;
    document.getElementById('cartHeaderCount').textContent = `(${t.totalQty})`;

    const progressText = document.getElementById('shippingProgressText');
    const progressBar = document.getElementById('shippingProgressBar');
    if (t.subtotal === 0) {
      progressText.innerHTML = `Gratis ongkir reguler untuk belanja minimal <strong>${formatIDR(FREE_SHIPPING_THRESHOLD)}</strong>.`;
      progressBar.style.width = '0%';
    } else if (t.freeShippingUnlocked) {
      progressText.innerHTML = `Selamat! Anda mendapatkan <strong>gratis ongkir reguler</strong>.`;
      progressBar.style.width = '100%';
    } else {
      const pct = Math.min(100, Math.round((t.afterDiscount / FREE_SHIPPING_THRESHOLD) * 100));
      progressText.innerHTML = `Tambahkan <strong>${formatIDR(t.remainingForFreeShipping)}</strong> lagi untuk gratis ongkir reguler.`;
      progressBar.style.width = `${pct}%`;
    }

    const itemsEl = document.getElementById('cartItems');
    const footerEl = document.getElementById('cartFooter');
    if (state.cart.length === 0) {
      itemsEl.innerHTML = `
        <div class="drawer-empty">
          <h3>Keranjang masih kosong</h3>
          <p>Pilih produk favorit Anda di katalog untuk mulai berbelanja.</p>
          <button type="button" class="btn btn-primary btn-sm" data-close-drawer="cartDrawer" style="margin-top:14px;">Lihat Katalog</button>
        </div>
      `;
      footerEl.style.display = 'none';
      return;
    }

    footerEl.style.display = 'flex';
    itemsEl.innerHTML = state.cart
      .map((item) => {
        const p = getProduct(item.productId);
        if (!p) return '';
        const otherUnits = state.cart
          .filter((i) => i.productId === item.productId && i.key !== item.key)
          .reduce((sum, i) => sum + i.qty, 0);
        const atMax = item.qty + otherUnits >= p.stock;

        return `
          <div class="cart-item">
            ${renderThumbHTML(p, item.color, 'cart-item-img')}
            <div class="cart-item-info">
              <div class="cart-item-head">
                <div>
                  <div class="cart-item-title">${escapeHTML(p.name)}</div>
                  <div class="cart-item-variant">${escapeHTML(item.color)} · ${escapeHTML(item.size)}</div>
                </div>
                <button type="button" class="cart-item-remove" data-remove-item="${escapeHTML(item.key)}">Hapus</button>
              </div>
              <div class="cart-item-bottom">
                <div class="qty-stepper">
                  <button type="button" data-qty-step="${escapeHTML(item.key)}" data-delta="-1" aria-label="Kurangi jumlah">−</button>
                  <span>${item.qty}</span>
                  <button type="button" data-qty-step="${escapeHTML(item.key)}" data-delta="1" aria-label="Tambah jumlah" ${atMax ? 'disabled' : ''}>+</button>
                </div>
                <span class="cart-item-price">${formatIDR(p.price * item.qty)}</span>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    const promoFeedback = document.getElementById('promoFeedback');
    const promoInput = document.getElementById('promoInput');
    if (state.promoCode) {
      promoInput.value = state.promoCode;
      promoFeedback.className = `promo-feedback ${t.promoValid ? 'ok' : 'err'}`;
      promoFeedback.innerHTML = `${escapeHTML(t.promoNote)} <button type="button" id="clearPromoBtn" style="text-decoration:underline;margin-left:6px;font-weight:600;">Hapus</button>`;
      const clr = document.getElementById('clearPromoBtn');
      if (clr) {
        clr.addEventListener('click', () => {
          state.promoCode = null; promoInput.value = ''; saveState(); renderCart();
        });
      }
    } else {
      promoFeedback.textContent = '';
    }

    document.getElementById('showTaxToggle').checked = state.showTax;
    document.getElementById('cartSummaryRows').innerHTML = `
      <div class="summary-row"><span>Subtotal (${t.totalQty} item)</span><span>${formatIDR(t.subtotal)}</span></div>
      ${t.discount > 0 ? `<div class="summary-row discount"><span>Diskon (${escapeHTML(state.promoCode)})</span><span>−${formatIDR(t.discount)}</span></div>` : ''}
      <div class="summary-row"><span>Ongkir Reguler</span><span>${t.shippingCost === 0 ? '<strong style="color:var(--success)">Gratis</strong>' : formatIDR(t.shippingCost)}</span></div>
      ${state.showTax ? `<div class="summary-row"><span>PPN 11%</span><span>${formatIDR(t.taxAmount)}</span></div>` : ''}
      <div class="summary-row total"><span>Total Estimasi</span><span>${formatIDR(t.total)}</span></div>
    `;
  }

  /* ---------- Wishlist ---------- */
  function toggleWishlist(productId) {
    const p = getProduct(productId);
    if (!p) return;
    if (state.wishlist.includes(productId)) {
      state.wishlist = state.wishlist.filter((id) => id !== productId);
      showToast(`Dihapus dari wishlist: ${p.name}`);
    } else {
      state.wishlist.push(productId);
      showToast(`Disimpan ke wishlist: ${p.name}`);
    }
    saveState();
    renderWishlist();
    renderProducts();
  }

  function renderWishlist() {
    const badge = document.getElementById('wishlistBadge');
    const count = state.wishlist.length;
    badge.textContent = count;
    badge.classList.toggle('is-empty', count === 0);
    document.getElementById('wishlistHeaderCount').textContent = `(${count})`;

    const body = document.getElementById('wishlistItems');
    if (count === 0) {
      body.innerHTML = `<div class="drawer-empty"><h3>Belum ada produk disimpan</h3><p>Tekan ikon hati pada produk favorit agar mudah ditemukan kembali.</p></div>`;
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => {
        const p = getProduct(id);
        if (!p) return '';
        const col = getActiveColorObj(p).name;
        return `
          <div class="cart-item">
            ${renderThumbHTML(p, col, 'cart-item-img')}
            <div class="cart-item-info">
              <div class="cart-item-head">
                <div>
                  <div class="cart-item-title">${escapeHTML(p.name)}</div>
                  <div class="cart-item-variant">${formatIDR(p.price)}</div>
                </div>
                <button type="button" class="cart-item-remove" data-toggle-wishlist="${p.id}">Hapus</button>
              </div>
              <div class="cart-item-bottom">
                <button type="button" class="btn btn-primary btn-sm" data-move-to-cart="${p.id}">Pindah ke Keranjang</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');
  }

  /* ---------- Modal Detail Produk ---------- */
  function openProductModal(productId) {
    const p = getProduct(productId);
    if (!p) return;
    state.activeProductId = p.id;
    state.selectedColor = getActiveColorObj(p).name;
    state.selectedSize = p.sizes[0];
    state.selectedQty = 1;
    renderProductModal();
    openModal('productModal');
  }

  function renderProductModal() {
    const p = getProduct(state.activeProductId);
    if (!p) return;
    const pct = getDiscountPct(p);
    const wishlisted = state.wishlist.includes(p.id);
    const chosenColorObj = p.colors.find((c) => c.name === state.selectedColor) || p.colors[0];

    let mediaHTML = '';
    if (p.isBundle) {
      mediaHTML = `<div class="bundle-collage">${p.bundleImages.map((src, i) => `<img src="${src}" alt="${escapeHTML(p.name)} ${i + 1}" />`).join('')}</div>`;
    } else if (p.image) {
      mediaHTML = `<img src="${p.image}" alt="${escapeHTML(p.name)}" />`;
    } else {
      mediaHTML = `<div class="garment-visual is-pdp">
        ${renderGarmentSVG(p.garmentIcon, chosenColorObj.hex, p.pattern)}
        <div class="garment-label">
          <span>${escapeHTML(p.subCategory || p.category)}</span>
          <span>${escapeHTML(chosenColorObj.name)}</span>
        </div>
      </div>`;
    }

    document.getElementById('productModalBody').innerHTML = `
      <div class="pdp-grid">
        <div class="pdp-media">${mediaHTML}</div>
        <div class="pdp-content">
          <div class="pdp-meta">
            <span>${escapeHTML(p.subCategory ? `${p.category} · ${p.subCategory}` : p.category)}</span>
            <span>·</span><span>SKU: ${escapeHTML(p.sku)}</span><span>·</span>
            <span class="rating-inline">
              <svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .9-5 4.8 1.2 7L12 17.8 5.8 21.2 7 14.2 2 9.4l7-.9L12 2z"/></svg>
              ${p.rating.toFixed(1).replace('.', ',')} (${p.reviews} ulasan)
            </span>
          </div>
          <h2 class="pdp-title">${escapeHTML(p.name)}</h2>
          <div class="pdp-price-row">
            <span class="pdp-price">${formatIDR(p.price)}</span>
            ${p.comparePrice ? `<span class="price-old">${formatIDR(p.comparePrice)}</span>` : ''}
            ${pct > 0 ? `<span class="tag tag-sale">Hemat ${pct}%</span>` : ''}
          </div>
          <p class="pdp-desc">${escapeHTML(p.description)}</p>
          <div class="option-group">
            <label>Warna: <span style="font-weight:500;color:var(--ink-secondary);">${escapeHTML(state.selectedColor)}</span></label>
            <div class="option-pills">
              ${p.colors
                .map(
                  (c) => `<button type="button" class="opt-btn ${state.selectedColor === c.name ? 'active' : ''}" data-pdp-color="${escapeHTML(c.name)}">
                    <span class="swatch-dot" style="background:${c.hex};border-color:rgba(0,0,0,0.2)"></span>${escapeHTML(c.name)}
                  </button>`
                )
                .join('')}
            </div>
          </div>
          <div class="option-group">
            <label>Ukuran / Varian</label>
            <div class="option-pills">
              ${p.sizes
                .map((s) => `<button type="button" class="opt-btn ${state.selectedSize === s ? 'active' : ''}" data-pdp-size="${escapeHTML(s)}">${escapeHTML(s)}</button>`)
                .join('')}
            </div>
          </div>
          <div class="pdp-stock ${p.stock <= 5 ? 'low' : ''}">
            ${p.stock <= 5 ? `Stok terbatas — tersisa ${p.stock} unit siap kirim` : `Stok tersedia (${p.stock} unit siap kirim)`}
          </div>
          <div class="pdp-buy-row">
            <div class="qty-stepper" aria-label="Jumlah pembelian">
              <button type="button" id="pdpQtyMinus" ${state.selectedQty <= 1 ? 'disabled' : ''}>−</button>
              <span id="pdpQtyVal">${state.selectedQty}</span>
              <button type="button" id="pdpQtyPlus" ${state.selectedQty >= p.stock ? 'disabled' : ''}>+</button>
            </div>
            <button type="button" class="btn btn-primary" style="flex:1;" id="pdpAddBtn">Tambah · ${formatIDR(p.price * state.selectedQty)}</button>
            <button type="button" class="btn btn-outline btn-sm" id="pdpWishBtn">${wishlisted ? 'Tersimpan' : 'Simpan'}</button>
          </div>
          <div class="pdp-specs">
            ${Object.entries(p.specs)
              .map(([k, v]) => `<div class="spec-cell"><span>${escapeHTML(k === 'NilaiNormal' ? 'Nilai Normal' : k)}</span><strong>${escapeHTML(v)}</strong></div>`)
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* ---------- Checkout Modal ---------- */
  function openCheckout() {
    if (state.cart.length === 0) {
      showToast('Keranjang masih kosong.');
      return;
    }
    closeDrawer('cartDrawer');
    document.getElementById('checkoutTitle').textContent = 'Checkout Aman';
    renderCheckoutForm();
    openModal('checkoutModal');
  }

  function renderCheckoutForm() {
    const t = calculateTotals(state.shippingId);
    const codDisabled = t.total >= COD_MAX_TOTAL;
    if (codDisabled && state.paymentId === 'cod') state.paymentId = 'qris';

    document.getElementById('checkoutModalBody').innerHTML = `
      <form id="checkoutForm" class="checkout-layout" novalidate>
        <div class="checkout-form-pane">
          <div class="checkout-section">
            <h3><span class="step-num">1</span> Data Penerima &amp; Alamat</h3>
            <div class="form-grid">
              <div class="field span-2" id="f-name"><label for="coName">Nama Lengkap *</label><input id="coName" name="name" type="text" placeholder="Contoh: Dimas Saputra" required /><span class="field-error"></span></div>
              <div class="field" id="f-email"><label for="coEmail">Email Konfirmasi *</label><input id="coEmail" name="email" type="email" placeholder="nama@email.com" required /><span class="field-error"></span></div>
              <div class="field" id="f-phone"><label for="coPhone">Nomor WhatsApp *</label><input id="coPhone" name="phone" type="tel" placeholder="081234567890" required /><span class="field-error"></span></div>
              <div class="field" id="f-city"><label for="coCity">Kota / Kabupaten *</label><input id="coCity" name="city" type="text" placeholder="Jakarta Selatan" required /><span class="field-error"></span></div>
              <div class="field" id="f-postal"><label for="coPostal">Kode Pos (5 digit) *</label><input id="coPostal" name="postal" type="text" inputmode="numeric" maxlength="5" placeholder="12730" required /><span class="field-error"></span></div>
              <div class="field span-2" id="f-address"><label for="coAddress">Alamat Lengkap *</label><textarea id="coAddress" name="address" rows="2" placeholder="Nama jalan, nomor rumah, RT/RW, patokan..." required></textarea><span class="field-error"></span></div>
            </div>
          </div>
          <div class="checkout-section">
            <h3><span class="step-num">2</span> Layanan Pengiriman</h3>
            <div class="choice-list">
              ${SHIPPING_OPTIONS.map((opt) => {
                const effCost = opt.freeEligible && t.freeShippingUnlocked ? 0 : opt.cost;
                return `<label class="choice-card"><div class="choice-left"><input type="radio" name="shipping" value="${opt.id}" ${state.shippingId === opt.id ? 'checked' : ''} /><div><strong>${escapeHTML(opt.name)}</strong><small>${escapeHTML(opt.eta)}</small></div></div><span class="choice-price">${effCost === 0 ? 'Gratis' : formatIDR(effCost)}</span></label>`;
              }).join('')}
            </div>
          </div>
          <div class="checkout-section">
            <h3><span class="step-num">3</span> Metode Pembayaran</h3>
            <div class="choice-list">
              ${PAYMENT_METHODS.map((pm) => {
                const disabled = pm.id === 'cod' && codDisabled;
                return `<label class="choice-card ${disabled ? 'disabled' : ''}"><div class="choice-left"><input type="radio" name="payment" value="${pm.id}" ${state.paymentId === pm.id ? 'checked' : ''} ${disabled ? 'disabled' : ''} /><div><strong>${escapeHTML(pm.name)}</strong><small>${disabled ? 'Tidak tersedia untuk pesanan ≥ Rp 1.000.000' : escapeHTML(pm.desc)}</small></div></div></label>`;
              }).join('')}
            </div>
          </div>
        </div>
        <aside class="checkout-summary-pane">
          <h3>Ringkasan Pesanan (${t.totalQty})</h3>
          <div class="mini-items">
            ${state.cart
              .map((item) => {
                const p = getProduct(item.productId);
                if (!p) return '';
                return `<div class="mini-item">${renderThumbHTML(p, item.color)}<div><strong>${escapeHTML(p.name)}</strong><small>${item.qty} × ${escapeHTML(item.color)}</small></div><span><strong>${formatIDR(p.price * item.qty)}</strong></span></div>`;
              })
              .join('')}
          </div>
          <div class="summary-rows" id="checkoutTotals" style="padding-top:12px;border-top:1px solid var(--border);">${renderCheckoutTotalsHTML(t)}</div>
          <button type="submit" class="btn btn-primary btn-full">Buat Pesanan · ${formatIDR(t.total)}</button>
          <p class="demo-note">Mode simulasi: tidak ada penagihan kartu atau transfer sungguhan. Setelah dikonfirmasi, Anda akan menerima struk digital akurat yang dapat dicetak.</p>
        </aside>
      </form>
    `;

    const form = document.getElementById('checkoutForm');
    form.querySelectorAll('input[name="shipping"]').forEach((radio) => {
      radio.addEventListener('change', (e) => {
        state.shippingId = e.target.value;
        const next = calculateTotals(state.shippingId);
        document.getElementById('checkoutTotals').innerHTML = renderCheckoutTotalsHTML(next);
        form.querySelector('button[type="submit"]').textContent = `Buat Pesanan · ${formatIDR(next.total)}`;
        const codRadio = form.querySelector('input[name="payment"][value="cod"]');
        if (codRadio) {
          const disableCod = next.total >= COD_MAX_TOTAL;
          codRadio.disabled = disableCod;
          codRadio.closest('.choice-card').classList.toggle('disabled', disableCod);
          if (disableCod && codRadio.checked) {
            state.paymentId = 'qris';
            form.querySelector('input[name="payment"][value="qris"]').checked = true;
          }
        }
      });
    });
    form.querySelectorAll('input[name="payment"]').forEach((radio) => {
      radio.addEventListener('change', (e) => { state.paymentId = e.target.value; });
    });
    form.addEventListener('submit', handleCheckoutSubmit);
  }

  function renderCheckoutTotalsHTML(t) {
    return `
      <div class="summary-row"><span>Subtotal</span><span>${formatIDR(t.subtotal)}</span></div>
      ${t.discount > 0 ? `<div class="summary-row discount"><span>Diskon (${escapeHTML(state.promoCode)})</span><span>−${formatIDR(t.discount)}</span></div>` : ''}
      <div class="summary-row"><span>Ongkos Kirim (${escapeHTML(t.shippingOpt.name.split(' ')[0])})</span><span>${t.shippingCost === 0 ? '<strong style="color:var(--success)">Gratis</strong>' : formatIDR(t.shippingCost)}</span></div>
      ${state.showTax ? `<div class="summary-row"><span>PPN 11%</span><span>${formatIDR(t.taxAmount)}</span></div>` : ''}
      <div class="summary-row total"><span>Total Bayar</span><span>${formatIDR(t.total)}</span></div>
    `;
  }

  function setFieldError(wrapperId, message) {
    const wrap = document.getElementById(wrapperId);
    if (!wrap) return;
    wrap.classList.toggle('has-error', Boolean(message));
    wrap.querySelector('.field-error').textContent = message || '';
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const phone = form.phone.value.replace(/[\s-]/g, '');
    const city = form.city.value.trim();
    const postal = form.postal.value.trim();
    const address = form.address.value.trim();

    let valid = true;
    const check = (id, ok, msg) => { setFieldError(id, ok ? '' : msg); if (!ok) valid = false; };
    check('f-name', name.length >= 3, 'Masukkan nama lengkap minimal 3 karakter.');
    check('f-email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), 'Format email tidak valid.');
    check('f-phone', /^(?:\+62|62|0)8\d{7,11}$/.test(phone), 'Gunakan nomor Indonesia yang valid (mis. 0812...).');
    check('f-city', city.length >= 3, 'Masukkan kota/kabupaten tujuan.');
    check('f-postal', /^\d{5}$/.test(postal), 'Kode pos harus terdiri dari 5 angka.');
    check('f-address', address.length >= 10, 'Tuliskan alamat lengkap minimal 10 karakter.');
    if (!valid) { showToast('Mohon lengkapi kolom bertanda merah.'); return; }

    const totals = calculateTotals(state.shippingId);
    const payment = PAYMENT_METHODS.find((m) => m.id === state.paymentId) || PAYMENT_METHODS[0];
    const now = new Date();
    const dateStamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    const orderId = `BRS-${dateStamp}-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshotItems = state.cart.map((item) => {
      const p = getProduct(item.productId);
      return { name: p ? p.name : item.productId, variant: `${item.color} · ${item.size}`, qty: item.qty, lineTotal: p ? p.price * item.qty : 0 };
    });

    state.cart.forEach((item) => {
      const p = getProduct(item.productId);
      if (p) p.stock = Math.max(0, p.stock - item.qty);
    });

    state.cart = [];
    state.promoCode = null;
    saveState();
    renderCart();
    renderProducts();

    document.getElementById('checkoutTitle').textContent = 'Pesanan Dikonfirmasi';
    document.getElementById('checkoutModalBody').innerHTML = `
      <div class="confirm-view">
        <div class="confirm-icon" aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <h3>Terima kasih, ${escapeHTML(name)}!</h3>
        <p style="color:var(--ink-secondary);font-size:14.5px;">Ringkasan pesanan simulasi Anda telah dibuat dan siap dikirim ke <strong>${escapeHTML(city)} (${escapeHTML(postal)})</strong>.</p>
        <div class="confirm-receipt">
          <div class="receipt-meta">
            <div><span>Nomor Pesanan</span><strong>${orderId}</strong></div>
            <div><span>Waktu Pemesanan</span><strong>${now.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</strong></div>
            <div><span>Pengiriman</span><strong>${escapeHTML(totals.shippingOpt.name)}</strong></div>
            <div><span>Pembayaran</span><strong>${escapeHTML(payment.name)}</strong></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${snapshotItems.map((it) => `<div class="summary-row" style="align-items:flex-start;"><span>${it.qty}× ${escapeHTML(it.name)} <small style="color:var(--ink-muted);display:block;">${escapeHTML(it.variant)}</small></span><strong>${formatIDR(it.lineTotal)}</strong></div>`).join('')}
          </div>
          <div class="summary-rows" style="padding-top:10px;border-top:1px solid var(--border);">
            <div class="summary-row"><span>Subtotal</span><span>${formatIDR(totals.subtotal)}</span></div>
            ${totals.discount > 0 ? `<div class="summary-row discount"><span>Diskon Promo</span><span>−${formatIDR(totals.discount)}</span></div>` : ''}
            <div class="summary-row"><span>Ongkos Kirim</span><span>${totals.shippingCost === 0 ? 'Gratis' : formatIDR(totals.shippingCost)}</span></div>
            ${totals.taxAmount > 0 ? `<div class="summary-row"><span>PPN 11%</span><span>${formatIDR(totals.taxAmount)}</span></div>` : ''}
            <div class="summary-row total"><span>Total Dibayar</span><span>${formatIDR(totals.total)}</span></div>
          </div>
          <div style="font-size:12px;color:var(--ink-muted);padding-top:6px;">Alamat kirim: ${escapeHTML(address)}, ${escapeHTML(city)} ${escapeHTML(postal)} · ${escapeHTML(phone)} · ${escapeHTML(email)}</div>
        </div>
        <div class="confirm-actions">
          <button type="button" class="btn btn-outline" id="printReceiptBtn">Cetak / Simpan PDF</button>
          <button type="button" class="btn btn-primary" data-close-modal="checkoutModal">Lanjut Belanja</button>
        </div>
      </div>
    `;
    document.getElementById('printReceiptBtn').addEventListener('click', () => window.print());
  }

  /* ---------- Overlay Helpers ---------- */
  function openDrawer(id) {
    document.getElementById(id).classList.add('open');
    document.getElementById(id).setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }
  function closeDrawer(id) {
    document.getElementById(id).classList.remove('open');
    document.getElementById(id).setAttribute('aria-hidden', 'true');
    syncBodyScroll();
  }
  function openModal(id) {
    document.getElementById(id).classList.add('open');
    document.getElementById(id).setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
  }
  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    document.getElementById(id).setAttribute('aria-hidden', 'true');
    syncBodyScroll();
  }
  function syncBodyScroll() {
    document.body.classList.toggle('no-scroll', Boolean(document.querySelector('.drawer.open, .modal.open, .mobile-nav.open')));
  }

  /* ---------- Event Delegation & Listeners ---------- */
  function bindEvents() {
    window.addEventListener('scroll', () => {
      document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 12);
    }, { passive: true });

    document.querySelectorAll('[data-copy-promo]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const code = btn.dataset.copyPromo;
        try { await navigator.clipboard.writeText(code); showToast(`Kode promo ${code} disalin!`); }
        catch { showToast(`Gunakan kode promo: ${code}`); }
      });
    });

    const mobileNav = document.getElementById('mobileNav');
    const openMobileBtn = document.getElementById('openMobileMenu');
    const closeMobileNav = () => {
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      openMobileBtn.setAttribute('aria-expanded', 'false');
      syncBodyScroll();
    };
    openMobileBtn.addEventListener('click', () => {
      mobileNav.classList.add('open');
      mobileNav.setAttribute('aria-hidden', 'false');
      openMobileBtn.setAttribute('aria-expanded', 'true');
      document.body.classList.add('no-scroll');
    });
    document.querySelectorAll('[data-close-mobile]').forEach((el) => el.addEventListener('click', closeMobileNav));

    document.getElementById('openCartBtn').addEventListener('click', () => openDrawer('cartDrawer'));
    document.getElementById('openWishlistBtn').addEventListener('click', () => openDrawer('wishlistDrawer'));
    document.getElementById('quickSearchBtn').addEventListener('click', () => {
      const input = document.getElementById('searchInput');
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => input.focus(), 380);
    });

    document.getElementById('categoryPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.category = btn.dataset.cat; state.subCategory = 'Semua'; state.page = 1;
      renderCategoryPills(); renderSubcatBar(); renderProducts();
    });

    document.getElementById('subcatBar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-subcat]');
      if (!btn) return;
      state.subCategory = btn.dataset.subcat; state.page = 1;
      renderSubcatBar(); renderProducts();
    });

    document.querySelectorAll('[data-select-category]').forEach((el) => {
      el.addEventListener('click', (e) => {
        state.category = el.dataset.selectCategory; state.subCategory = 'Semua'; state.page = 1;
        renderCategoryPills(); renderSubcatBar(); renderProducts();
        document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' });
        if (el.tagName === 'A') e.preventDefault();
      });
    });

    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    let searchTimer = null;
    searchInput.addEventListener('input', () => {
      searchClear.classList.toggle('visible', searchInput.value.length > 0);
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => { state.search = searchInput.value; state.page = 1; renderProducts(); }, 120);
    });
    searchClear.addEventListener('click', () => {
      state.search = ''; state.page = 1; searchInput.value = '';
      searchClear.classList.remove('visible'); searchInput.focus(); renderProducts();
    });

    document.getElementById('priceRangeSelect').addEventListener('change', (e) => { state.priceRange = e.target.value; state.page = 1; renderProducts(); });
    document.getElementById('sortSelect').addEventListener('change', (e) => { state.sort = e.target.value; state.page = 1; renderProducts(); });
    document.getElementById('inStockOnly').addEventListener('change', (e) => { state.inStockOnly = e.target.checked; state.page = 1; renderProducts(); });
    document.getElementById('perPageSelect').addEventListener('change', (e) => { state.perPage = parseInt(e.target.value, 10) || 24; state.page = 1; renderProducts(); });

    document.getElementById('paginationBar').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-page]');
      if (!btn || btn.disabled) return;
      state.page = parseInt(btn.dataset.page, 10);
      renderProducts();
      document.getElementById('katalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.getElementById('promoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const code = document.getElementById('promoInput').value.trim().toUpperCase();
      const feedback = document.getElementById('promoFeedback');
      if (!code) { feedback.className = 'promo-feedback err'; feedback.textContent = 'Masukkan kode promo terlebih dahulu.'; return; }
      if (!PROMOS[code]) { feedback.className = 'promo-feedback err'; feedback.textContent = `Kode "${code}" tidak ditemukan. Coba BERSATU10, HEMAT50, atau ONGKIRFREE.`; return; }
      state.promoCode = code; saveState(); renderCart();
    });

    document.getElementById('showTaxToggle').addEventListener('change', (e) => { state.showTax = e.target.checked; saveState(); renderCart(); });
    document.getElementById('goCheckoutBtn').addEventListener('click', openCheckout);

    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterEmail');
      const msg = document.getElementById('newsletterMsg');
      const email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.className = 'newsletter-msg error'; msg.textContent = 'Mohon masukkan alamat email yang valid.'; return; }
      msg.className = 'newsletter-msg'; msg.textContent = `Terima kasih! ${email} terdaftar untuk info rilisan berikutnya (simulasi).`; input.value = '';
    });

    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const isOpen = item.classList.contains('open');
        item.classList.toggle('open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });

    document.addEventListener('click', (e) => {
      // Swatch interaktif langsung di kartu produk!
      const cardSwatch = e.target.closest('[data-card-swatch]');
      if (cardSwatch) {
        e.stopPropagation();
        const pid = cardSwatch.dataset.cardSwatch;
        const cname = cardSwatch.dataset.colorName;
        state.cardColors[pid] = cname;
        renderProducts();
        return;
      }

      const openProd = e.target.closest('[data-open-product]');
      if (openProd) { openProductModal(openProd.dataset.openProduct); return; }

      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) { addToCart(quickAdd.dataset.quickAdd); return; }

      const wishBtn = e.target.closest('[data-toggle-wishlist]');
      if (wishBtn) { toggleWishlist(wishBtn.dataset.toggleWishlist); return; }

      const moveBtn = e.target.closest('[data-move-to-cart]');
      if (moveBtn) {
        const id = moveBtn.dataset.moveToCart;
        addToCart(id);
        state.wishlist = state.wishlist.filter((x) => x !== id);
        saveState(); renderWishlist(); renderProducts();
        return;
      }

      const qtyBtn = e.target.closest('[data-qty-step]');
      if (qtyBtn) { updateCartQty(qtyBtn.dataset.qtyStep, Number(qtyBtn.dataset.delta)); return; }

      const remBtn = e.target.closest('[data-remove-item]');
      if (remBtn) { removeCartItem(remBtn.dataset.removeItem); return; }

      const closeD = e.target.closest('[data-close-drawer]');
      if (closeD) { closeDrawer(closeD.dataset.closeDrawer); return; }

      const closeM = e.target.closest('[data-close-modal]');
      if (closeM) { closeModal(closeM.dataset.closeModal); return; }

      const pdpColor = e.target.closest('[data-pdp-color]');
      if (pdpColor) {
        state.selectedColor = pdpColor.dataset.pdpColor;
        state.cardColors[state.activeProductId] = state.selectedColor;
        renderProductModal();
        renderProducts();
        return;
      }
      const pdpSize = e.target.closest('[data-pdp-size]');
      if (pdpSize) { state.selectedSize = pdpSize.dataset.pdpSize; renderProductModal(); return; }
      if (e.target.closest('#pdpQtyMinus')) { state.selectedQty = Math.max(1, state.selectedQty - 1); renderProductModal(); return; }
      if (e.target.closest('#pdpQtyPlus')) { const p = getProduct(state.activeProductId); if (p) state.selectedQty = Math.min(p.stock, state.selectedQty + 1); renderProductModal(); return; }
      if (e.target.closest('#pdpAddBtn')) {
        addToCart(state.activeProductId, state.selectedColor, state.selectedSize, state.selectedQty);
        closeModal('productModal'); openDrawer('cartDrawer'); return;
      }
      if (e.target.closest('#pdpWishBtn')) { toggleWishlist(state.activeProductId); renderProductModal(); }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.modal.open').forEach((m) => closeModal(m.id));
      document.querySelectorAll('.drawer.open').forEach((d) => closeDrawer(d.id));
      if (mobileNav.classList.contains('open')) closeMobileNav();
    });
  }

  function init() {
    renderCatalogKPIs();
    renderCategoryPills();
    renderSubcatBar();
    renderProducts();
    renderCart();
    renderWishlist();
    bindEvents();
  }

  init();
})();
