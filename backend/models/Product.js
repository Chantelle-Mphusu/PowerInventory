import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  category: {
    type: mongoose.Schema.Types.ObjectId,   // reference Category
    ref: "Category",
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
  price: {
    type: Number,  // use Number for calculations instead of String
    required: true,
  },
  supplier: {
    type: mongoose.Schema.Types.ObjectId,   // reference Supplier
    ref: "Supplier",
    required: true,
  },
});

const Product = mongoose.model("Product", productSchema);

export default Product;
