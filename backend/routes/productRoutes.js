const express = require('express');
const router = express.Router();

const {
  storeProduct,
  updateMetadata,
  searchProducts
} = require('../controllers/productController');

router.post('/v1/product', storeProduct);

router.put('/v1/product/meta-data', updateMetadata);

router.get('/v1/search/product', searchProducts);


module.exports = router;

