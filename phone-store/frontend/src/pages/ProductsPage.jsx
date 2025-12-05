import React, { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import axios from "axios"; // 1. Import axios
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const ProductsPage = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search"); // Lấy từ khóa tìm kiếm từ URL

  const { addToCart } = useCart();
  const { user } = useAuth();

  // --- STATE QUẢN LÝ DỮ LIỆU ---
  const [allProducts, setAllProducts] = useState([]); // Dữ liệu gốc từ API
  const [displayProducts, setDisplayProducts] = useState([]); // Dữ liệu đã lọc & sort để hiển thị
  const [loading, setLoading] = useState(true);

  // --- STATE BỘ LỌC ---
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(50000000);
  const [sortType, setSortType] = useState("default"); // State lưu kiểu sắp xếp

  // 1. GỌI API LẤY SẢN PHẨM
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        // Chỉ lấy những sản phẩm là "Phone" (Điện thoại)
        const phones = res.data.filter((p) => p.category === "Phone");

        setAllProducts(phones);
        setDisplayProducts(phones);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi tải sản phẩm:", error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // 2. XỬ LÝ LỌC & SẮP XẾP (Chạy mỗi khi filter hoặc sort thay đổi)
  useEffect(() => {
    let result = [...allProducts];

    // --- A. LỌC (Filter) ---

    // 1. Theo từ khóa tìm kiếm (Header)
    if (searchQuery) {
      const lowerQuery = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(lowerQuery) ||
          (p.brand && p.brand.toLowerCase().includes(lowerQuery))
      );
    }

    // 2. Theo Thương hiệu (Sidebar)
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    // 3. Theo Giá (Sidebar)
    result = result.filter((p) => p.rawPrice <= maxPrice);

    // --- B. SẮP XẾP (Sorting) ---
    switch (sortType) {
      case "price-asc": // Giá thấp đến cao
        result.sort((a, b) => a.rawPrice - b.rawPrice);
        break;
      case "price-desc": // Giá cao đến thấp
        result.sort((a, b) => b.rawPrice - a.rawPrice);
        break;
      case "newest": // Mới nhất (Dựa theo ID giảm dần hoặc ngày tạo)
        result.sort((a, b) => b.id - a.id);
        break;
      default: // Phổ biến nhất (Mặc định giữ nguyên hoặc sort theo ID)
        break;
    }

    setDisplayProducts(result);
  }, [allProducts, selectedBrands, maxPrice, searchQuery, sortType]);

  // Helper functions
  const handleBrandChange = (brand) => {
    setSelectedBrands((prev) =>
      prev.includes(brand)
        ? prev.filter((item) => item !== brand)
        : [...prev, brand]
    );
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    if (user?.role === "admin") return; // Admin không mua hàng

    addToCart({
      id: product.id,
      name: product.name,
      price: product.rawPrice,
      img: product.images?.[0] || product.image,
      quantity: 1,
    });
  };

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(amount);

  return (
    <main className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-[#f5f6f8] dark:bg-[#101622] min-h-screen">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 mb-4">
        <Link
          className="text-gray-500 dark:text-gray-400 hover:text-primary text-sm font-medium"
          to="/"
        >
          Trang chủ
        </Link>
        <span className="text-gray-400 dark:text-gray-500 text-sm font-medium">
          /
        </span>
        <span className="text-gray-800 dark:text-gray-200 text-sm font-medium">
          Điện thoại
        </span>
      </div>

      {/* Page Title */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-8">
        <h1 className="text-gray-900 dark:text-white text-4xl font-black tracking-tight">
          {searchQuery
            ? `Kết quả tìm kiếm: "${searchQuery}"`
            : "Tất cả điện thoại"}
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* --- SIDEBAR FILTERS --- */}
        <aside className="w-full lg:w-1/4 xl:w-1/5 space-y-6">
          {/* Filter Brand */}
          <div className="bg-white dark:bg-[#182234] p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <h3 className="font-bold text-[#111318] dark:text-white mb-4">
              Thương hiệu
            </h3>
            <div className="space-y-3">
              {["Apple", "Samsung", "Xiaomi", "OPPO", "Google"].map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandChange(brand)}
                  />
                  <span
                    className={`text-sm group-hover:text-primary transition-colors ${
                      selectedBrands.includes(brand)
                        ? "text-primary font-bold"
                        : "text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {brand}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Filter Price */}
          <div className="bg-white dark:bg-[#182234] p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-[#111318] dark:text-white">
                Mức giá tối đa
              </h3>
              <span className="text-xs font-bold text-primary">
                {formatCurrency(maxPrice)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="50000000"
              step="1000000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-2">
              <span>0đ</span>
              <span>50tr+</span>
            </div>
          </div>
        </aside>

        {/* --- MAIN CONTENT --- */}
        <div className="w-full lg:w-3/4 xl:w-4/5">
          {/* Toolbar (Count & Sort) */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Hiển thị{" "}
              <span className="font-bold text-primary">
                {displayProducts.length}
              </span>{" "}
              sản phẩm
            </p>

            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Sắp xếp theo:
              </span>
              <select
                value={sortType}
                onChange={(e) => setSortType(e.target.value)}
                className="bg-white dark:bg-[#182234] border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-primary focus:border-primary block p-2.5 outline-none cursor-pointer"
              >
                <option value="default">Phổ biến nhất</option>
                <option value="price-asc">Giá: Thấp đến cao</option>
                <option value="price-desc">Giá: Cao đến thấp</option>
                <option value="newest">Mới nhất</option>
              </select>
            </div>
          </div>

          {/* Grid Products */}
          {loading ? (
            <div className="text-center py-20">Đang tải dữ liệu...</div>
          ) : displayProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-[#182234] rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
              <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">
                search_off
              </span>
              <p className="text-gray-500 text-lg">
                Không tìm thấy sản phẩm nào phù hợp.
              </p>
              <button
                onClick={() => {
                  setSelectedBrands([]);
                  setMaxPrice(50000000);
                }}
                className="mt-4 text-primary font-bold hover:underline"
              >
                Xóa bộ lọc
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayProducts.map((product) => (
                <Link
                  to={`/product/${product.id}`}
                  key={product._id || product.id}
                  className="group relative flex flex-col bg-white dark:bg-[#182234] border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1"
                >
                  {/* Image */}
                  <div className="relative aspect-square bg-gray-100 dark:bg-gray-800 flex items-center justify-center p-4">
                    <img
                      src={product.images?.[0] || product.image}
                      alt={product.name}
                      className="h-48 object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                    {product.tag && (
                      <span
                        className={`absolute top-3 left-3 text-white text-xs font-bold px-2 py-1 rounded-full ${
                          product.tagColor || "bg-blue-500"
                        }`}
                      >
                        {product.tag}
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-4 flex flex-col flex-grow">
                    <h3
                      className="text-base font-bold text-gray-900 dark:text-white truncate"
                      title={product.name}
                    >
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {product.specs || "Cấu hình đang cập nhật"}
                    </p>
                    <div className="mt-3 flex items-baseline gap-2 flex-grow items-end">
                      <span className="text-xl font-black text-primary">
                        {formatCurrency(product.rawPrice)}
                      </span>
                      {product.oldPrice && (
                        <span className="text-sm text-gray-400 line-through">
                          {product.oldPrice}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Add Cart Button (Chỉ hiện nếu không phải Admin) */}
                  {user?.role !== "admin" && (
                    <div className="p-4 pt-0">
                      <button
                        onClick={(e) => handleAddToCart(e, product)}
                        className="w-full flex items-center justify-center gap-2 bg-primary/10 text-primary h-10 rounded-lg text-sm font-bold transition-colors hover:bg-primary hover:text-white"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          add_shopping_cart
                        </span>{" "}
                        Thêm vào giỏ
                      </button>
                    </div>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default ProductsPage;
