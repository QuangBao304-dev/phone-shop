import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Dữ liệu giả lập cho Biểu đồ (Sau này có thể tính toán từ API thật)
  const revenueData = [
    { name: "T2", revenue: 4000000 },
    { name: "T3", revenue: 3000000 },
    { name: "T4", revenue: 2000000 },
    { name: "T5", revenue: 2780000 },
    { name: "T6", revenue: 1890000 },
    { name: "T7", revenue: 2390000 },
    { name: "CN", revenue: 3490000 },
  ];

  const topProductsData = [
    { name: "iPhone 15", sales: 40 },
    { name: "S24 Ultra", sales: 30 },
    { name: "Xiaomi 14", sales: 20 },
    { name: "AirPods", sales: 27 },
    { name: "Oppo N3", sales: 18 },
  ];

  // 2. Fetch Đơn hàng mới nhất từ Server
  useEffect(() => {
    const fetchRecentOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders");
        // Lấy 5 đơn mới nhất
        setOrders(res.data.slice(0, 5));
        setLoading(false);
      } catch (error) {
        console.error("Lỗi tải đơn hàng:", error);
        setLoading(false);
      }
    };
    fetchRecentOrders();
  }, []);

  // Helper format tiền & ngày
  const formatPrice = (price) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("vi-VN");

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Shipping":
        return "bg-blue-100 text-blue-800";
      case "Delivered":
        return "bg-green-100 text-green-800";
      case "Cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="animate-fade-in-up">
      <h1 className="text-2xl font-black text-[#111318] dark:text-white mb-6">
        Tổng quan Dashboard
      </h1>

      {/* --- STATS CARDS --- */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          {
            title: "Tổng Doanh Thu",
            value: "150.000.000đ",
            grow: "+15%",
            color: "text-green-600",
            bgIcon: "bg-blue-100 text-blue-600",
            icon: "payments",
          },
          {
            title: "Đơn Hàng Mới",
            value: "32",
            grow: "+5%",
            color: "text-green-600",
            bgIcon: "bg-orange-100 text-orange-600",
            icon: "shopping_bag",
          },
          {
            title: "Khách Hàng Mới",
            value: "15",
            grow: "+12%",
            color: "text-green-600",
            bgIcon: "bg-purple-100 text-purple-600",
            icon: "group",
          },
          {
            title: "Sản Phẩm Tồn",
            value: "1.204",
            grow: "-2%",
            color: "text-red-600",
            bgIcon: "bg-green-100 text-green-600",
            icon: "inventory_2",
          },
        ].map((stat, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-[#182234] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 flex flex-col justify-between h-32"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-wider mb-1">
                  {stat.title}
                </p>
                <h3 className="text-2xl font-black text-[#111318] dark:text-white">
                  {stat.value}
                </h3>
              </div>
              <div className={`p-2 rounded-lg ${stat.bgIcon}`}>
                <span className="material-symbols-outlined text-xl">
                  {stat.icon}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm font-bold">
              <span
                className={`${stat.color} bg-opacity-10 px-1.5 py-0.5 rounded`}
              >
                {stat.grow}
              </span>
              <span className="text-gray-400 font-normal">
                so với tháng trước
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* --- CHARTS SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {/* Biểu đồ Doanh thu (Chiếm 2 phần) */}
        <div className="lg:col-span-2 bg-white dark:bg-[#182234] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-lg text-[#111318] dark:text-white">
              Doanh thu theo tuần
            </h3>
            <select className="bg-gray-50 dark:bg-gray-700 border-none text-xs rounded-lg p-2 outline-none cursor-pointer">
              <option>7 ngày qua</option>
              <option>Tháng này</option>
              <option>Năm nay</option>
            </select>
          </div>

          {/* Thêm flex-1 và min-h-0 để fix lỗi resize */}
          <div className="flex-1 w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={revenueData}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#256af4" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#256af4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E5E7EB"
                />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#111318",
                    border: "none",
                    borderRadius: "8px",
                    color: "#fff",
                  }}
                  itemStyle={{ color: "#fff" }}
                  cursor={{
                    stroke: "#256af4",
                    strokeWidth: 1,
                    strokeDasharray: "5 5",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#256af4"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Biểu đồ Top Sản phẩm (Chiếm 1 phần) */}
        <div className="bg-white dark:bg-[#182234] p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 flex flex-col">
          <h3 className="font-bold text-lg text-[#111318] dark:text-white mb-6">
            Top 5 bán chạy
          </h3>

          {/* Thêm flex-1 và min-h-0 */}
          <div className="flex-1 w-full min-h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topProductsData}
                layout="vertical"
                margin={{ top: 0, right: 0, left: -20, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={true}
                  vertical={false}
                  stroke="#E5E7EB"
                />
                <XAxis type="number" hide />
                <YAxis
                  dataKey="name"
                  type="category"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#4B5563", fontSize: 13, fontWeight: 600 }}
                  width={80}
                />
                <Tooltip
                  cursor={{ fill: "transparent" }}
                  contentStyle={{ borderRadius: "8px" }}
                />
                <Bar dataKey="sales" radius={[0, 4, 4, 0]} barSize={20}>
                  {topProductsData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={index % 2 === 0 ? "#256af4" : "#60a5fa"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* --- RECENT ORDERS TABLE (DỮ LIỆU THẬT) --- */}
      <div className="bg-white dark:bg-[#182234] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
          <h3 className="text-lg font-bold text-[#111318] dark:text-white">
            Giao dịch mới nhất
          </h3>
          <Link
            to="/admin/orders"
            className="text-[#256af4] font-bold text-sm hover:underline flex items-center gap-1"
          >
            Xem tất cả{" "}
            <span className="material-symbols-outlined text-sm">
              arrow_forward
            </span>
          </Link>
        </div>

        {loading ? (
          <div className="p-8 text-center text-gray-500">
            Đang tải dữ liệu...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 dark:bg-white/5 text-gray-500 uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 font-bold">Mã đơn</th>
                  <th className="px-6 py-4 font-bold">Khách hàng</th>
                  <th className="px-6 py-4 font-bold">Ngày đặt</th>
                  <th className="px-6 py-4 font-bold">Tổng tiền</th>
                  <th className="px-6 py-4 font-bold">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {orders.length > 0 ? (
                  orders.map((order) => (
                    <tr
                      key={order._id}
                      className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                    >
                      <td className="px-6 py-4 font-medium text-[#256af4]">
                        #{order._id.slice(-6).toUpperCase()}
                      </td>
                      <td className="px-6 py-4 font-medium text-[#111318] dark:text-white">
                        {order.shippingAddress.fullName}
                      </td>
                      <td className="px-6 py-4 text-gray-500">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="px-6 py-4 font-bold">
                        {formatPrice(order.totalPrice)}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-8 text-center text-gray-500 italic"
                    >
                      Chưa có đơn hàng nào
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
