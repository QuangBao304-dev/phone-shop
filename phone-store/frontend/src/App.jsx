import React from "react";
import { Routes, Route, Navigate } from "react-router-dom"; // Thêm Navigate
import Header from "./components/Header";
import Footer from "./components/Footer";

// Import Pages
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import ProfilePage from "./pages/ProfilePage";
import AccessoriesPage from "./pages/AccessoriesPage";
import OrdersPage from "./pages/OrdersPage";
import PromotionsPage from "./pages/PromotionsPage";
import NewsPage from "./pages/NewsPage";

// Import Admin
import AdminLayout from "./components/AdminLayout";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminRoute from "./components/AdminRoute";
import AdminOrders from "./pages/admin/AdminOrders";
import AdminProducts from "./pages/admin/AdminProducts"; // Import thêm nếu có
import AdminUsers from "./pages/admin/AdminUsers";
import AdminReviews from "./pages/admin/AdminReviews"; // Import
import AdminPromotions from "./pages/admin/AdminPromotions"; // Import
import AdminCategories from "./pages/admin/AdminCategories"; // Import

function App() {
  return (
    <Routes>
      {/* --- 1. LUỒNG ADMIN (Nested Routes) --- */}
      {/* AdminRoute bao bọc AdminLayout để bảo vệ toàn bộ khu vực này */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout /> {/* Layout chứa Sidebar & Outlet */}
          </AdminRoute>
        }
      >
        {/* Các trang con sẽ hiện vào vị trí Outlet của AdminLayout */}
        {/* Mặc định vào /admin sẽ chuyển hướng sang dashboard */}
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="users" element={<AdminUsers />} />
        <Route path="reviews" element={<AdminReviews />} />
        <Route path="promotions" element={<AdminPromotions />} />
        <Route path="categories" element={<AdminCategories />} />
      </Route>

      {/* --- 2. LUỒNG KHÁCH HÀNG --- */}
      <Route
        path="*"
        element={
          <div className="flex flex-col min-h-screen w-full overflow-x-hidden font-display bg-[#f5f6f8] dark:bg-[#101622]">
            <Header />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/accessories" element={<AccessoriesPage />} />
              <Route path="/orders" element={<OrdersPage />} />
              <Route path="/promotions" element={<PromotionsPage />} />
              <Route path="/news" element={<NewsPage />} />
            </Routes>
            <Footer />
          </div>
        }
      />
    </Routes>
  );
}

export default App;
