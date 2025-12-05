import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const { user, logout } = useAuth();
  const { totalItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");

  const navLinks = [
    { name: "Trang chủ", path: "/" },
    { name: "Điện thoại", path: "/products" },
    { name: "Phụ kiện", path: "/accessories" },
    { name: "Khuyến mãi", path: "/promotions" },
    { name: "Tin tức", path: "/news" },
  ];

  const isActive = (path) => {
    if (path === "/" && location.pathname !== "/") return false;
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
    setIsMobileMenuOpen(false);
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchTerm)}`);
      setSearchTerm("");
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 dark:bg-[#182234]/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
            >
              <span className="material-symbols-outlined text-3xl">menu</span>
            </button>
            <Link
              to="/"
              className="flex items-center gap-2 text-[#256af4] hover:opacity-80 transition-opacity group"
            >
              <span className="material-symbols-outlined text-4xl group-hover:scale-110 transition-transform">
                smartphone
              </span>
              <h1 className="text-[#111318] dark:text-[#f0f1f5] text-2xl font-black tracking-tighter">
                TechPhone
              </h1>
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-base font-semibold transition-all duration-200 relative py-2 group ${
                  isActive(link.path)
                    ? "text-[#256af4]"
                    : "text-gray-600 dark:text-gray-300 hover:text-[#256af4] dark:hover:text-[#256af4]"
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#256af4] transform origin-left transition-transform duration-300 ${
                    isActive(link.path)
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Thanh tìm kiếm */}
            <form
              onSubmit={handleSearch}
              className="hidden md:flex items-center bg-gray-100 dark:bg-[#101622] rounded-full h-11 px-4 w-64 border border-transparent focus-within:border-[#256af4] focus-within:ring-2 focus-within:ring-[#256af4]/20 transition-all"
            >
              <button
                type="submit"
                className="flex items-center justify-center text-gray-400 hover:text-[#256af4]"
              >
                <span className="material-symbols-outlined">search</span>
              </button>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-transparent border-none outline-none ml-2 w-full text-sm text-[#111318] dark:text-[#f0f1f5] placeholder-gray-500 focus:ring-0"
                placeholder="Tìm kiếm sản phẩm..."
              />
            </form>

            <button
              onClick={() => navigate("/products")}
              className="md:hidden p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full"
            >
              <span className="material-symbols-outlined text-2xl">search</span>
            </button>

            {/* --- PHẦN QUAN TRỌNG: ẨN/HIỆN GIỎ HÀNG DỰA TRÊN QUYỀN ADMIN --- */}
            {user?.role === "admin" ? (
              // Nếu là Admin -> Hiện nút vào Dashboard
              <Link
                to="/admin/dashboard"
                title="Vào trang quản trị"
                className="hidden md:flex items-center gap-1 text-sm font-bold text-[#256af4] bg-[#256af4]/10 px-3 py-2 rounded-lg hover:bg-[#256af4]/20 transition-colors"
              >
                <span className="material-symbols-outlined text-lg">
                  dashboard
                </span>
                Dashboard
              </Link>
            ) : (
              // Nếu là Khách -> Hiện Giỏ hàng
              <Link
                to="/cart"
                className="relative p-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors group"
              >
                <span className="material-symbols-outlined text-2xl group-hover:text-[#256af4]">
                  shopping_cart
                </span>
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 h-5 w-5 bg-red-500 border-2 border-white dark:border-[#182234] rounded-full text-[10px] font-bold text-white flex items-center justify-center animate-bounce-short">
                    {totalItems}
                  </span>
                )}
              </Link>
            )}
            {/* ----------------------------------------------------------- */}

            {/* User Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className={`p-1 rounded-full border transition-all duration-200 ${
                  isUserMenuOpen
                    ? "border-[#256af4] ring-2 ring-[#256af4]/20"
                    : "border-gray-200 dark:border-gray-700 hover:border-[#256af4]"
                }`}
              >
                {user ? (
                  <img
                    src={`https://ui-avatars.com/api/?name=${user.fullName}&background=random&color=fff`}
                    alt={user.fullName}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <span className="material-symbols-outlined text-2xl p-1 text-gray-600 dark:text-gray-300">
                    person
                  </span>
                )}
              </button>

              {isUserMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsUserMenuOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-3 w-56 bg-white dark:bg-[#182234] rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 z-50 animate-fade-in-down origin-top-right">
                    {user ? (
                      <>
                        <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                          <p className="text-sm font-bold text-gray-900 dark:text-white truncate">
                            {user.fullName}
                          </p>
                          <p className="text-xs text-gray-500 truncate">
                            {user.email}
                          </p>
                        </div>

                        {/* Menu cho Admin */}
                        {user.role === "admin" && (
                          <Link
                            to="/admin/dashboard"
                            className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-[#256af4] bg-[#256af4]/5 hover:bg-[#256af4]/10 dark:hover:bg-[#256af4]/20"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              dashboard
                            </span>
                            Trang quản trị
                          </Link>
                        )}

                        <Link
                          to="/profile"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-[#256af4]"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            account_circle
                          </span>{" "}
                          Quản lý tài khoản
                        </Link>

                        {/* Chỉ hiện Đơn mua nếu không phải Admin */}
                        {user.role !== "admin" && (
                          <Link
                            to="/orders"
                            className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-[#256af4]"
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              receipt_long
                            </span>{" "}
                            Đơn mua
                          </Link>
                        )}

                        <button
                          onClick={handleLogout}
                          className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 font-medium border-t border-gray-100 dark:border-gray-700 mt-1 pt-2"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            logout
                          </span>{" "}
                          Đăng xuất
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          to="/login"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-[#256af4]"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            login
                          </span>{" "}
                          Đăng nhập
                        </Link>
                        <Link
                          to="/register"
                          className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-[#256af4]"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            person_add
                          </span>{" "}
                          Đăng ký
                        </Link>
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE MENU (Cũng cần ẩn giỏ hàng nếu là admin) */}
      <div className={`lg:hidden ...`}>
        {/* ... (Phần overlay giữ nguyên) ... */}

        <div className={`lg:hidden fixed inset-y-0 left-0 z-50 w-[80%] ...`}>
          {/* ... (Phần Header Mobile Menu giữ nguyên) ... */}

          {/* Mobile Auth Actions */}
          <div className="border-t border-gray-100 dark:border-gray-800 mt-6 pt-6">
            {user ? (
              <div className="space-y-2">
                {/* ... (Info user giữ nguyên) ... */}

                {user.role === "admin" && (
                  <Link
                    to="/admin/dashboard"
                    className="block px-4 py-3 rounded-lg text-[#256af4] font-bold bg-[#256af4]/10"
                  >
                    Vào trang quản trị
                  </Link>
                )}

                <Link to="/profile" className="...">
                  Quản lý tài khoản
                </Link>

                {/* Chỉ hiện đơn mua cho khách */}
                {user.role !== "admin" && (
                  <Link to="/orders" className="...">
                    Đơn mua của tôi
                  </Link>
                )}

                <button onClick={handleLogout} className="...">
                  Đăng xuất
                </button>
              </div>
            ) : (
              // ... (Phần chưa đăng nhập giữ nguyên) ...
              <div className="space-y-2">
                {/* ... Login/Register Links ... */}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
