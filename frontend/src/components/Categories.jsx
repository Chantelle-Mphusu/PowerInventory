import  { useState, useEffect } from "react";
import axios from "axios";

const Categories = () => {
  const [categoryName, setCategoryName] = useState("");
  const [categoryDescription, setCategoryDescription] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editCategory, setEditCategory] = useState(null);

  const CATEGORY_ENUM = [
  "Young adult",
  "Dark Romance",
  "Science Fiction",
  "Non-fiction",
  "Historical Romance",
  "Self Help",
  "Fantasy"
];

  // Fetch categories on mount + refresh
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:3000/api/category/all", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
        },
      });
      setCategories(response.data.data || []);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editCategory) {
        // Update existing category
        const response = await axios.put(
  `http://localhost:3000/api/category/${editCategory}`,
  { name: categoryName, categoryDescription },
  { headers: { Authorization: `Bearer ${localStorage.getItem("pos-token")}`, "Content-Type": "application/json" } }
);

        if (response.data.success) {
          alert("Category updated successfully");
          setEditCategory(null);
          setCategoryName("");
          setCategoryDescription("");
          fetchCategories();
        }
      } else {
        // Add new category
        const response = await axios.post(
  "http://localhost:3000/api/category/add",
  { name: categoryName, categoryDescription },
  {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
      "Content-Type": "application/json",
    },
  }
);

        if (response.data.success) {
          alert("Category added successfully");
          setCategoryName("");
          setCategoryDescription("");
          fetchCategories();
        }
      }
    } catch (err) {
      console.error("Error submitting category:", err);
      alert("Something went wrong.");
    }
  };

  const handleEdit = (category) => {
    setEditCategory(category._id);
    setCategoryName(category.name);;
    setCategoryDescription(category.categoryDescription);
  };

  const handleCancel = () => {
    setEditCategory(null);
    setCategoryName("");
    setCategoryDescription("");
  };

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm("Are you sure you want to delete this category? This action cannot be undone.");
    if( confirmDelete) {
    try {
      const response = await axios.delete(
        `http://localhost:3000/api/category/${id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("pos-token")}`,
          },
        }
      );

      if (response.data.success) {
        alert("Category deleted successfully");
        fetchCategories();
      }
    } catch (err) {
      console.error("Error deleting category:", err);
      alert("Failed to delete category");
    }
  }
};

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 min-h-screen">
      <h1 className="text-3xl font-bold text-blue-700 mb-6">
        Category Management
      </h1>

      <div className="flex gap-6">
        {/* Add/Edit Category Form */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-purple-200 w-80 flex-shrink-0">
          <h2 className="text-xl font-semibold text-purple-700 mb-4">
            {editCategory ? "Edit Category" : "Add Category"}
          </h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
                            <select
                  value={categoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  className="w-full border border-blue-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
                  required
                >
                  <option value="">Select Category</option>
                  {CATEGORY_ENUM.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>




            <input
              type="text"
              placeholder="Category Description"
              value={categoryDescription}
              onChange={(e) => setCategoryDescription(e.target.value)}
              className="w-full border border-blue-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-400"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium py-2 rounded-lg shadow hover:from-blue-700 hover:to-purple-700 transition duration-200"
            >
              {editCategory ? "Save Changes" : "Add Category"}
            </button>
            {editCategory && (
              <button
                type="button"
                className="w-full mt-2 bg-gray-400 text-white font-medium py-2 rounded-lg shadow hover:bg-red-500 transition duration-200"
                onClick={handleCancel}
              >
                Cancel
              </button>
            )}
          </form>
        </div>

        {/* Existing Categories Table */}
        <div className="bg-white shadow-lg rounded-2xl p-6 border border-blue-200 flex-1">
          <h2 className="text-xl font-semibold text-blue-700 mb-4">
            Existing Categories
          </h2>
          {categories.length === 0 ? (
            <p className="text-gray-500">No categories found.</p>
          ) : (
            <table className="w-full table-auto border-collapse">
              <thead>
                <tr className="bg-blue-100">
                  <th className="border px-4 py-2 text-left">#</th>
                  <th className="border px-4 py-2 text-left">Name</th>
                  <th className="border px-4 py-2 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category, index) => (
                  <tr
                    key={category._id}
                    className="hover:bg-blue-50 transition-colors duration-200"
                  >
                    <td className="border px-4 py-2">{index + 1}</td>
                    <td className="border px-4 py-2">{category.name}</td>
                    <td className="flex gap-2 border px-4 py-2">
                      <button
                        className="bg-green-500 text-white px-3 py-1 rounded-lg hover:bg-green-600 transition duration-200"
                        onClick={() => handleEdit(category)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition duration-200"
                        onClick={() => handleDelete(category._id)}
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
    </div>
  );
};

export default Categories;
