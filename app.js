/* ==========================================================================
   Bersatu Store — Logika Katalog, Keranjang, Kode Promo & Checkout Akurat
   Single Source of Truth: PRODUCTS, PROMOS, SHIPPING_OPTIONS, PAYMENT_METHODS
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

  const PRODUCTS = [
    {
      id: 'kemeja-linen-sage',
      sku: 'BRS-PK-001',
      name: 'Kemeja Linen Sage',
      category: 'Pakaian',
      price: 389000,
      comparePrice: 459000,
      rating: 4.9,
      reviews: 142,
      stock: 18,
      badge: 'Terlaris',
      image: 'olive_sage_linen_shirt_studio_1798429651058.jpg',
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
      price: 749000,
      comparePrice: null,
      rating: 4.9,
      reviews: 96,
      stock: 7,
      badge: 'Baru',
      image: 'cognac_leather_tote_bag_1798429643519.jpg',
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
      price: 185000,
      comparePrice: 220000,
      rating: 4.8,
      reviews: 214,
      stock: 26,
      badge: 'Terlaris',
      image: 'minimalist_ceramic_mugs_ecommerce_1798429643808.jpg',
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
      price: 529000,
      comparePrice: null,
      rating: 4.9,
      reviews: 63,
      stock: 4,
      badge: 'Stok Terbatas',
      image: 'minimalist_ceramic_table_lamp_1798429647092.jpg',
      colors: [
        { name: 'Oatmeal Alami', hex: '#ded7c8' },
      ],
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
      price: 239000,
      comparePrice: null,
      rating: 4.8,
      reviews: 178,
      stock: 32,
      badge: null,
      image: 'matte_green_tumbler_studio_1798429651618.jpg',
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
      // Harga satuan: 185.000 + 239.000 + 529.000 = 953.000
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
      colors: [
        { name: 'Set Forest & Oatmeal', hex: '#2e473c' },
      ],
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

  const PROMOS = {
    BERSATU10: {
      code: 'BERSATU10',
      label: 'Diskon 10% (maks. Rp 150.000)',
      type: 'percent',
      value: 0.1,
      maxDiscount: 150000,
      minSubtotal: 0,
    },
    HEMAT50: {
      code: 'HEMAT50',
      label: 'Potongan Rp 50.000 (min. Rp 350.000)',
      type: 'fixed',
      value: 50000,
      minSubtotal: 350000,
    },
    ONGKIRFREE: {
      code: 'ONGKIRFREE',
      label: 'Gratis ongkir Reguler',
      type: 'free_shipping',
      value: 0,
      minSubtotal: 0,
    },
  };

  const SHIPPING_OPTIONS = [
    {
      id: 'reguler',
      name: 'Reguler (JNE / J&T)',
      eta: 'Estimasi 2–4 hari kerja',
      cost: 18000,
      freeEligible: true,
    },
    {
      id: 'ekspres',
      name: 'Ekspres (SiCepat BEST)',
      eta: 'Estimasi 1–2 hari kerja',
      cost: 32000,
      freeEligible: false,
    },
    {
      id: 'instan',
      name: 'Instan / Same-Day',
      eta: 'Tiba hari ini (Jabodetabek)',
      cost: 45000,
      freeEligible: false,
    },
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
    search: '',
    sort: 'featured',
    inStockOnly: false,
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
      // Abaikan jika penyimpanan lokal dibatasi browser
    }
  }

  /* ---------- Helpers ---------- */
  const idrFmt = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  });

  function formatIDR(amount) {
    return idrFmt.format(Math.round(amount));
  }

  function getDiscountPct(product) {
    if (!product.comparePrice || product.comparePrice <= product.price) return 0;
    return Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100);
  }

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id) || null;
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

    let shippingCost = 0;
    if (subtotal > 0) {
      shippingCost = shippingOpt.freeEligible && freeShippingUnlocked ? 0 : shippingOpt.cost;
    }

    const taxAmount = state.showTax ? Math.round(afterDiscount * TAX_RATE) : 0;
    const total = afterDiscount + shippingCost + taxAmount;

    return {
      subtotal,
      discount,
      afterDiscount,
      shippingCost,
      shippingOpt,
      freeShippingUnlocked,
      remainingForFreeShipping: Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount),
      taxAmount,
      total,
      promoValid,
      promoNote,
      totalQty: state.cart.reduce((sum, item) => sum + item.qty, 0),
    };
  }

  /* ---------- Render Kategori ---------- */
  function renderCategoryPills() {
    const categories = ['Semua', ...new Set(PRODUCTS.map((p) => p.category))];
    const container = document.getElementById('categoryPills');
    container.innerHTML = categories
      .map(
        (cat) => `
          <button
            type="button"
            role="tab"
            aria-selected="${state.category === cat}"
            class="pill-btn ${state.category === cat ? 'active' : ''}"
            data-cat="${escapeHTML(cat)}"
          >
            ${escapeHTML(cat)}
          </button>
        `
      )
      .join('');
  }

  /* ---------- Render Grid Produk ---------- */
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (state.category !== 'Semua' && p.category !== state.category) return false;
      if (state.inStockOnly && p.stock <= 5) return false;
      if (q) {
        const hay = `${p.name} ${p.category} ${p.description} ${p.sku}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    switch (state.sort) {
      case 'price-asc':
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        list = [...list].sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
        break;
      case 'discount-desc':
        list = [...list].sort((a, b) => getDiscountPct(b) - getDiscountPct(a));
        break;
      default:
        break;
    }

    return list;
  }

  function renderProducts() {
    const grid = document.getElementById('productGrid');
    const countEl = document.getElementById('catalogCount');
    const list = getFilteredProducts();

    countEl.textContent = `Menampilkan ${list.length} dari ${PRODUCTS.length} produk`;

    if (list.length === 0) {
      grid.innerHTML = `
        <div class="empty-state">
          <h3>Produk tidak ditemukan</h3>
          <p>Coba ubah kata kunci pencarian atau tampilkan semua kategori.</p>
          <button type="button" class="btn btn-outline btn-sm" id="resetFilterBtn">Reset Filter</button>
        </div>
      `;
      const resetBtn = document.getElementById('resetFilterBtn');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          state.category = 'Semua';
          state.search = '';
          state.sort = 'featured';
          state.inStockOnly = false;
          document.getElementById('searchInput').value = '';
          document.getElementById('searchClear').classList.remove('visible');
          document.getElementById('sortSelect').value = 'featured';
          document.getElementById('inStockOnly').checked = false;
          renderCategoryPills();
          renderProducts();
        });
      }
      return;
    }

    grid.innerHTML = list
      .map((p) => {
        const pct = getDiscountPct(p);
        const wishlisted = state.wishlist.includes(p.id);
        const mediaInner = p.isBundle
          ? `<div class="bundle-collage" data-open-product="${p.id}">
              ${p.bundleImages.map((src, i) => `<img src="${src}" alt="${escapeHTML(p.name)} bagian ${i + 1}" loading="lazy" />`).join('')}
            </div>`
          : `<img src="${p.image}" alt="${escapeHTML(p.name)}" loading="lazy" data-open-product="${p.id}" />`;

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
              <button
                type="button"
                class="wishlist-btn ${wishlisted ? 'active' : ''}"
                data-toggle-wishlist="${p.id}"
                aria-label="${wishlisted ? 'Hapus dari' : 'Simpan ke'} wishlist"
                aria-pressed="${wishlisted}"
              >
                <svg viewBox="0 0 24 24" fill="${wishlisted ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round">
                  <path d="M12 20.5s-7.5-4.6-9.4-8.8C1.1 8.4 3.1 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.9 0 5.9 3.9 4.4 7.2-1.9 4.2-9.4 8.8-9.4 8.8z"></path>
                </svg>
              </button>
            </div>

            <div class="product-body">
              <div class="product-top-row">
                <span>${escapeHTML(p.category)}</span>
                <span class="rating-inline" aria-label="Rating ${p.rating} dari 5">
                  <svg viewBox="0 0 24 24"><path d="M12 2l3 6.5 7 .9-5 4.8 1.2 7L12 17.8 5.8 21.2 7 14.2 2 9.4l7-.9L12 2z"/></svg>
                  ${p.rating.toFixed(1).replace('.', ',')} (${p.reviews})
                </span>
              </div>

              <h3 class="product-name" data-open-product="${p.id}">${escapeHTML(p.name)}</h3>

              <div class="swatch-row">
                ${p.colors.map((c) => `<span class="swatch-dot" style="background:${c.hex}" title="${escapeHTML(c.name)}"></span>`).join('')}
                <span class="swatch-label">${p.colors.length} warna</span>
              </div>

              <div class="product-price-row">
                <span class="price-current">${formatIDR(p.price)}</span>
                ${p.comparePrice ? `<span class="price-old">${formatIDR(p.comparePrice)}</span>` : ''}
              </div>

              <div class="product-actions">
                <button type="button" class="btn btn-primary btn-sm" data-quick-add="${p.id}">
                  + Keranjang
                </button>
                <button type="button" class="btn btn-outline btn-sm btn-detail" data-open-product="${p.id}">
                  Detail
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ---------- Cart Operations ---------- */
  function addToCart(productId, color, size, qty = 1) {
    const product = getProduct(productId);
    if (!product) return;

    const chosenColor = color || product.colors[0].name;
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
    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key,
        productId,
        color: chosenColor,
        size: chosenSize,
        qty,
      });
    }

    saveState();
    renderCart();
    showToast(`Ditambahkan: ${product.name} (${qty})`);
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
          <button type="button" class="btn btn-primary btn-sm" data-close-drawer="cartDrawer" style="margin-top:14px;">
            Lihat Katalog
          </button>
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
            <img class="cart-item-img" src="${p.image}" alt="${escapeHTML(p.name)}" />
            <div class="cart-item-info">
              <div class="cart-item-head">
                <div>
                  <div class="cart-item-title">${escapeHTML(p.name)}</div>
                  <div class="cart-item-variant">${escapeHTML(item.color)} · ${escapeHTML(item.size)}</div>
                </div>
                <button type="button" class="cart-item-remove" data-remove-item="${escapeHTML(item.key)}" aria-label="Hapus item">
                  Hapus
                </button>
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
          state.promoCode = null;
          promoInput.value = '';
          saveState();
          renderCart();
        });
      }
    } else {
      promoFeedback.textContent = '';
    }

    document.getElementById('showTaxToggle').checked = state.showTax;

    document.getElementById('cartSummaryRows').innerHTML = `
      <div class="summary-row">
        <span>Subtotal (${t.totalQty} item)</span>
        <span>${formatIDR(t.subtotal)}</span>
      </div>
      ${
        t.discount > 0
          ? `<div class="summary-row discount">
              <span>Diskon (${escapeHTML(state.promoCode)})</span>
              <span>−${formatIDR(t.discount)}</span>
            </div>`
          : ''
      }
      <div class="summary-row">
        <span>Ongkir Reguler</span>
        <span>${t.shippingCost === 0 ? '<strong style="color:var(--success)">Gratis</strong>' : formatIDR(t.shippingCost)}</span>
      </div>
      ${
        state.showTax
          ? `<div class="summary-row">
              <span>PPN 11%</span>
              <span>${formatIDR(t.taxAmount)}</span>
            </div>`
          : ''
      }
      <div class="summary-row total">
        <span>Total Estimasi</span>
        <span>${formatIDR(t.total)}</span>
      </div>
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
      body.innerHTML = `
        <div class="drawer-empty">
          <h3>Belum ada produk disimpan</h3>
          <p>Tekan ikon hati pada produk favorit agar mudah ditemukan kembali.</p>
        </div>
      `;
      return;
    }

    body.innerHTML = state.wishlist
      .map((id) => {
        const p = getProduct(id);
        if (!p) return '';
        return `
          <div class="cart-item">
            <img class="cart-item-img" src="${p.image}" alt="${escapeHTML(p.name)}" />
            <div class="cart-item-info">
              <div class="cart-item-head">
                <div>
                  <div class="cart-item-title">${escapeHTML(p.name)}</div>
                  <div class="cart-item-variant">${formatIDR(p.price)}</div>
                </div>
                <button type="button" class="cart-item-remove" data-toggle-wishlist="${p.id}">Hapus</button>
              </div>
              <div class="cart-item-bottom">
                <button type="button" class="btn btn-primary btn-sm" data-move-to-cart="${p.id}">
                  Pindah ke Keranjang
                </button>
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
    state.selectedColor = p.colors[0].name;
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

    document.getElementById('productModalBody').innerHTML = `
      <div class="pdp-grid">
        <div class="pdp-media">
          ${
            p.isBundle
              ? `<div class="bundle-collage">${p.bundleImages.map((src, i) => `<img src="${src}" alt="${escapeHTML(p.name)} ${i + 1}" />`).join('')}</div>`
              : `<img src="${p.image}" alt="${escapeHTML(p.name)}" />`
          }
        </div>

        <div class="pdp-content">
          <div class="pdp-meta">
            <span>${escapeHTML(p.category)}</span>
            <span>·</span>
            <span>SKU: ${escapeHTML(p.sku)}</span>
            <span>·</span>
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
                  (c) => `
                    <button
                      type="button"
                      class="opt-btn ${state.selectedColor === c.name ? 'active' : ''}"
                      data-pdp-color="${escapeHTML(c.name)}"
                    >
                      <span class="swatch-dot" style="background:${c.hex};border-color:rgba(0,0,0,0.2)"></span>
                      ${escapeHTML(c.name)}
                    </button>
                  `
                )
                .join('')}
            </div>
          </div>

          <div class="option-group">
            <label>Ukuran / Varian</label>
            <div class="option-pills">
              ${p.sizes
                .map(
                  (s) => `
                    <button
                      type="button"
                      class="opt-btn ${state.selectedSize === s ? 'active' : ''}"
                      data-pdp-size="${escapeHTML(s)}"
                    >
                      ${escapeHTML(s)}
                    </button>
                  `
                )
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
            <button type="button" class="btn btn-primary" style="flex:1;" id="pdpAddBtn">
              Tambah · ${formatIDR(p.price * state.selectedQty)}
            </button>
            <button type="button" class="btn btn-outline btn-sm" id="pdpWishBtn" aria-label="Simpan wishlist">
              ${wishlisted ? 'Tersimpan' : 'Simpan'}
            </button>
          </div>

          <div class="pdp-specs">
            ${Object.entries(p.specs)
              .map(
                ([k, v]) => `
                  <div class="spec-cell">
                    <span>${escapeHTML(k === 'NilaiNormal' ? 'Nilai Normal' : k)}</span>
                    <strong>${escapeHTML(v)}</strong>
                  </div>
                `
              )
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
    if (codDisabled && state.paymentId === 'cod') {
      state.paymentId = 'qris';
    }

    document.getElementById('checkoutModalBody').innerHTML = `
      <form id="checkoutForm" class="checkout-layout" novalidate>
        <div class="checkout-form-pane">
          <div class="checkout-section">
            <h3><span class="step-num">1</span> Data Penerima &amp; Alamat</h3>
            <div class="form-grid">
              <div class="field span-2" id="f-name">
                <label for="coName">Nama Lengkap *</label>
                <input id="coName" name="name" type="text" placeholder="Contoh: Dimas Saputra" required />
                <span class="field-error"></span>
              </div>
              <div class="field" id="f-email">
                <label for="coEmail">Email Konfirmasi *</label>
                <input id="coEmail" name="email" type="email" placeholder="nama@email.com" required />
                <span class="field-error"></span>
              </div>
              <div class="field" id="f-phone">
                <label for="coPhone">Nomor WhatsApp *</label>
                <input id="coPhone" name="phone" type="tel" placeholder="081234567890" required />
                <span class="field-error"></span>
              </div>
              <div class="field" id="f-city">
                <label for="coCity">Kota / Kabupaten *</label>
                <input id="coCity" name="city" type="text" placeholder="Jakarta Selatan" required />
                <span class="field-error"></span>
              </div>
              <div class="field" id="f-postal">
                <label for="coPostal">Kode Pos (5 digit) *</label>
                <input id="coPostal" name="postal" type="text" inputmode="numeric" maxlength="5" placeholder="12730" required />
                <span class="field-error"></span>
              </div>
              <div class="field span-2" id="f-address">
                <label for="coAddress">Alamat Lengkap *</label>
                <textarea id="coAddress" name="address" rows="2" placeholder="Nama jalan, nomor rumah, RT/RW, patokan..." required></textarea>
                <span class="field-error"></span>
              </div>
            </div>
          </div>

          <div class="checkout-section">
            <h3><span class="step-num">2</span> Layanan Pengiriman</h3>
            <div class="choice-list">
              ${SHIPPING_OPTIONS.map((opt) => {
                const effCost = opt.freeEligible && t.freeShippingUnlocked ? 0 : opt.cost;
                return `
                  <label class="choice-card">
                    <div class="choice-left">
                      <input type="radio" name="shipping" value="${opt.id}" ${state.shippingId === opt.id ? 'checked' : ''} />
                      <div>
                        <strong>${escapeHTML(opt.name)}</strong>
                        <small>${escapeHTML(opt.eta)}</small>
                      </div>
                    </div>
                    <span class="choice-price">${effCost === 0 ? 'Gratis' : formatIDR(effCost)}</span>
                  </label>
                `;
              }).join('')}
            </div>
          </div>

          <div class="checkout-section">
            <h3><span class="step-num">3</span> Metode Pembayaran</h3>
            <div class="choice-list">
              ${PAYMENT_METHODS.map((pm) => {
                const disabled = pm.id === 'cod' && codDisabled;
                return `
                  <label class="choice-card ${disabled ? 'disabled' : ''}">
                    <div class="choice-left">
                      <input type="radio" name="payment" value="${pm.id}" ${state.paymentId === pm.id ? 'checked' : ''} ${disabled ? 'disabled' : ''} />
                      <div>
                        <strong>${escapeHTML(pm.name)}</strong>
                        <small>${disabled ? 'Tidak tersedia untuk pesanan ≥ Rp 1.000.000' : escapeHTML(pm.desc)}</small>
                      </div>
                    </div>
                  </label>
                `;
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
                return `
                  <div class="mini-item">
                    <img src="${p.image}" alt="${escapeHTML(p.name)}" />
                    <div>
                      <strong>${escapeHTML(p.name)}</strong>
                      <small>${item.qty} × ${escapeHTML(item.color)}</small>
                    </div>
                    <span><strong>${formatIDR(p.price * item.qty)}</strong></span>
                  </div>
                `;
              })
              .join('')}
          </div>

          <div class="summary-rows" id="checkoutTotals" style="padding-top:12px;border-top:1px solid var(--border);">
            ${renderCheckoutTotalsHTML(t)}
          </div>

          <button type="submit" class="btn btn-primary btn-full">
            Buat Pesanan · ${formatIDR(t.total)}
          </button>

          <p class="demo-note">
            Mode simulasi: tidak ada penagihan kartu atau transfer sungguhan. Setelah dikonfirmasi, Anda akan menerima struk digital akurat yang dapat dicetak.
          </p>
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
        // Perbarui status ketersediaan COD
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
      radio.addEventListener('change', (e) => {
        state.paymentId = e.target.value;
      });
    });

    form.addEventListener('submit', handleCheckoutSubmit);
  }

  function renderCheckoutTotalsHTML(t) {
    return `
      <div class="summary-row">
        <span>Subtotal</span>
        <span>${formatIDR(t.subtotal)}</span>
      </div>
      ${
        t.discount > 0
          ? `<div class="summary-row discount">
              <span>Diskon (${escapeHTML(state.promoCode)})</span>
              <span>−${formatIDR(t.discount)}</span>
            </div>`
          : ''
      }
      <div class="summary-row">
        <span>Ongkos Kirim (${escapeHTML(t.shippingOpt.name.split(' ')[0])})</span>
        <span>${t.shippingCost === 0 ? '<strong style="color:var(--success)">Gratis</strong>' : formatIDR(t.shippingCost)}</span>
      </div>
      ${
        state.showTax
          ? `<div class="summary-row">
              <span>PPN 11%</span>
              <span>${formatIDR(t.taxAmount)}</span>
            </div>`
          : ''
      }
      <div class="summary-row total">
        <span>Total Bayar</span>
        <span>${formatIDR(t.total)}</span>
      </div>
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
    const check = (id, ok, msg) => {
      setFieldError(id, ok ? '' : msg);
      if (!ok) valid = false;
    };

    check('f-name', name.length >= 3, 'Masukkan nama lengkap minimal 3 karakter.');
    check('f-email', /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email), 'Format email tidak valid.');
    check('f-phone', /^(?:\+62|62|0)8\d{7,11}$/.test(phone), 'Gunakan nomor Indonesia yang valid (mis. 0812...).');
    check('f-city', city.length >= 3, 'Masukkan kota/kabupaten tujuan.');
    check('f-postal', /^\d{5}$/.test(postal), 'Kode pos harus terdiri dari 5 angka.');
    check('f-address', address.length >= 10, 'Tuliskan alamat lengkap minimal 10 karakter.');

    if (!valid) {
      showToast('Mohon lengkapi kolom bertanda merah.');
      return;
    }

    const totals = calculateTotals(state.shippingId);
    const payment = PAYMENT_METHODS.find((m) => m.id === state.paymentId) || PAYMENT_METHODS[0];
    const now = new Date();
    const dateStamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    const orderId = `BRS-${dateStamp}-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshotItems = state.cart.map((item) => {
      const p = getProduct(item.productId);
      return {
        name: p ? p.name : item.productId,
        variant: `${item.color} · ${item.size}`,
        qty: item.qty,
        lineTotal: p ? p.price * item.qty : 0,
      };
    });

    // Kurangi stok lokal agar demo akurat secara konsisten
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
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3>Terima kasih, ${escapeHTML(name)}!</h3>
        <p style="color:var(--ink-secondary);font-size:14.5px;">
          Ringkasan pesanan simulasi Anda telah dibuat dan siap dikirim ke <strong>${escapeHTML(city)} (${escapeHTML(postal)})</strong>.
        </p>

        <div class="confirm-receipt">
          <div class="receipt-meta">
            <div><span>Nomor Pesanan</span><strong>${orderId}</strong></div>
            <div><span>Waktu Pemesanan</span><strong>${now.toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</strong></div>
            <div><span>Pengiriman</span><strong>${escapeHTML(totals.shippingOpt.name)}</strong></div>
            <div><span>Pembayaran</span><strong>${escapeHTML(payment.name)}</strong></div>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            ${snapshotItems
              .map(
                (it) => `
                  <div class="summary-row" style="align-items:flex-start;">
                    <span>${it.qty}× ${escapeHTML(it.name)} <small style="color:var(--ink-muted);display:block;">${escapeHTML(it.variant)}</small></span>
                    <strong>${formatIDR(it.lineTotal)}</strong>
                  </div>
                `
              )
              .join('')}
          </div>

          <div class="summary-rows" style="padding-top:10px;border-top:1px solid var(--border);">
            <div class="summary-row"><span>Subtotal</span><span>${formatIDR(totals.subtotal)}</span></div>
            ${totals.discount > 0 ? `<div class="summary-row discount"><span>Diskon Promo</span><span>−${formatIDR(totals.discount)}</span></div>` : ''}
            <div class="summary-row"><span>Ongkos Kirim</span><span>${totals.shippingCost === 0 ? 'Gratis' : formatIDR(totals.shippingCost)}</span></div>
            ${totals.taxAmount > 0 ? `<div class="summary-row"><span>PPN 11%</span><span>${formatIDR(totals.taxAmount)}</span></div>` : ''}
            <div class="summary-row total"><span>Total Dibayar</span><span>${formatIDR(totals.total)}</span></div>
          </div>

          <div style="font-size:12px;color:var(--ink-muted);padding-top:6px;">
            Alamat kirim: ${escapeHTML(address)}, ${escapeHTML(city)} ${escapeHTML(postal)} · ${escapeHTML(phone)} · ${escapeHTML(email)}
          </div>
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
    const anyOpen = document.querySelector('.drawer.open, .modal.open, .mobile-nav.open');
    document.body.classList.toggle('no-scroll', Boolean(anyOpen));
  }

  /* ---------- Event Delegation & Listeners ---------- */
  function bindEvents() {
    // Scroll shadow pada header
    window.addEventListener(
      'scroll',
      () => {
        document.getElementById('siteHeader').classList.toggle('scrolled', window.scrollY > 12);
      },
      { passive: true }
    );

    // Salin kode promo dari bar pengumuman
    document.querySelectorAll('[data-copy-promo]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const code = btn.dataset.copyPromo;
        try {
          await navigator.clipboard.writeText(code);
          showToast(`Kode promo ${code} disalin!`);
        } catch {
          showToast(`Gunakan kode promo: ${code}`);
        }
      });
    });

    // Mobile Menu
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
    document.querySelectorAll('[data-close-mobile]').forEach((el) => {
      el.addEventListener('click', closeMobileNav);
    });

    // Tombol header
    document.getElementById('openCartBtn').addEventListener('click', () => openDrawer('cartDrawer'));
    document.getElementById('openWishlistBtn').addEventListener('click', () => openDrawer('wishlistDrawer'));
    document.getElementById('quickSearchBtn').addEventListener('click', () => {
      const input = document.getElementById('searchInput');
      input.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => input.focus(), 380);
    });

    // Kategori Pills
    document.getElementById('categoryPills').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      state.category = btn.dataset.cat;
      renderCategoryPills();
      renderProducts();
    });

    // Pilih kategori dari koleksi/footer
    document.querySelectorAll('[data-select-category]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const cat = el.dataset.selectCategory;
        state.category = cat;
        renderCategoryPills();
        renderProducts();
        document.getElementById('katalog').scrollIntoView({ behavior: 'smooth' });
        if (el.tagName === 'A') e.preventDefault();
      });
    });

    // Pencarian & Urutkan
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    searchInput.addEventListener('input', () => {
      state.search = searchInput.value;
      searchClear.classList.toggle('visible', state.search.length > 0);
      renderProducts();
    });
    searchClear.addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      searchClear.classList.remove('visible');
      searchInput.focus();
      renderProducts();
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    document.getElementById('inStockOnly').addEventListener('change', (e) => {
      state.inStockOnly = e.target.checked;
      renderProducts();
    });

    // Promo Form
    document.getElementById('promoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('promoInput');
      const code = input.value.trim().toUpperCase();
      const feedback = document.getElementById('promoFeedback');
      if (!code) {
        feedback.className = 'promo-feedback err';
        feedback.textContent = 'Masukkan kode promo terlebih dahulu.';
        return;
      }
      if (!PROMOS[code]) {
        feedback.className = 'promo-feedback err';
        feedback.textContent = `Kode "${code}" tidak ditemukan. Coba BERSATU10, HEMAT50, atau ONGKIRFREE.`;
        return;
      }
      state.promoCode = code;
      saveState();
      renderCart();
    });

    // Toggle PPN 11%
    document.getElementById('showTaxToggle').addEventListener('change', (e) => {
      state.showTax = e.target.checked;
      saveState();
      renderCart();
    });

    // Checkout button
    document.getElementById('goCheckoutBtn').addEventListener('click', openCheckout);

    // Newsletter
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterEmail');
      const msg = document.getElementById('newsletterMsg');
      const email = input.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        msg.className = 'newsletter-msg error';
        msg.textContent = 'Mohon masukkan alamat email yang valid.';
        return;
      }
      msg.className = 'newsletter-msg';
      msg.textContent = `Terima kasih! ${email} terdaftar untuk info rilisan berikutnya (simulasi).`;
      input.value = '';
    });

    // FAQ Accordion
    document.querySelectorAll('.faq-trigger').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const item = trigger.closest('.faq-item');
        const isOpen = item.classList.contains('open');
        item.classList.toggle('open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });

    // Delegasi klik global
    document.addEventListener('click', (e) => {
      const openProd = e.target.closest('[data-open-product]');
      if (openProd) {
        openProductModal(openProd.dataset.openProduct);
        return;
      }

      const quickAdd = e.target.closest('[data-quick-add]');
      if (quickAdd) {
        addToCart(quickAdd.dataset.quickAdd);
        return;
      }

      const wishBtn = e.target.closest('[data-toggle-wishlist]');
      if (wishBtn) {
        toggleWishlist(wishBtn.dataset.toggleWishlist);
        return;
      }

      const moveBtn = e.target.closest('[data-move-to-cart]');
      if (moveBtn) {
        const id = moveBtn.dataset.moveToCart;
        addToCart(id);
        state.wishlist = state.wishlist.filter((x) => x !== id);
        saveState();
        renderWishlist();
        renderProducts();
        return;
      }

      const qtyBtn = e.target.closest('[data-qty-step]');
      if (qtyBtn) {
        updateCartQty(qtyBtn.dataset.qtyStep, Number(qtyBtn.dataset.delta));
        return;
      }

      const remBtn = e.target.closest('[data-remove-item]');
      if (remBtn) {
        removeCartItem(remBtn.dataset.removeItem);
        return;
      }

      const closeD = e.target.closest('[data-close-drawer]');
      if (closeD) {
        closeDrawer(closeD.dataset.closeDrawer);
        return;
      }

      const closeM = e.target.closest('[data-close-modal]');
      if (closeM) {
        closeModal(closeM.dataset.closeModal);
        return;
      }

      // Interaksi di dalam Modal Detail Produk
      const pdpColor = e.target.closest('[data-pdp-color]');
      if (pdpColor) {
        state.selectedColor = pdpColor.dataset.pdpColor;
        renderProductModal();
        return;
      }
      const pdpSize = e.target.closest('[data-pdp-size]');
      if (pdpSize) {
        state.selectedSize = pdpSize.dataset.pdpSize;
        renderProductModal();
        return;
      }
      if (e.target.closest('#pdpQtyMinus')) {
        state.selectedQty = Math.max(1, state.selectedQty - 1);
        renderProductModal();
        return;
      }
      if (e.target.closest('#pdpQtyPlus')) {
        const p = getProduct(state.activeProductId);
        if (p) state.selectedQty = Math.min(p.stock, state.selectedQty + 1);
        renderProductModal();
        return;
      }
      if (e.target.closest('#pdpAddBtn')) {
        addToCart(state.activeProductId, state.selectedColor, state.selectedSize, state.selectedQty);
        closeModal('productModal');
        openDrawer('cartDrawer');
        return;
      }
      if (e.target.closest('#pdpWishBtn')) {
        toggleWishlist(state.activeProductId);
        renderProductModal();
      }
    });

    // Tutup overlay dengan tombol Escape
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      document.querySelectorAll('.modal.open').forEach((m) => closeModal(m.id));
      document.querySelectorAll('.drawer.open').forEach((d) => closeDrawer(d.id));
      if (mobileNav.classList.contains('open')) {
        mobileNav.classList.remove('open');
        mobileNav.setAttribute('aria-hidden', 'true');
        syncBodyScroll();
      }
    });
  }

  /* ---------- Init ---------- */
  function init() {
    renderCategoryPills();
    renderProducts();
    renderCart();
    renderWishlist();
    bindEvents();
  }

  init();
})();
