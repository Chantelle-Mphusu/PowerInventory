import Product from "../models/Product.js";
import Category from "../models/Category.js";
import Supplier from "../models/Supplier.js";

const AddProduct = async (req, res) => {
  try {
    const { name, stock, price, categoryId, supplierId } = req.body;

    // Validate that category exists
    const category = await Category.findById(categoryId);
    if (!category) {
      return res.status(400).json({ success: false, message: "Category not found" });
    }

    // Validate that supplier exists
    const supplier = await Supplier.findById(supplierId);
    if (!supplier) {
      return res.status(400).json({ success: false, message: "Supplier not found" });
    }

    // Create new product
    const newProduct = new Product({
      name,
      stock,
      price,
      category: category._id, // reference to Category
      supplier: supplier._id, // reference to Supplier
    });

    await newProduct.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: newProduct,
    });
  } catch (error) {
    console.error("Error adding product:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

const getAllProducts = async(req,res) => {

}

const deleteProduct = async(req,res) => {

}

const updateProduct = async(req,res) => {

}
export { AddProduct, getAllProducts, deleteProduct, updateProduct };
