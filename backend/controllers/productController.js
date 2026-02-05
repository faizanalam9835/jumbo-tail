const Product = require('../models/Product');
const memory = require('../services/memoryStore');
const { rank } = require('../services/rankingService');


// STORE PRODUCT
exports.storeProduct = async (req, res) => {
  try {

    const p = new Product(req.body);
    await p.save();

    memory.save(p.toObject());

    res.json({ productId: p._id });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};


// UPDATE METADATA
exports.updateMetadata = async (req, res) => {
  try {

    const { productId, Metadata } = req.body;

    const p = await Product.findByIdAndUpdate(
      productId,
      { metadata: Metadata },
      { new: true }
    );

    memory.updateMeta(productId, Metadata);

    res.json({
      productId,
      Metadata: p.metadata
    });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};


// SEARCH PRODUCTS
exports.searchProducts = async (req, res) => {
  try {

    const q = req.query.query || "";

    let products = await Product.find();

    if (products.length === 0) {
      products = memory.all();
    }

    const result = rank(products, q);

    res.json({
      data: result.slice(0, 100)
    });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
