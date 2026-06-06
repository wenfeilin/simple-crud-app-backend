const mongoose = require("mongoose");

// Create product schema
const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please enter product name"], // message
    },
    quantity: {
      type: Number,
      required: true,
      default: 0,
    },
    price: {
      type: Number,
      required: true,
      default: 0,
    },
    image: {
      type: String, // url?
      required: false,
    },
  },
  {
    timestamps: true, // will generate two more fields: time of creation and time last updated
  },
);

// Create model to create and use products in db
const Product = mongoose.model("Product", productSchema); // Note: in MongoDb, the collection will be called products (auto lowercase + add 's' to the end)

module.exports = Product;