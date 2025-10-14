import { useEffect, useState } from "react";
import axios from "axios";

const DashboardHome = () => {
  const [summaryData, setSummaryData] = useState({
    products: 0,
    categories: 0,
    orders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const token = localStorage.getItem("pos-token");

        const [productsRes, categoriesRes, /*ordersRes*/] = await Promise.all([
          axios.get("http://localhost:3000/api/products/all", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:3000/api/category/all", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          /*axios.get("http://localhost:3000/api/orders/all", {
            headers: { Authorization: `Bearer ${token}` },
          }),*/
        ]);

        setSummaryData({
          products: productsRes.data.data?.length || 0,
          categories: categoriesRes.data.data?.length || 0,
          //orders: ordersRes.data.data?.length || 0,
        });
      } catch (err) {
        console.error("Error fetching dashboard summary:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchSummary();
  }, []);

  if (loading) return <div className="p-6 text-lg">Loading summary...</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Home</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center">
          <span className="text-xl font-semibold">Total Products</span>
          <span className="text-3xl font-bold mt-2">{summaryData.products}</span>
        </div>
        <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center">
          <span className="text-xl font-semibold">Total Categories</span>
          <span className="text-3xl font-bold mt-2">{summaryData.categories}</span>
        </div>
        <div className="bg-white p-6 rounded-xl shadow flex flex-col items-center">
          <span className="text-xl font-semibold">Total Orders</span>
          <span className="text-3xl font-bold mt-2">{summaryData.orders}</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
