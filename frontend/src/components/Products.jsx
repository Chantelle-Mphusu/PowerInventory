import { useState, useEffect } from "react";
import axios from "axios";

const Products = () => {
  const [addEditModal, setAddEditModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    stock: "",
    price: "",
    categoryId: "",
    supplierId: "",
  });

 
  // Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:3000/api/products/all", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      setProducts(response.data.data || []);
      setFilteredProducts(response.data.data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

 useEffect(() => {
  const CATEGORY_ENUM = [
    "Young adult",
    "Dark Romance",
    "Science Fiction",
    "Non-fiction",
    "Historical Romance",
    "Self Help",
    "Fantasy"
  ];

  const fetchCategoriesAndSuppliers = async () => {
    try {
      const [catRes, supRes] = await Promise.all([
        axios.get("http://localhost:3000/api/category/all", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }),
        axios.get("http://localhost:3000/api/supplier/all", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }),
      ]);

      const categoriesData = catRes.data.data;
      if (!categoriesData || categoriesData.length === 0) {
        setCategories(CATEGORY_ENUM.map((name) => ({ _id: name, name })));
      } else {
        setCategories(categoriesData);
      }

      setSuppliers(supRes.data.data || []);
    } catch (err) {
      console.error("Error fetching categories/suppliers:", err);
    }
  };

  fetchProducts();
  fetchCategoriesAndSuppliers();
}, []);

  

 

  // Search filter
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    if (!value) {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        (product) =>
          product.name.toLowerCase().includes(value) ||
          product.category?.name?.toLowerCase().includes(value) ||
          product.supplier?.name?.toLowerCase().includes(value)
      );
      setFilteredProducts(filtered);
    }
  };

  // Handle form field changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editProduct) {
        // Update existing product
        await axios.put(
          `http://localhost:3000/api/products/update/${editProduct._id}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
            },
          }
        );
        alert("Product updated successfully!");
      } else {
        // Add new product
        await axios.post("http://localhost:3000/api/products/add", formData, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        });
        alert("Product added successfully!");
      }
      fetchProducts();
      closeModal();
    } catch (error) {
      console.error("Error submitting product:", error);
      alert("Failed to save product");
    }
  };

  const closeModal = () => {
    setAddEditModal(false);
    setEditProduct(null);
    setFormData({
      name: "",
      stock: "",
      price: "",
      categoryId: "",
      supplierId: "",
    });
  };

  const handleEdit = (product) => {
    setEditProduct(product);
    setFormData({
      name: product.name,
      stock: product.stock,
      price: product.price,
      categoryId: product.category?._id,
      supplierId: product.supplier?._id,
    });
    setAddEditModal(true);
  };

  //if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="w-full h-full flex flex-col gap-4 p-4">
      <h2 className="font-bold text-lg">Product Management</h2>

      {/* Search and Add button */}
      <div className="flex justify-between items-center">
        <input
          onChange={handleSearch}
          type="text"
          placeholder="Search product"
          className="w-64 border border-blue-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
        />
        <button
          className="cursor-pointer bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium px-6 py-2 rounded-lg shadow hover:from-blue-700 hover:to-purple-700 transition duration-200"
          onClick={() => setAddEditModal(true)}
        >
          Add Product
        </button>
      </div>

      {/* Modal */}
      {addEditModal && (
        <div className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-md p-4 w-1/3 relative">
            <h1 className="text-xl font-bold">
              {editProduct ? "Edit Product" : "Add Product"}
            </h1>
            <button
              className="absolute top-4 right-4 cursor-pointer font-bold text-lg"
              onClick={closeModal}
            >
              X
            </button>

            <form className="flex flex-col gap-4 mt-4" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Product Name"
                className="border p-2 bg-white rounded px-4"
                required
              />
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                placeholder="Stock"
                className="border p-2 bg-white rounded px-4"
                required
              />
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Price"
                className="border p-2 bg-white rounded px-4"
                required
              />

              <select
  name="categoryId"
  value={formData.categoryId}
  onChange={handleChange}
  className="border p-2 bg-white rounded px-4"
  required
>
  <option value="">Select Category</option>
  {categories.map((cat) => (
    <option key={cat._id} value={cat._id}>
      {cat.name}
    </option>
  ))}
</select>

              <select
                name="supplierId"
                value={formData.supplierId}
                onChange={handleChange}
                className="border p-2 bg-white rounded px-4"
                required
              >
                <option value="">Select Supplier</option>
                {suppliers.map((sup) => (
                  <option key={sup._id} value={sup._id}>
                    {sup.name}
                  </option>
                ))}
              </select>

              <div className="flex justify-end gap-4 mt-2">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium py-2 rounded-lg shadow hover:from-blue-700 hover:to-purple-700 transition duration-200"
                >
                  {editProduct ? "Save Changes" : "Add Product"}
                </button>
                <button
                  type="button"
                  className="w-full bg-gray-400 text-white font-medium py-2 rounded-lg shadow hover:bg-red-500 transition duration-200"
                  onClick={closeModal}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Existing products */}
      <div className="bg-white shadow-lg rounded-2xl p-6 border border-blue-200 flex-1">
        <h2 className="text-xl font-semibold text-blue-700 mb-4">
          Existing Products
        </h2>
        {filteredProducts.length === 0 ? (
          <p className="text-gray-500">No Products found.</p>
        ) : (
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-purple-500">
                <th className="border-white text-white px-4 py-2 text-left">#</th>
                <th className="border-white text-white px-4 py-2 text-left">Name</th>
                <th className="border-white text-white px-4 py-2 text-left">Category</th>
                <th className="border-white text-white px-4 py-2 text-left">Stock</th>
                <th className="border-white text-white px-4 py-2 text-left">Price</th>
                <th className="border-white text-white px-4 py-2 text-left">Supplier</th>
                <th className="border-white text-white px-4 py-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product, index) => (
                <tr key={product._id} className="hover:bg-purple-50">
                  <td className="border-white px-4 py-2">{index + 1}</td>
                  <td className="border-white px-4 py-2">{product.name}</td>
                  <td className="border-white px-4 py-2">{product.category?.name}</td>
                  <td className="border-white px-4 py-2">{product.stock}</td>
                  <td className="border-white px-4 py-2">{product.price}</td>
                  <td className="border-white px-4 py-2">{product.supplier?.name}</td>
                  <td className="border-white px-4 py-2">
                    <button
                      className="text-blue-600 hover:underline mr-2"
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-red-600 hover:underline"
                      onClick={async () => {
                        if (window.confirm("Delete this product?")) {
                          await axios.delete(
                            `http://localhost:3000/api/products/delete/${product._id}`,
                            {
                              headers: {
                                Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
                              },
                            }
                          );
                          fetchProducts();
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Products;
