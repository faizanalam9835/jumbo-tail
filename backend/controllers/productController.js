const Product = require('../models/Product');
const memory = require('../services/memoryStore');
const { rank } = require('../services/rankingService');

// CREATE PRODUCT
exports.storeProduct = async (req, res) => {
  try {
    const { title, price } = req.body;
    if (!title || !price) {
      return res.status(400).json({ error: "title and price are required" });
    }

    const product = await Product.create(req.body);
    memory.save(product);

    res.status(201).json({ productId: product._id });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// UPDATE METADATA
exports.updateMetadata = async (req, res) => {
  try {
    const { productId, metadata } = req.body;
    if (!productId || !metadata) {
      return res.status(400).json({ error: "productId and metadata required" });
    }

    const product = await Product.findByIdAndUpdate(
      productId,
      { metadata },
      { new: true }
    );

    memory.updateMeta(productId, metadata);

    res.json({ productId, metadata: product.metadata });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};

// SEARCH PRODUCTS
exports.searchProducts = async (req, res) => {
  try {
    const q = req.query.query || "";

    let products = await Product.find().lean();
    if (products.length === 0) {
      products = memory.all();
    }

    const result = rank(products, q);
    res.json({ data: result.slice(0, 100) });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
};
