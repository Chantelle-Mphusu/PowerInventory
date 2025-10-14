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
      category: category._id,
      supplier: supplier._id,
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
  try {
    const products = await Product.find()
      .populate("category", "name")
      .populate("supplier", "name");
    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching products" });
  }
}

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Product.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }
    res.status(200).json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ success: false, message: "Failed to delete product" });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, stock, price, categoryId, supplierId } = req.body;

    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product not found" });
    }

    // Optional: validate category and supplier
    if (categoryId) {
      const category = await Category.findById(categoryId);
      if (!category) return res.status(400).json({ success: false, message: "Invalid category" });
      product.category = category._id;
    }

    if (supplierId) {
      const supplier = await Supplier.findById(supplierId);
      if (!supplier) return res.status(400).json({ success: false, message: "Invalid supplier" });
      product.supplier = supplier._id;
    }

    // Update product fields
    product.name = name ?? product.name;
    product.stock = stock ?? product.stock;
    product.price = price ?? product.price;

    await product.save();

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ success: false, message: "Failed to update product" });
  }
};

export { AddProduct, getAllProducts, deleteProduct, updateProduct };
