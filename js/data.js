/** Prepare and validate the editable catalog loaded from db/catalog.js. */
(function () {
  'use strict';

  function validateCatalog(catalog) {
    if (!catalog || !Array.isArray(catalog.brands) || !Array.isArray(catalog.categories) || !Array.isArray(catalog.products)) {
      throw new Error('Catalog JSON must include brands, categories, and products arrays.');
    }

    const brandIds = new Set(catalog.brands.map((brand) => brand.id));
    if (brandIds.size !== catalog.brands.length) throw new Error('Brand ids must be unique.');
    const productIds = new Set();
    catalog.products.forEach((product) => {
      if (!product.id || !product.title || !product.brand || !product.category) {
        throw new Error('Every product needs an id, title, brand, and category.');
      }
      if (productIds.has(product.id)) throw new Error(`Duplicate product id: ${product.id}`);
      if (!brandIds.has(product.brand)) throw new Error(`Product "${product.title}" references missing brand "${product.brand}".`);
      if (!product.prices || typeof product.prices.brandNew !== 'number') {
        throw new Error(`Product "${product.title}" needs a numeric prices.brandNew value.`);
      }
      if (!catalog.categories.includes(product.category)) {
        throw new Error(`Add category "${product.category}" to the top-level categories list.`);
      }
      if (product.refurbishable) {
        const grades = product.prices.refurbished || {};
        ['Good', 'Great', 'Like New'].forEach((grade) => {
          if (typeof grades[grade] !== 'number') throw new Error(`Product "${product.title}" needs a refurbished price for ${grade}.`);
        });
      }
      productIds.add(product.id);
      product.refurbishable = Boolean(product.refurbishable);
      product.colors = (product.colors || []).map((color) => {
        const images = color.images || {};
        return {
          ...color,
          hex: /^#[\da-f]{3,8}$/i.test(color.hex || '') ? color.hex : '#777777',
          images: { front: images.front || '', back: images.back || '' },
          image: images.front || ''
        };
      });
      if (!product.colors.length) {
        product.colors = [{ name: 'Standard', hex: '#777777', images: { front: '', back: '' }, image: '' }];
      }
      product.image = product.colors[0]?.images.front || '';
      product.sizes = product.sizes || [];
      product.quantities = product.quantities || [];
      product.gender = product.gender || 'Unisex';
      product.description = product.description || '';
      product.fabric = product.fabric || '';
      product.warehouseCheck = product.warehouseCheck || '';
      product.inventory = product.inventory || { brandNew: {} };
      product.inventory.brandNew = product.inventory.brandNew || {};
    });

    return catalog;
  }

  if (!window.GAMBIT_CATALOG) throw new Error('Load db/catalog.js before js/data.js.');
  window.GAMBIT_DATA = validateCatalog(window.GAMBIT_CATALOG);
})();
