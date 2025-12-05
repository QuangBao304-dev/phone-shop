import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const OrdersPage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // 1. MOCK DATA: Danh sách đơn hàng giả lập
  const allOrders = [
    {
      id: "#123456",
      date: "23/10/2023",
      status: "delivered", // delivered, shipping, pending, cancelled
      total: 32990000,
      items: [
        {
          name: "iPhone 15 Pro Max 256GB",
          color: "Titan Tự nhiên",
          qty: 1,
          img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/i/p/iphone-15-pro-max_3.png",
        },
      ],
    },
    {
      id: "#123455",
      date: "15/10/2023",
      status: "shipping",
      total: 28490000,
      items: [
        {
          name: "Samsung Galaxy S24 Ultra 512GB",
          color: "Xám Titan",
          qty: 1,
          img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/s/s/ss-s24-ultra-xam-222.png",
        },
      ],
    },
    {
      id: "#123454",
      date: "01/10/2023",
      status: "cancelled",
      total: 15990000,
      items: [
        {
          name: "Xiaomi 14 256GB",
          color: "Đen",
          qty: 1,
          img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/x/i/xiaomi-14_2_.png",
        },
      ],
    },
    {
      id: "#123453",
      date: "25/09/2023",
      status: "pending",
      total: 40990000,
      items: [
        {
          name: "OPPO Find N3 Flip",
          color: "Vàng",
          qty: 1,
          img: "https://cdn2.cellphones.com.vn/insecure/rs:fill:358:358/q:90/plain/https://cellphones.com.vn/media/catalog/product/o/p/oppo-find-n3-flip-2.png",
        },
      ],
    },
  ];

  // State quản lý Tab đang chọn
  const [activeTab, setActiveTab] = useState("all");
  const [filteredOrders, setFilteredOrders] = useState(allOrders);

  // Logic lọc đơn hàng theo Tab
  useEffect(() => {
    if (activeTab === "all") {
      setFilteredOrders(allOrders);
    } else {
      setFilteredOrders(
        allOrders.filter((order) => order.status === activeTab)
      );
    }
  }, [activeTab]);

  const handleLogout = () => {
    const confirmLogout = window.confirm("Bạn có muốn đăng xuất?");
    if (confirmLogout) {
      logout();
      navigate("/login");
    }
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);

  // Hàm lấy màu sắc và chữ hiển thị dựa trên trạng thái
  const getStatusConfig = (status) => {
    switch (status) {
      case "delivered":
        return {
          label: "Đã giao",
          color: "text-green-700 dark:text-green-300",
          bg: "bg-green-100 dark:bg-green-900/50",
          dot: "bg-green-500",
        };
      case "shipping":
        return {
          label: "Đang giao",
          color: "text-yellow-700 dark:text-yellow-300",
          bg: "bg-yellow-100 dark:bg-yellow-900/50",
          dot: "bg-yellow-500",
        };
      case "cancelled":
        return {
          label: "Đã hủy",
          color: "text-red-700 dark:text-red-300",
          bg: "bg-red-100 dark:bg-red-900/50",
          dot: "bg-red-500",
        };
      case "pending":
        return {
          label: "Chờ xử lý",
          color: "text-blue-700 dark:text-blue-300",
          bg: "bg-blue-100 dark:bg-blue-900/50",
          dot: "bg-blue-500",
        };
      default:
        return {
          label: status,
          color: "text-gray-700",
          bg: "bg-gray-100",
          dot: "bg-gray-500",
        };
    }
  };

  if (!user) return null; // Hoặc redirect

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#f5f6f8] dark:bg-[#101622] font-display">
      <div className="flex h-full grow flex-col">
        <div className="px-4 sm:px-6 lg:px-8 xl:px-20 py-10 flex flex-1 justify-center">
          <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl">
            {/* SIDEBAR (Giống trang Profile nhưng highlight mục Lịch sử) */}
            <aside className="w-full md:w-72 flex-shrink-0">
              <div className="flex h-full flex-col bg-white dark:bg-[#182234] p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                <div className="flex flex-col gap-4 pb-6 border-b border-gray-100 dark:border-gray-700">
                  <div className="flex items-center gap-4">
                    <img
                      src={`https://ui-avatars.com/api/?name=${user.fullName}&background=random&color=fff`}
                      alt="Avatar"
                      className="w-14 h-14 rounded-full object-cover border-2 border-gray-100 dark:border-gray-700"
                    />
                    <div className="flex flex-col overflow-hidden">
                      <h1 className="text-[#111318] dark:text-white text-lg font-bold truncate">
                        {user.fullName}
                      </h1>
                      <p className="text-[#606e8a] dark:text-gray-400 text-sm truncate">
                        {user.email}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-1 mt-6">
                  <Link
                    to="/profile"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <span className="material-symbols-outlined">person</span>
                    Thông tin cá nhân
                  </Link>
                  <Link
                    to="#"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <span className="material-symbols-outlined">
                      location_on
                    </span>
                    Sổ địa chỉ
                  </Link>
                  {/* Link Active */}
                  <Link
                    to="/orders"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[#256af4]/10 text-[#256af4] font-medium transition-colors"
                  >
                    <span className="material-symbols-outlined fill-current">
                      receipt_long
                    </span>
                    Lịch sử đơn hàng
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-red-500 transition-colors w-full text-left mt-4 border-t border-gray-100 dark:border-gray-700 pt-6"
                  >
                    <span className="material-symbols-outlined">logout</span>
                    Đăng xuất
                  </button>
                </div>
              </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="flex-1 flex flex-col gap-6">
              <div className="bg-white dark:bg-[#182234] p-6 lg:p-8 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                {/* Header & Filter Tabs */}
                <div className="flex flex-col">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-6">
                    <div>
                      <h2 className="text-[#111318] dark:text-white text-2xl font-bold">
                        Lịch sử đơn hàng
                      </h2>
                      <p className="text-[#606e8a] dark:text-gray-400 mt-1">
                        Quản lý tình trạng đơn hàng của bạn.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 border-b border-gray-200 dark:border-gray-700 pb-4 mb-6">
                    {[
                      { id: "all", label: "Tất cả" },
                      { id: "pending", label: "Chờ xử lý" },
                      { id: "shipping", label: "Đang giao" },
                      { id: "delivered", label: "Đã giao" },
                      { id: "cancelled", label: "Đã hủy" },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors
                                ${
                                  activeTab === tab.id
                                    ? "bg-[#256af4]/10 text-[#256af4]"
                                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                                }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  {/* Order List */}
                  <div className="flex flex-col gap-6">
                    {filteredOrders.length > 0 ? (
                      filteredOrders.map((order) => {
                        const statusConfig = getStatusConfig(order.status);
                        return (
                          <div
                            key={order.id}
                            className="flex flex-col gap-4 border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:border-[#256af4]/50 transition-colors"
                          >
                            {/* Order Header */}
                            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700">
                              <div className="flex flex-col sm:flex-row sm:gap-6">
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  Mã đơn:{" "}
                                  <span className="font-bold text-gray-900 dark:text-white">
                                    {order.id}
                                  </span>
                                </p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                  Ngày đặt:{" "}
                                  <span className="text-gray-900 dark:text-white">
                                    {order.date}
                                  </span>
                                </p>
                              </div>
                              <div
                                className={`flex items-center gap-2 px-3 py-1 rounded-full ${statusConfig.bg}`}
                              >
                                <div
                                  className={`size-2 rounded-full ${statusConfig.dot}`}
                                ></div>
                                <p
                                  className={`text-sm font-medium ${statusConfig.color}`}
                                >
                                  {statusConfig.label}
                                </p>
                              </div>
                            </div>

                            {/* Order Items */}
                            <div className="flex flex-col gap-4">
                              {order.items.map((item, idx) => (
                                <div
                                  key={idx}
                                  className="flex items-start gap-4"
                                >
                                  <div className="bg-gray-100 dark:bg-gray-800 rounded-lg size-20 shrink-0 p-2 flex items-center justify-center border border-gray-200 dark:border-gray-700">
                                    <img
                                      src={item.img}
                                      alt={item.name}
                                      className="w-full h-full object-contain"
                                    />
                                  </div>
                                  <div className="flex flex-col sm:flex-row flex-1 justify-between gap-2">
                                    <div className="flex flex-col">
                                      <h3 className="text-base font-bold text-gray-900 dark:text-white line-clamp-2">
                                        {item.name}
                                      </h3>
                                      <p className="text-sm text-gray-500 dark:text-gray-400">
                                        Màu: {item.color}
                                      </p>
                                      <p className="text-sm text-gray-500 dark:text-gray-400">
                                        x{item.qty}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>

                            {/* Order Footer */}
                            <div className="flex flex-col sm:flex-row items-end sm:items-center justify-between gap-4 pt-4 border-t border-gray-200 dark:border-gray-700 mt-2">
                              <div className="text-right sm:text-left w-full sm:w-auto">
                                <p className="text-base font-bold text-gray-900 dark:text-white">
                                  Tổng tiền:{" "}
                                  <span className="text-[#256af4] text-lg">
                                    {formatPrice(order.total)}
                                  </span>
                                </p>
                              </div>
                              <div className="flex gap-3 w-full sm:w-auto">
                                <button className="flex-1 sm:flex-none px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-800 text-sm font-medium transition-colors">
                                  Liên hệ hỗ trợ
                                </button>
                                <button className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-[#256af4] border border-[#256af4] hover:bg-[#256af4]/5 text-sm font-bold transition-colors">
                                  <span>Xem chi tiết</span>
                                  <span className="material-symbols-outlined text-lg">
                                    arrow_forward
                                  </span>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      // Empty State
                      <div className="flex flex-col items-center justify-center py-12 text-center">
                        <span className="material-symbols-outlined text-6xl text-gray-300 mb-4">
                          receipt_long
                        </span>
                        <p className="text-gray-500">
                          Không tìm thấy đơn hàng nào trong mục này.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrdersPage;
