// In-memory fallback store
let store = [];

module.exports = {
  save(product) {
    store.push(product);
    return product;
  },

  all() {
    return store;
  },

  updateMeta(id, meta) {
    const p = store.find(x => x._id.toString() === id);
    if (!p) return null;

    p.metadata = meta;
    return p;
  }
};