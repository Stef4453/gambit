/**
 * GAMBIT - Multi-Page Storefront Interactivity
 * Handles index.html, brands.html, catalog.html, product.html, how-it-works.html, and about.html.
 */

(function () {
  'use strict';

  const { brands, categories, products } = window.GAMBIT_DATA;
  const params = new URLSearchParams(window.location.search);
  const i18n = window.GAMBIT_I18N || { t: (value) => value, formatPrice: (value) => `€${value}`, localizeProduct: (item, field) => item[field] || '' };
  const t = (value) => i18n.t(value);
  const formatPrice = (value) => i18n.formatPrice(value);
  const localizeProduct = (item, field) => i18n.localizeProduct(item, field);

  const state = {
    condition: params.get('condition') || 'all',
    gender: params.get('gender') || 'all',
    brand: params.get('brand') || 'all',
    category: params.get('category') || 'all',
    search: params.get('q') || '',
    sort: 'featured',
    selectedProduct: null,
    selectedCondition: 'New',
    selectedGrade: 'Like New',
    selectedColor: '',
    selectedVariant: '',
    selectedImageView: 'front',
    saved: loadSaved()
  };

  // Shared DOM
  const searchToggleBtn = document.getElementById('search-toggle-btn');
  const searchDrawer = document.getElementById('search-drawer');
  const searchForm = document.getElementById('header-search-form');
  const searchInput = document.getElementById('header-search-input');
  const searchClearBtn = document.getElementById('search-clear-btn');

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuClose = document.getElementById('mobile-menu-close');
  const mobileNavOverlay = document.getElementById('mobile-nav-overlay');

  const savedOpenBtn = document.getElementById('saved-open-btn');
  const savedCloseBtn = document.getElementById('saved-close-btn');
  const savedDrawer = document.getElementById('saved-drawer');
  const savedItems = document.getElementById('saved-items');
  const savedTotal = document.getElementById('saved-total');
  const savedCount = document.getElementById('saved-count');
  const savedClearBtn = document.getElementById('saved-clear-btn');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  // Page-specific DOM
  const brandsGrid = document.getElementById('brands-grid');
  const brandsSearchInput = document.getElementById('brands-search-input');
  const homeFeaturedGrid = document.getElementById('home-featured-grid');
  const productGrid = document.getElementById('product-grid');
  const emptyState = document.getElementById('empty-state');
  const catalogCountLabel = document.getElementById('catalog-count-label');
  const conditionOptions = document.getElementById('condition-filter-options');
  const genderOptions = document.getElementById('gender-filter-options');
  const brandSelect = document.getElementById('brand-select');
  const categoryOptions = document.getElementById('category-filter-options');
  const sortSelect = document.getElementById('sort-select');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');

  // Product Detail Page (product.html)
  const detailContainer = document.getElementById('product-detail-container');
  const detailNotFound = document.getElementById('product-not-found');
  const detailImg = document.getElementById('detail-img');
  const detailBrand = document.getElementById('detail-brand');
  const detailAvailability = document.getElementById('detail-availability');
  const detailTitle = document.getElementById('detail-title');
  const detailPrice = document.getElementById('detail-price');
  const detailOriginalPrice = document.getElementById('detail-original-price');
  const detailConditionOptions = document.getElementById('detail-condition-options');
  const detailGradePicker = document.getElementById('detail-grade-picker');
  const detailGradeOptions = document.getElementById('detail-grade-options');
  const detailConditionNote = document.getElementById('detail-condition-note');
  const detailDesc = document.getElementById('detail-desc');
  const detailCategory = document.getElementById('detail-category');
  const detailFabric = document.getElementById('detail-fabric');
  const detailCheck = document.getElementById('detail-check');
  const detailCheckRow = document.getElementById('detail-check-row');
  const detailColorOptions = document.getElementById('detail-color-options');
  const detailSelectedColor = document.getElementById('detail-selected-color');
  const detailVariantOptions = document.getElementById('detail-variant-options');
  const detailSelectedVariant = document.getElementById('detail-selected-variant');
  const detailOptionLabel = document.getElementById('detail-option-label');
  const detailImageViews = document.getElementById('detail-image-views');
  const detailSaveBtn = document.getElementById('detail-save-btn');
  const breadcrumbBrand = document.getElementById('breadcrumb-brand');
  const breadcrumbTitle = document.getElementById('breadcrumb-title');
  const relatedSection = document.getElementById('related-section');
  const relatedGrid = document.getElementById('related-grid');

  // Quick View Modal (on index.html & catalog.html)
  const productModal = document.getElementById('product-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalImg = document.getElementById('modal-product-img');
  const modalBrand = document.getElementById('modal-product-brand');
  const modalTitle = document.getElementById('modal-product-title');
  const modalPrice = document.getElementById('modal-product-price');
  const modalOriginalPrice = document.getElementById('modal-product-original-price');
  const modalCondition = document.getElementById('modal-product-condition');
  const modalDesc = document.getElementById('modal-product-desc');
  const modalFabric = document.getElementById('modal-product-fabric');
  const modalCheck = document.getElementById('modal-product-check');
  const modalSizeOptions = document.getElementById('modal-size-options');
  const modalAddBtn = document.getElementById('modal-add-btn');

  const REFURBISHED_GRADES = ['Good', 'Great', 'Like New'];
  const REFURBISHED_GRADE_DESCRIPTIONS = {
    Good: 'Visible signs of wear; cleaned and fully functional',
    Great: 'Light signs of wear',
    'Like New': 'Minimal signs of wear'
  };

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]);
  }

  function getConditionOffers(item) {
    return {
      brandNewPrice: item.prices.brandNew,
      refurbishedPrices: item.refurbishable ? (item.prices.refurbished || {}) : {}
    };
  }

  function getInventoryMap(item, condition, grade = state.selectedGrade) {
    if (condition === 'Refurbished') return item.inventory.refurbished?.[grade] || {};
    return item.inventory.brandNew || {};
  }

  function getConditionStockCount(item, condition, grade) {
    const inventory = condition === 'Refurbished' && !grade
      ? Object.values(item.inventory.refurbished || {}).flatMap((gradeInventory) => Object.values(gradeInventory))
      : Object.values(getInventoryMap(item, condition, grade));
    return inventory.reduce((total, optionStock) => {
      return total + Object.values(optionStock || {}).reduce((subtotal, stock) => subtotal + Math.max(0, Number(stock) || 0), 0);
    }, 0);
  }

  function getVariantStock(item, condition, grade, color, option) {
    return Math.max(0, Number(getInventoryMap(item, condition, grade)?.[color]?.[option]) || 0);
  }

  function getVariantValues(item) {
    if (item.quantities?.length) return item.quantities;
    if (item.sizes?.length) return item.sizes;
    return ['One Size'];
  }

  function getSelectedVariantStock(item) {
    return getVariantStock(
      item,
      state.selectedCondition,
      state.selectedGrade,
      state.selectedColor,
      state.selectedVariant
    );
  }

  function getItemAvailability(item) {
    const newStock = getConditionStockCount(item, 'New');
    const refurbStock = item.refurbishable ? getConditionStockCount(item, 'Refurbished') : 0;
    const total = newStock + refurbStock;
    if (!total) return t('Sold Out');
    const newMax = Math.max(0, ...Object.values(item.inventory.brandNew || {}).flatMap((options) => Object.values(options || {})).map(Number));
    const refurbMax = item.refurbishable
      ? Math.max(0, ...Object.values(item.inventory.refurbished || {}).flatMap((gradeInventory) => Object.values(gradeInventory || {})).flatMap((options) => Object.values(options || {})).map(Number))
      : 0;
    return Math.max(newMax, refurbMax) <= 2 ? t('Low Stock') : t('In Stock');
  }

  function getStartingPrice(item) {
    const { brandNewPrice, refurbishedPrices } = getConditionOffers(item);
    const availablePrices = [];
    if (getConditionStockCount(item, 'New') > 0) availablePrices.push(brandNewPrice);
    if (item.refurbishable) {
      REFURBISHED_GRADES.forEach((grade) => {
        if (getConditionStockCount(item, 'Refurbished', grade) > 0 && typeof refurbishedPrices[grade] === 'number') {
          availablePrices.push(refurbishedPrices[grade]);
        }
      });
    }
    return availablePrices.length ? Math.min(...availablePrices) : Math.min(brandNewPrice, ...Object.values(refurbishedPrices));
  }

  function loadSaved() {
    try {
      const raw = localStorage.getItem('gambit_saved_items');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function persistSaved() {
    try {
      localStorage.setItem('gambit_saved_items', JSON.stringify(state.saved));
    } catch {
      // Ignore storage errors
    }
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  function buildProductCardHtml(item) {
    const startingPrice = getStartingPrice(item);
    const availability = getItemAvailability(item);
    const availabilityNote = availability !== t('In Stock')
      ? `<span class="product-availability-note">${availability}</span>`
      : '';
    const conditionLabel = item.refurbishable ? t('Brand New & Refurbished') : t('Brand New');

    return `
      <article class="product-card" data-product-id="${escapeHtml(item.id)}">
        <div class="product-media">
          <a href="./product.html?id=${encodeURIComponent(item.id)}">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)} by ${escapeHtml(item.brand)}" class="product-img" loading="lazy" />
          </a>
          <span class="condition-tag">${conditionLabel}</span>
          <a href="./product.html?id=${encodeURIComponent(item.id)}" class="product-quick-btn">${t('Customize & View')}</a>
        </div>
        <div class="product-info">
          <div class="product-meta-row">
            <span>${escapeHtml(item.brand)}</span>
            <span>${escapeHtml(t(item.category))} &middot; ${escapeHtml(t(item.gender))}</span>
          </div>
          <a href="./product.html?id=${encodeURIComponent(item.id)}" class="product-title">${escapeHtml(item.title)}</a>
          <div class="product-price-row">
            <span class="product-price">${t('From')} ${formatPrice(startingPrice)}</span>
          </div>
          ${item.refurbishable ? `<span class="product-grade">${t('Refurbished: Good, Great, Like New')}</span>` : ''}
          ${availabilityNote}
        </div>
      </article>
    `;
  }

  function renderBrands(filterText = '') {
    if (!brandsGrid) return;
    const query = filterText.trim().toLowerCase();
    const list = brands.filter(
      (b) => !query || b.id.toLowerCase().includes(query) || b.focus.toLowerCase().includes(query)
    );

    brandsGrid.innerHTML = list
      .map((b) => {
        const count = products.filter((p) => p.brand === b.id).length;
        const countText = count > 0
          ? `${count} ${count === 1 ? t('one item listed') : t('multiple items listed')}`
          : t('View in catalog');
        return `
        <a href="./catalog.html?brand=${encodeURIComponent(b.id)}" class="brand-card">
          <div class="brand-card-body">
            <h3 class="brand-card-title">${escapeHtml(b.id)}</h3>
            <p class="brand-card-desc">${escapeHtml(t(b.focus))}</p>
            <span class="brand-card-cta">${countText} &rarr;</span>
          </div>
        </a>
      `;
      })
      .join('');
  }

  function populateBrandSelect() {
    if (!brandSelect) return;
    const optionsHtml = brands
      .map((b) => `<option value="${escapeHtml(b.id)}">${escapeHtml(b.id)}</option>`)
      .join('');
    brandSelect.innerHTML = `<option value="all">${t('All Brands')} (${brands.length})</option>${optionsHtml}`;
    brandSelect.value = state.brand;
  }

  function populateCategoryOptions() {
    if (!categoryOptions) return;
    categoryOptions.innerHTML = [
      `<button type="button" class="filter-btn active" data-category="all">${t('All')}</button>`,
      ...categories.map((category) => `<button type="button" class="filter-btn" data-category="${escapeHtml(category)}">${escapeHtml(t(category))}</button>`)
    ].join('');
  }

  function renderHomeFeatured() {
    if (!homeFeaturedGrid) return;
    const featured = products.filter((p) => p.featured).slice(0, 6);
    homeFeaturedGrid.innerHTML = featured.map(buildProductCardHtml).join('');
  }

  function getFilteredProducts() {
    const query = state.search.trim().toLowerCase();

    const filtered = products.filter((item) => {
      const matchCondition = state.condition === 'all' ||
        (state.condition === 'New' && getConditionStockCount(item, 'New') > 0) ||
        (state.condition === 'Refurbished' && item.refurbishable && getConditionStockCount(item, 'Refurbished') > 0);
      const matchGender = state.gender === 'all' || item.gender === state.gender;
      const matchBrand = state.brand === 'all' || item.brand === state.brand;
      const matchCategory = state.category === 'all' || item.category === state.category;
      const matchSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.gender.toLowerCase().includes(query) ||
        (item.refurbishable && ['refurbished', 'good', 'great', 'like new'].some((term) => term.includes(query))) ||
        'brand new'.includes(query);
      return matchCondition && matchGender && matchBrand && matchCategory && matchSearch;
    });

    if (state.sort === 'price-asc') {
      filtered.sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
    } else if (state.sort === 'price-desc') {
      filtered.sort((a, b) => getStartingPrice(b) - getStartingPrice(a));
    }

    return filtered;
  }

  function renderCatalogProducts() {
    if (!productGrid) return;
    const items = getFilteredProducts();
    catalogCountLabel.textContent = items.length === 1
      ? `${t('Showing')} 1 ${t('item')}`
      : `${t('Showing')} ${items.length} ${t('items')}`;

    if (items.length === 0) {
      productGrid.innerHTML = '';
      emptyState.hidden = false;
      return;
    }

    emptyState.hidden = true;
    productGrid.innerHTML = items.map(buildProductCardHtml).join('');
  }

  function syncActiveButtons() {
    if (conditionOptions) {
      conditionOptions.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.condition === state.condition);
      });
    }
    if (genderOptions) {
      genderOptions.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.gender === state.gender);
      });
    }
    if (brandSelect) {
      brandSelect.value = state.brand;
    }
    if (categoryOptions) {
      categoryOptions.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.category === state.category);
      });
    }
  }

  // --- Dedicated Product Page (product.html) ---
  function renderConditionChoices(item) {
    const { brandNewPrice, refurbishedPrices } = getConditionOffers(item);
    const availableGrades = REFURBISHED_GRADES.filter((grade) => getConditionStockCount(item, 'Refurbished', grade) > 0);
    const availableRefurbishedPrices = availableGrades.map((grade) => refurbishedPrices[grade]).filter((price) => typeof price === 'number');
    const hasBrandNewStock = getConditionStockCount(item, 'New') > 0;
    const hasRefurbishedStock = item.refurbishable && availableGrades.length > 0;
    const preferredCondition = item.defaultCondition === 'refurbished' ? 'Refurbished' : 'New';
    state.selectedCondition = preferredCondition === 'Refurbished' && hasRefurbishedStock
      ? 'Refurbished'
      : hasBrandNewStock ? 'New' : hasRefurbishedStock ? 'Refurbished' : preferredCondition;
    state.selectedGrade = availableGrades.includes(item.defaultQuality)
      ? item.defaultQuality
      : availableGrades[0] || item.defaultQuality || 'Like New';

    detailConditionOptions.innerHTML = `
      <label class="condition-option">
        <input type="radio" name="selected-condition" value="New" ${state.selectedCondition === 'New' ? 'checked' : ''} ${hasBrandNewStock ? '' : 'disabled'}>
        <span class="condition-option-copy">
          <strong>${t('Brand New')}</strong>
          <small>${hasBrandNewStock ? t('Unused, with original tags') : t('Out of stock')}</small>
        </span>
        <strong class="condition-option-price">${formatPrice(brandNewPrice)}</strong>
      </label>
      ${item.refurbishable ? `
        <label class="condition-option">
          <input type="radio" name="selected-condition" value="Refurbished" ${state.selectedCondition === 'Refurbished' ? 'checked' : ''} ${hasRefurbishedStock ? '' : 'disabled'}>
          <span class="condition-option-copy">
            <strong>${t('Refurbished')}</strong>
            <small>${hasRefurbishedStock ? t('Inspected and cleaned; choose a quality rating') : t('Out of stock')}</small>
          </span>
          <strong class="condition-option-price">${availableRefurbishedPrices.length ? `${t('From')} ${formatPrice(Math.min(...availableRefurbishedPrices))}` : t('Sold out')}</strong>
        </label>
      ` : ''}
    `;

    detailGradeOptions.innerHTML = REFURBISHED_GRADES.map((grade) => {
      const inStock = getConditionStockCount(item, 'Refurbished', grade) > 0;
      return `
      <label class="grade-option">
        <input type="radio" name="selected-grade" value="${grade}" ${state.selectedGrade === grade ? 'checked' : ''} ${inStock ? '' : 'disabled'}>
        <span class="grade-option-copy"><strong>${t(grade)}</strong><small>${t(REFURBISHED_GRADE_DESCRIPTIONS[grade])}${inStock ? '' : ` · ${t('Out of stock')}`}</small></span>
        <strong>${typeof refurbishedPrices[grade] === 'number' ? formatPrice(refurbishedPrices[grade]) : '-'}</strong>
      </label>
    `;
    }).join('');

    updateDetailOfferDisplay(item);
  }

  function setDetailImage(item, view = 'front') {
    const color = item.colors.find((entry) => entry.name === state.selectedColor) || item.colors[0];
    if (!color) return;
    const images = color.images || {};
    const hasBack = Boolean(images.back);
    state.selectedImageView = view === 'back' && hasBack ? 'back' : 'front';
    detailImg.src = images[state.selectedImageView] || images.front || item.image;
    detailImg.alt = `${item.title} by ${item.brand} (${state.selectedImageView} view)`;
    detailImageViews.hidden = !hasBack;
    detailImageViews.querySelectorAll('[data-image-view]').forEach((button) => {
      const isActive = button.dataset.imageView === state.selectedImageView;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });
  }

  function renderColorOptions(item) {
    const colors = item.colors.length ? item.colors : [{ name: 'Standard', hex: '#18181B', images: { front: item.image, back: '' } }];
    const options = getVariantValues(item);
    const availableColors = colors.filter((color) => options.some((option) => getVariantStock(
      item, state.selectedCondition, state.selectedGrade, color.name, option
    ) > 0));

    if (!availableColors.some((color) => color.name === state.selectedColor)) {
      state.selectedColor = (availableColors[0] || colors[0]).name;
    }
    detailSelectedColor.textContent = state.selectedColor;
    detailColorOptions.innerHTML = colors.map((color) => {
      const inStock = availableColors.some((entry) => entry.name === color.name);
      const stockNote = inStock ? '' : ` - ${t('out of stock')}`;
      return `
        <button type="button" class="color-swatch ${color.name === state.selectedColor ? 'active' : ''}"
        style="background-color: ${escapeHtml(color.hex)};" data-color-name="${escapeHtml(color.name)}"
          aria-label="${t('Select color')} ${escapeHtml(color.name)}${inStock ? '' : `, ${t('out of stock')}`}" title="${escapeHtml(color.name)}${stockNote}"
          ${inStock ? '' : 'disabled'}></button>
      `;
    }).join('');
    setDetailImage(item, 'front');
  }

  function renderVariantOptions(item) {
    const values = getVariantValues(item);
    const isQuantity = item.quantities?.length > 0;
    detailOptionLabel.textContent = isQuantity ? t('Quantity:') : item.sizes?.length ? t('Size:') : t('Variant:');
    const availableValues = values.filter((value) => getVariantStock(
      item, state.selectedCondition, state.selectedGrade, state.selectedColor, value
    ) > 0);
    if (!availableValues.includes(state.selectedVariant)) {
      state.selectedVariant = availableValues[0] || values[0];
    }
    detailSelectedVariant.textContent = state.selectedVariant;
    detailVariantOptions.innerHTML = values.map((value) => {
      const stock = getVariantStock(item, state.selectedCondition, state.selectedGrade, state.selectedColor, value);
      const label = stock > 0 ? `${value} · ${stock} ${t('in stock')}` : `${value} · ${t('Sold out')}`;
      return `<button type="button" class="size-btn ${value === state.selectedVariant ? 'active' : ''}" data-variant="${escapeHtml(value)}" aria-label="${escapeHtml(label)}" ${stock > 0 ? '' : 'disabled'}>${escapeHtml(value)}</button>`;
    }).join('');

    const stock = getSelectedVariantStock(item);
    detailAvailability.textContent = stock === 0 ? t('Sold Out') : stock <= 2 ? `${t('Low Stock')} · ${stock} ${t('left')}` : `${t('In Stock')} · ${stock} ${t('available')}`;
    detailAvailability.classList.toggle('is-low', stock > 0 && stock <= 2);
    detailAvailability.classList.toggle('is-sold-out', stock === 0);
    detailSaveBtn.disabled = stock === 0;
    detailSaveBtn.textContent = stock === 0 ? t('Currently Sold Out') : t('Save to List');
  }

  function updateDetailOfferDisplay(item) {
    const { brandNewPrice, refurbishedPrices } = getConditionOffers(item);
    if (state.selectedCondition === 'Refurbished' && !item.refurbishable) state.selectedCondition = 'New';
    if (state.selectedCondition === 'Refurbished' && getConditionStockCount(item, 'Refurbished', state.selectedGrade) === 0) {
      const availableGrade = REFURBISHED_GRADES.find((grade) => getConditionStockCount(item, 'Refurbished', grade) > 0);
      if (availableGrade) state.selectedGrade = availableGrade;
    }
    const selectedCondition = state.selectedCondition;
    const useRefurbished = selectedCondition === 'Refurbished';
    const selectedPrice = useRefurbished ? refurbishedPrices[state.selectedGrade] : brandNewPrice;

    detailConditionOptions.querySelectorAll('[name="selected-condition"]').forEach((input) => {
      input.checked = input.value === selectedCondition;
    });
    detailGradeOptions.querySelectorAll('[name="selected-grade"]').forEach((input) => {
      input.checked = input.value === state.selectedGrade;
    });
    detailGradePicker.hidden = !useRefurbished || !item.refurbishable;
    detailPrice.textContent = formatPrice(selectedPrice ?? brandNewPrice);
    detailOriginalPrice.hidden = !useRefurbished;
    if (useRefurbished) detailOriginalPrice.textContent = `${formatPrice(brandNewPrice)} ${t('brand new')}`;
    detailConditionNote.textContent = useRefurbished
      ? `${t(state.selectedGrade)}. ${t('Authenticated, inspected, and cleaned by our warehouse team.')}`
      : t('Unused and unworn, with original tags and packaging where supplied.');
    renderColorOptions(item);
    renderVariantOptions(item);
  }

  function renderProductDetailPage() {
    if (!detailContainer) return;
    const productId = params.get('id');
    const item = products.find((p) => p.id === productId);

    if (!item) {
      detailContainer.hidden = true;
      detailNotFound.hidden = false;
      return;
    }

    state.selectedProduct = item;
    const colors = item.colors && item.colors.length ? item.colors : [{ name: 'Standard', hex: '#18181B', images: { front: item.image, back: '' } }];
    state.selectedColor = colors[0].name;
    state.selectedVariant = getVariantValues(item)[0];
    state.selectedImageView = 'front';

    document.title = `${item.title} - Gambit`;
    breadcrumbBrand.textContent = item.brand;
    breadcrumbTitle.textContent = item.title;

    detailImg.src = colors[0].image || item.image;
    detailImg.alt = `${item.title} by ${item.brand}`;
    detailBrand.textContent = item.brand;
    detailBrand.href = `./catalog.html?brand=${encodeURIComponent(item.brand)}`;
    detailTitle.textContent = item.title;

    detailDesc.textContent = localizeProduct(item, 'description');
    detailCategory.textContent = `${t(item.category)} · ${t(item.gender)}`;
    detailFabric.textContent = localizeProduct(item, 'fabric');
    detailCheck.textContent = localizeProduct(item, 'warehouseCheck');
    detailCheckRow.hidden = !item.warehouseCheck;

    renderConditionChoices(item);

    // Related items
    const related = products.filter((p) => p.id !== item.id && (p.category === item.category || p.brand === item.brand)).slice(0, 3);
    if (related.length > 0 && relatedSection && relatedGrid) {
      relatedSection.hidden = false;
      relatedGrid.innerHTML = related.map(buildProductCardHtml).join('');
    }
  }

  function renderSaved() {
    savedCount.textContent = String(state.saved.length);

    if (state.saved.length === 0) {
      savedItems.innerHTML = '<p class="drawer-empty">You have not saved any items yet. Open any item to bookmark it here.</p>';
      savedTotal.textContent = formatPrice(0);
      return;
    }

    const total = state.saved.reduce((sum, entry) => sum + entry.price, 0);
    savedTotal.textContent = formatPrice(total);

    savedItems.innerHTML = state.saved
      .map(
        (entry, index) => `
      <div class="drawer-item">
        <img src="${escapeHtml(entry.image)}" alt="${escapeHtml(entry.title)}" class="drawer-item-img" />
        <div>
          <p class="drawer-item-title">${escapeHtml(entry.title)}</p>
          <p class="drawer-item-meta">${escapeHtml(entry.brand)} &middot; ${escapeHtml(t(entry.condition))}${entry.wearGrade ? ` - ${escapeHtml(t(entry.wearGrade))}` : ''}</p>
          <p class="drawer-item-meta">${escapeHtml(entry.color || t('Default'))} &middot; ${escapeHtml(entry.quantity || (entry.size ? `${t('Size')} ${entry.size}` : t('One Size')))}</p>
          <p class="drawer-item-meta">${formatPrice(entry.price)}</p>
        </div>
        <button type="button" class="drawer-item-remove" data-remove-index="${index}">${t('Remove')}</button>
      </div>
    `
      )
      .join('');
  }

  function openSavedDrawer() {
    renderSaved();
    savedDrawer.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeSavedDrawer() {
    savedDrawer.hidden = true;
    document.body.style.overflow = '';
  }

  function openMobileNav() {
    mobileNavOverlay.hidden = false;
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    mobileNavOverlay.hidden = true;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  // Event Listeners
  if (brandsSearchInput) {
    brandsSearchInput.addEventListener('input', () => {
      renderBrands(brandsSearchInput.value);
    });
  }

  if (conditionOptions) {
    conditionOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      state.condition = btn.dataset.condition;
      syncActiveButtons();
      renderCatalogProducts();
    });
  }

  if (genderOptions) {
    genderOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      state.gender = btn.dataset.gender;
      syncActiveButtons();
      renderCatalogProducts();
    });
  }

  if (brandSelect) {
    brandSelect.addEventListener('change', () => {
      state.brand = brandSelect.value;
      renderCatalogProducts();
    });
  }

  if (categoryOptions) {
    categoryOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      state.category = btn.dataset.category;
      syncActiveButtons();
      renderCatalogProducts();
    });
  }

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      state.sort = sortSelect.value;
      renderCatalogProducts();
    });
  }

  if (resetFiltersBtn) {
    resetFiltersBtn.addEventListener('click', () => {
      state.condition = 'all';
      state.gender = 'all';
      state.brand = 'all';
      state.category = 'all';
      state.search = '';
      state.sort = 'featured';
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      syncActiveButtons();
      renderCatalogProducts();
    });
  }

  // Product Detail Page Customization Events
  if (detailConditionOptions) {
    detailConditionOptions.addEventListener('change', (e) => {
      if (!state.selectedProduct || e.target.name !== 'selected-condition') return;
      state.selectedCondition = e.target.value;
      updateDetailOfferDisplay(state.selectedProduct);
    });
  }

  if (detailGradeOptions) {
    detailGradeOptions.addEventListener('change', (e) => {
      if (!state.selectedProduct || e.target.name !== 'selected-grade') return;
      state.selectedGrade = e.target.value;
      updateDetailOfferDisplay(state.selectedProduct);
    });
  }

  if (detailColorOptions) {
    detailColorOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('.color-swatch');
      if (!btn || btn.disabled) return;
      state.selectedColor = btn.dataset.colorName;
      detailSelectedColor.textContent = state.selectedColor;
      detailColorOptions.querySelectorAll('.color-swatch').forEach((s) => s.classList.toggle('active', s === btn));
      setDetailImage(state.selectedProduct, 'front');
      renderVariantOptions(state.selectedProduct);
    });
  }

  if (detailImageViews) {
    detailImageViews.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-image-view]');
      if (!btn || !state.selectedProduct) return;
      setDetailImage(state.selectedProduct, btn.dataset.imageView);
    });
  }

  if (detailVariantOptions) {
    detailVariantOptions.addEventListener('click', (e) => {
      const btn = e.target.closest('.size-btn');
      if (!btn || btn.disabled) return;
      state.selectedVariant = btn.dataset.variant;
      detailSelectedVariant.textContent = state.selectedVariant;
      detailVariantOptions.querySelectorAll('.size-btn').forEach((b) => b.classList.toggle('active', b === btn));
      renderVariantOptions(state.selectedProduct);
    });
  }

  if (detailSaveBtn) {
    detailSaveBtn.addEventListener('click', () => {
      if (!state.selectedProduct || getSelectedVariantStock(state.selectedProduct) < 1) return;
      const { brandNewPrice, refurbishedPrices } = getConditionOffers(state.selectedProduct);
      const isRefurbished = state.selectedCondition === 'Refurbished';
      state.saved.push({
        id: state.selectedProduct.id,
        title: state.selectedProduct.title,
        brand: state.selectedProduct.brand,
        condition: isRefurbished ? 'Refurbished' : 'Brand New',
        wearGrade: isRefurbished ? state.selectedGrade : '',
        price: isRefurbished ? refurbishedPrices[state.selectedGrade] : brandNewPrice,
        image: detailImg.src || state.selectedProduct.image,
        color: state.selectedColor,
        size: state.selectedProduct.quantities?.length ? '' : state.selectedVariant,
        quantity: state.selectedProduct.quantities?.length ? state.selectedVariant : ''
      });
      persistSaved();
      renderSaved();
      showToast(`${t('Saved')} ${state.selectedProduct.title} (${state.selectedColor}, ${state.selectedVariant})`);
    });
  }

  // Search Toggle & Submit
  if (searchToggleBtn && searchDrawer) {
    searchToggleBtn.addEventListener('click', () => {
      const isHidden = searchDrawer.hidden;
      searchDrawer.hidden = !isHidden;
      searchToggleBtn.setAttribute('aria-expanded', String(isHidden));
      if (isHidden && searchInput) searchInput.focus();
    });
  }

  if (searchInput) {
    if (state.search) {
      searchInput.value = state.search;
      if (searchDrawer && productGrid) searchDrawer.hidden = false;
    }

    searchInput.addEventListener('input', () => {
      if (productGrid) {
        state.search = searchInput.value;
        renderCatalogProducts();
      }
    });
  }

  if (searchForm) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = searchInput ? searchInput.value.trim() : '';
      if (productGrid) {
        state.search = query;
        renderCatalogProducts();
      } else {
        window.location.href = query
          ? `./catalog.html?q=${encodeURIComponent(query)}`
          : './catalog.html';
      }
    });
  }

  if (searchClearBtn && searchInput) {
    searchClearBtn.addEventListener('click', () => {
      searchInput.value = '';
      state.search = '';
      if (productGrid) renderCatalogProducts();
      searchInput.focus();
    });
  }

  // Saved Drawer Controls
  if (savedOpenBtn) savedOpenBtn.addEventListener('click', openSavedDrawer);
  if (savedCloseBtn) savedCloseBtn.addEventListener('click', closeSavedDrawer);
  if (savedDrawer) {
    savedDrawer.addEventListener('click', (e) => {
      if (e.target === savedDrawer) closeSavedDrawer();
    });
  }

  if (savedItems) {
    savedItems.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-index]');
      if (!btn) return;
      const index = Number(btn.dataset.removeIndex);
      state.saved.splice(index, 1);
      persistSaved();
      renderSaved();
    });
  }

  if (savedClearBtn) {
    savedClearBtn.addEventListener('click', () => {
      state.saved = [];
      persistSaved();
      renderSaved();
    });
  }

  // Mobile Menu Controls
  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileNav);
  if (mobileMenuClose) mobileMenuClose.addEventListener('click', closeMobileNav);
  if (mobileNavOverlay) {
    mobileNavOverlay.addEventListener('click', (e) => {
      if (e.target === mobileNavOverlay || e.target.classList.contains('mobile-nav-link')) {
        closeMobileNav();
      }
    });
  }

  // Escape Key Handling
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (savedDrawer && !savedDrawer.hidden) closeSavedDrawer();
    if (mobileNavOverlay && !mobileNavOverlay.hidden) closeMobileNav();
  });

  // Initial Render
  populateBrandSelect();
  populateCategoryOptions();
  renderBrands();
  renderHomeFeatured();
  syncActiveButtons();
  renderCatalogProducts();
  renderProductDetailPage();
  renderSaved();
})();
