import React from "react";
import { Link, useNavigate, Outlet, useLocation } from "react-router-dom"; // Import Outlet
import { useAuth } from "../context/AuthContext";

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    if (window.confirm("Bạn có chắc muốn đăng xuất?")) {
      logout();
      navigate("/login");
    }
  };

  // Hàm kiểm tra link active để tô màu
  const isActive = (path) => location.pathname === path;

  return (
    <div className="flex min-h-screen bg-[#f5f6f8] dark:bg-[#101622] font-display">
      {/* --- SIDEBAR DÙNG CHUNG --- */}
      <aside className="w-64 bg-white dark:bg-[#182234] border-r border-gray-200 dark:border-gray-800 fixed inset-y-0 left-0 z-50 flex flex-col">
        <div className="h-20 flex items-center justify-center border-b border-gray-200 dark:border-gray-800">
          <Link to="/" className="flex items-center gap-2 text-[#256af4]">
            <span className="material-symbols-outlined text-3xl">
              admin_panel_settings
            </span>
            <span className="text-xl font-black text-[#111318] dark:text-white">
              PhoneAdmin
            </span>
          </Link>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <div className="px-4 text-xs font-semibold text-gray-400 uppercase mb-2 mt-2">
            Tổng quan
          </div>

          <Link
            to="/admin/dashboard"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-colors ${
              isActive("/admin/dashboard")
                ? "bg-[#256af4]/10 text-[#256af4]"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <span className="material-symbols-outlined">dashboard</span>
            Dashboard
          </Link>

          <div className="px-4 text-xs font-semibold text-gray-400 uppercase mb-2 mt-6">
            Quản lý
          </div>

          <Link
            to="/admin/products"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
              isActive("/admin/products")
                ? "bg-[#256af4]/10 text-[#256af4]"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <span className="material-symbols-outlined">inventory_2</span>
            Sản phẩm
          </Link>

          <Link
            to="/admin/orders"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
              isActive("/admin/orders")
                ? "bg-[#256af4]/10 text-[#256af4]"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <span className="material-symbols-outlined">shopping_cart</span>
            Hóa đơn
          </Link>

          <Link
            to="/admin/users"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
              isActive("/admin/users")
                ? "bg-[#256af4]/10 text-[#256af4]"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <span className="material-symbols-outlined">group</span>
            Khách hàng
          </Link>

          <Link
            to="/admin/reviews"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
              isActive("/admin/reviews")
                ? "bg-[#256af4]/10 text-[#256af4]"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <span className="material-symbols-outlined">reviews</span>
            Đánh giá
          </Link>
          <Link
            to="/admin/promotions"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
              isActive("/admin/promotions")
                ? "bg-[#256af4]/10 text-[#256af4]"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <span className="material-symbols-outlined">campaign</span>
            Khuyến mãi
          </Link>
          <Link
            to="/admin/categories"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
              isActive("/admin/categories")
                ? "bg-[#256af4]/10 text-[#256af4]"
                : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
            }`}
          >
            <span className="material-symbols-outlined">category</span>
            Danh mục
          </Link>
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-colors font-medium"
          >
            <span className="material-symbols-outlined">logout</span>
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT (THAY ĐỔI THEO TRANG) --- */}
      <main className="flex-1 ml-64 p-8">
        {/* Header Chung cho Admin */}
        <header className="flex justify-between items-center mb-8 pb-4 border-b border-gray-200 dark:border-gray-800">
          <div>
            <h2 className="text-sm font-bold text-gray-400 uppercase tracking-wider">
              Khu vực quản trị
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <p className="text-sm font-bold text-[#111318] dark:text-white">
                {user?.fullName || "Admin"}
              </p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>
            <img
              src={`https://ui-avatars.com/api/?name=${
                user?.fullName || "Admin"
              }&background=random`}
              className="h-10 w-10 rounded-full"
              alt="Admin"
            />
          </div>
        </header>

        {/* Đây là nơi nội dung các trang con (Dashboard, Orders, Products) sẽ hiện ra */}
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
