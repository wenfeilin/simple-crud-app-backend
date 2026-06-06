const Product = require("../models/product.model");

async function getProducts(req, res) {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (err) {
    res.json(500).json({ message: err.message });
  }
}

// Another type of notation
// const getProducts = async (req, res) => {

// };

async function getProduct(req, res) {
  try {
    const { id } = req.params; // destructuring req.params
    const product = await Product.findById(id);

    if (!product) {
      // if product doesn't exist
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function createProduct(req, res) {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    // Note: add `{ new: true } so `findByIdAndUpdate` returns new updated product, otherwise will
    // return old product (before change);
    const product = await Product.findByIdAndUpdate(id, req.body, {
      new: true,
    }); // btw this is called a database call (want to minimize these)

    if (!product) {
      // if product doesn't exist
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      // if product doesn't exist
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

module.exports = {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
