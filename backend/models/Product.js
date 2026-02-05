const mongoose = require('mongoose');

const MetadataSchema = new mongoose.Schema({
  ram: String,
  screensize: String,
  model: String,
  storage: String,
  brightness: String,
  color: String,
  type: String   
});

const ProductSchema = new mongoose.Schema({
  title: String,
  description: String,
  rating: Number,
  stock: Number,
  price: Number,
  mrp: Number,
  currency: String,

  unitsSold: Number,
  returnRate: Number,
  complaints: Number,

  metadata: MetadataSchema
});

module.exports = mongoose.model('Product', ProductSchema);
