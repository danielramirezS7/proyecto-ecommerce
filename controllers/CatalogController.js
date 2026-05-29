const ProductModel = require('../models/Product');

exports.getAllProducts = () => {
  return ProductModel.getAllProducts();
};

exports.getProductById = id => {
  return ProductModel.getProductById(id);
};