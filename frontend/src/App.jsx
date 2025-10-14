import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './pages/Login';
import LogOut from './pages/LogOut.jsx';
import Root from './utils/Root';
import './App.css';
import ProtectedRoutes from './utils/ProtectedRoutes.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Categories from './components/Categories.jsx';
import Suppliers from './components/Suppliers.jsx';
import Products from './components/Products.jsx';
import DashboardHome from './components/DashboardHome.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Root />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoutes requiredRole={['admin']}>
              <Dashboard />
            </ProtectedRoutes>
          }
        >
          {/* Default dashboard home */}
          <Route index element={<DashboardHome />} />

          {/* Admin child routes */}
          <Route path="categories" element={<Categories />} />
          <Route path="products" element={<Products />} />
          <Route path="suppliers" element={<Suppliers />} />
          <Route path="orders" element={<h1>Orders</h1>} />
          <Route path="users" element={<h1>Users</h1>} />
          <Route path="profile" element={<h1>Profile</h1>} />
          <Route path="logout" element={<LogOut/>} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/customer/dashboard" element={<h1>Customer</h1>} />
        <Route path="/unauthorized" element={<h1>Unauthorized</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
