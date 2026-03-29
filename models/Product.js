import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  productName: String,
  brand: String,
  price: Number,
  ram: String,
  processor: String,
  storage: String,
  category: String,
  region: String,
});

const Product = mongoose.model("Product", productSchema);

export default Product;