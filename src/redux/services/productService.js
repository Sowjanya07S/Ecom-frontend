const LS_KEY = "teestore_products_v1";

function safeParse(json) {
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? v : null;
  } catch {
    return null;
  }
}

function readFromLS() {
  const raw = localStorage.getItem(LS_KEY);
  if (!raw) return null;
  return safeParse(raw);
}

function writeToLS(items) {
  localStorage.setItem(LS_KEY, JSON.stringify(items));
}

const productService = {
  getAll(defaultProducts) {
    const items = readFromLS();
    if (items) return items;
    writeToLS(defaultProducts);
    return defaultProducts;
  },

  add(product, defaultProducts) {
    const items = this.getAll(defaultProducts);
    const next = [product, ...items];
    writeToLS(next);
    return next;
  },

  update(updated, defaultProducts) {
    const items = this.getAll(defaultProducts);
    const next = items.map((p) => (p.id === updated.id ? updated : p));
    writeToLS(next);
    return next;
  },

  remove(id, defaultProducts) {
    const items = this.getAll(defaultProducts);
    const next = items.filter((p) => p.id !== id);
    writeToLS(next);
    return next;
  },

  reset(defaultProducts) {
    writeToLS(defaultProducts);
    return defaultProducts;
  },
};

export default productService;