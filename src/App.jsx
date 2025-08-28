import React from "react";
import { Routes, Route, Link } from "react-router-dom";

// Customer Pages
import BrowseProducts from "./pages/customer/BrowseProducts";
import Cart from "./pages/customer/Cart";
import ReviewForm from "./pages/customer/ReviewForm";
import OrderPlacement from "./pages/customer/OrderPlacement";

// Manager Pages
import InventoryManagement from "./pages/manager/InventoryManagement";
import StaffManagement from "./pages/manager/StaffManagement";
import SalesReports from "./pages/manager/SalesReports";

// Admin Pages
import UserManagement from "./pages/admin/UserManagement";
import RoleAssignment from "./pages/admin/RoleAssignment";
import AnalyticsDashboard from "./pages/admin/AnalyticsDashboard";

// Auth Pages
import Signup from "./pages/auth/signup";
import Login from "./pages/auth/Login";


const App = () => {
  return (
    <div className="p-6">
      {/* Internal CSS */}
      <style>
        {`
          nav {
            display: flex;
            gap: 20px;
            margin-bottom: 20px;
            padding: 10px;
            background: #f1f1f1;
            border-radius: 10px;
          }
          nav a {
            text-decoration: none;
            font-weight: 600;
            color: #333;
            padding: 6px 12px;
            border-radius: 8px;
            transition: 0.3s;
          }
          nav a:hover {
            background: #007bff;
            color: white;
          }
        `}
      </style>

      <h1 className="text-3xl font-bold mb-4">Role Based System</h1>
      
      <nav>
        {/* Auth Nav */}
        <Link to="/">Signup</Link>
        <Link to="/login">Login</Link>

        {/* Customer Nav */}
        <Link to="/browse">Browse</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/place-order">Place Order</Link>
        <Link to="/review">Review</Link>

        {/* Manager Nav */}
        <Link to="/inventory">Inventory</Link>
        <Link to="/staff">Staff</Link>
        <Link to="/sales">Sales</Link>

        {/* Admin Nav */}
        <Link to="/users">Users</Link>
        <Link to="/roles">Roles</Link>
        <Link to="/analytics">Analytics</Link>
      </nav>

      <Routes>
        {/* Auth Routes */}
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login/>} />

        {/* Customer Routes */}
        <Route path="/browse" element={<BrowseProducts />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/place-order" element={<OrderPlacement />} />
        <Route path="/review" element={<ReviewForm />} />

        {/* Manager Routes */}
        <Route path="/inventory" element={<InventoryManagement />} />
        <Route path="/staff" element={<StaffManagement />} />
        <Route path="/sales" element={<SalesReports />} />

        {/* Admin Routes */}
        <Route path="/users" element={<UserManagement />} />
        <Route path="/roles" element={<RoleAssignment />} />
        <Route path="/analytics" element={<AnalyticsDashboard />} />
      </Routes>
    </div>
  );
};

export default App;
