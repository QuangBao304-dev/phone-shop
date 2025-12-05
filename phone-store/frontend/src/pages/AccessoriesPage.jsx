import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const AccessoriesPage = () => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  // --- STATE DỮ LIỆU ---
  const [allProducts, setAllProducts] = useState([]); // Dữ liệu gốc
  const [displayProducts, setDisplayProducts] = useState([]); // Dữ liệu hiển thị
  const [loading, setLoading] = useState(true);

  // --- STATE BỘ LỌC & SẮP XẾP ---
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [maxPrice, setMaxPrice] = useState(10000000);
  const [sortType, setSortType] = useState("default"); // <--- Thêm State sắp xếp

  // 1. GỌI API LẤY DỮ LIỆU
  useEffect(() => {
    const fetchAccessories = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        // Lọc lấy sản phẩm là Accessory
        // Lưu ý: Nếu trong DB bạn lưu category là "Accessory" chung, thì ta lấy hết.
        // Nếu bạn lưu chi tiết (Tai nghe, Sạc...), bạn có thể chỉnh điều kiện này.
        const accessories = res.data.filter(
          (p) =>
            p.category === "Accessory" ||
            [
              "Tai nghe",
              "Cáp sạc",
              "Pin dự phòng",
              "Ốp lưng",
              "Loa",
              "Chuột",
            ].includes(p.category)
        );

        setAllProducts(accessories);
        setDisplayProducts(accessories);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi tải phụ kiện:", error);
        setLoading(false);
      }
    };
    fetchAccessories();
  }, []);

  // 2. XỬ LÝ LỌC & SẮP XẾP
  useEffect(() => {
    let result = [...allProducts];

    // --- LỌC ---
    // 1. Theo Danh mục
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // 2. Theo Thương hiệu
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }

    // 3. Theo Giá
    result = result.filter((p) => p.rawPrice <= maxPrice);

    // --- SẮP XẾP (SORT) ---
    switch (sortType) {
      case "price-asc": // Giá thấp đến cao
        result.sort((a, b) => a.rawPrice - b.rawPrice);
        break;
      case "price-desc": // Giá cao đến thấp
        result.sort((a, b) => b.rawPrice - a.rawPrice);
        break;
      case "newest": // Mới nhất (theo ID giảm dần)
        result.sort((a, b) => b.id - a.id);
        break;
      default:
        break;
    }

    setDisplayProducts(result);
  }, [selectedCategories, selectedBrands, maxPrice, sortType, allProducts]);

  // Helper Functions
  const handleFilterChange = (type, value) => {
    if (type === "category") {
      setSelectedCategories((prev) =>
        prev.includes(value)
          ? prev.filter((i) => i !== value)
          : [...prev, value]
      );
    } else if (type === "brand") {
      setSelectedBrands((prev) =>
        prev.includes(value)
          ? prev.filter((i) => i !== value)
          : [...prev, value]
      );
    }
  };

  const formatCurrency = (val) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(val);

  const handleQuickAdd = (e, item) => {
    e.preventDefault();
    if (user?.role === "admin") return;

    addToCart({
      id: item.id,
      name: item.name,
      price: item.rawPrice,
      img: item.images?.[0] || item.image,
      quantity: 1,
    });
  };

  return (
    <main className="w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-[#f5f6f8] dark:bg-[#101622] min-h-screen">
      {/* Breadcrumbs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Link
          className="text-gray-500 hover:text-primary text-sm font-medium"
          to="/"
        >
          Trang chủ
        </Link>
        <span className="text-gray-400 text-sm">/</span>
        <span className="text-[#111318] dark:text-white text-sm font-bold">
          Phụ kiện
        </span>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* --- SIDEBAR BỘ LỌC --- */}
        <aside className="w-full lg:w-1/4 xl:w-1/5 space-y-6">
          {/* Filter Category */}
          <div className="bg-white dark:bg-[#182234] p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <h3 className="font-bold text-[#111318] dark:text-white mb-4">
              Danh mục
            </h3>
            <div className="space-y-3">
              {["Accessory", "Tai nghe", "Cáp sạc", "Pin dự phòng", "Loa"].map(
                (cat) => (
                  <label
                    key={cat}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                      checked={selectedCategories.includes(cat)}
                      onChange={() => handleFilterChange("category", cat)}
                    />
                    <span
                      className={`text-sm group-hover:text-primary ${
                        selectedCategories.includes(cat)
                          ? "font-bold text-primary"
                          : "text-gray-600 dark:text-gray-300"
                      }`}
                    >
                      {cat === "Accessory" ? "Tất cả phụ kiện" : cat}
                    </span>
                  </label>
                )
              )}
            </div>
          </div>

          {/* Filter Brand */}
          <div className="bg-white dark:bg-[#182234] p-5 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
            <h3 className="font-bold text-[#111318] dark:text-white mb-4">
              Thương hiệu
            </h3>
            <div className="space-y-3">
              {[
                "Apple",
                "Samsung",
                "Sony",
                "Anker",
                "JBL",
                "Baseus",
                "Logitech",
              ].map((brand) => (
                <label
                  key={brand}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleFilterChange("brand", brand)}
                  />
                  <span
                    className={`text-sm group-hover:text-primary ${
                      selectedBrands.includes(brand)
                        ? "font-bold text-primary"
                        : "text-gray-600 dark:text-gray-300"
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
                Khoảng giá
              </h3>
              <span className="text-xs font-bold text-primary">
                {formatCurrency(maxPrice)}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="10000000"
              step="100000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </aside>

        {/* --- MAIN CONTENT --- */}
        <div className="flex-1">
          {/* Banner */}
          <div className="w-full h-40 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 mb-8 flex items-center px-8 text-white shadow-lg relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-3xl font-black mb-2">Giảm giá đến 50%</h2>
              <p>Phụ kiện chính hãng - Bảo hành 12 tháng</p>
            </div>
            <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-10 translate-y-10">
              <span className="material-symbols-outlined text-[200px]">
                headphones
              </span>
            </div>
          </div>

          {/* Toolbar (Count & Sort) */}
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-500 dark:text-gray-400">
              Tìm thấy <b>{displayProducts.length}</b> sản phẩm
            </p>

            {/* --- COMBOBOX SẮP XẾP --- */}
            <select
              value={sortType}
              onChange={(e) => setSortType(e.target.value)}
              className="bg-white dark:bg-[#182234] border border-gray-300 dark:border-gray-700 text-sm rounded-lg p-2.5 outline-none focus:border-primary text-gray-900 dark:text-white cursor-pointer"
            >
              <option value="default">Nổi bật nhất</option>
              <option value="price-asc">Giá tăng dần</option>
              <option value="price-desc">Giá giảm dần</option>
              <option value="newest">Mới nhất</option>
            </select>
          </div>

          {/* Grid Products */}
          {loading ? (
            <div className="text-center py-20">Đang tải dữ liệu...</div>
          ) : displayProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {displayProducts.map((item) => (
                <Link
                  to={`/product/${item.id}`}
                  key={item._id || item.id}
                  className="group bg-white dark:bg-[#182234] rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  <div className="relative aspect-square p-6 flex items-center justify-center bg-gray-50 dark:bg-gray-800/50">
                    {/* Xử lý ảnh: lấy mảng hoặc đơn, nếu lỗi thì hiện ảnh placeholder */}
                    <img
                      src={
                        item.images?.[0] ||
                        item.image ||
                        "https://placehold.co/100?text=No+Img"
                      }
                      alt={item.name}
                      className="w-full h-full object-contain mix-blend-multiply dark:mix-blend-normal group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-4 flex flex-col flex-1">
                    <div className="text-xs text-gray-500 mb-1">
                      {item.brand}
                    </div>
                    <h3
                      className="font-bold text-[#111318] dark:text-white line-clamp-2 mb-2 group-hover:text-primary transition-colors cursor-pointer"
                      title={item.name}
                    >
                      {item.name}
                    </h3>

                    <div className="flex items-center gap-1 mb-3">
                      {[...Array(5)].map((_, i) => (
                        <span
                          key={i}
                          className={`material-symbols-outlined text-[16px] ${
                            i < Math.floor(item.rating || 5)
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }`}
                        >
                          star
                        </span>
                      ))}
                      <span className="text-xs text-gray-400 ml-1">
                        ({item.reviews || 0})
                      </span>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      <span className="text-lg font-black text-primary">
                        {formatCurrency(item.rawPrice)}
                      </span>

                      {/* Ẩn nút mua nếu là Admin */}
                      {user?.role !== "admin" && (
                        <button
                          onClick={(e) => handleQuickAdd(e, item)}
                          className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            add
                          </span>
                        </button>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-gray-300">
                search_off
              </span>
              <p className="text-gray-500 mt-4">Không tìm thấy phụ kiện nào.</p>
              <button
                onClick={() => {
                  setSelectedBrands([]);
                  setSelectedCategories([]);
                  setMaxPrice(10000000);
                }}
                className="text-primary font-bold mt-2 hover:underline"
              >
                Xóa bộ lọc
              </button>
            </div>
          )}

          {/* Pagination (Giữ nguyên giao diện mẫu) */}
          <div className="flex justify-center mt-12">
            <nav className="flex items-center gap-2">
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary text-white font-bold shadow-lg shadow-blue-500/30">
                1
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300">
                2
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 text-gray-500">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </nav>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AccessoriesPage;
