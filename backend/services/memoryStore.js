// simple in-memory DB if mongo not used
let store = [];

module.exports = {
  save(p) {
    p._id = store.length + 1;
    store.push(p);
    return p;
  },

  all() {
    return store;
  },

  updateMeta(id, meta) {
    const p = store.find(x => x._id == id);
    if (!p) return null;

    p.metadata = meta;
    return p;
  }
};
