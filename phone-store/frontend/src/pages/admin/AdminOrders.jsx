import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("All");

  // Fetch dữ liệu từ Backend
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/orders");
        setOrders(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi tải đơn hàng:", error);
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Hàm xử lý thay đổi trạng thái
  const handleStatusChange = async (id, newStatus) => {
    try {
      await axios.put(`http://localhost:5000/api/orders/${id}`, {
        status: newStatus,
      });
      // Cập nhật lại giao diện ngay lập tức
      setOrders((prev) =>
        prev.map((order) =>
          order._id === id ? { ...order, status: newStatus } : order
        )
      );
      alert("Cập nhật trạng thái thành công!");
    } catch (error) {
      alert("Lỗi khi cập nhật!");
    }
  };

  // Lọc danh sách hiển thị
  const filteredOrders =
    filterStatus === "All"
      ? orders
      : orders.filter((order) => order.status === filterStatus);

  const formatPrice = (price) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("vi-VN");

  // Helper chọn màu badge trạng thái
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
    <div className="p-6 bg-[#f5f6f8] dark:bg-[#101622] min-h-screen font-display">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-black text-[#111318] dark:text-white">
            Quản lý Hóa đơn
          </h1>
          <p className="text-gray-500 text-sm">
            Theo dõi và xử lý các đơn hàng từ khách hàng.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 mt-4 md:mt-0">
          {["All", "Pending", "Shipping", "Delivered", "Cancelled"].map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${
                  filterStatus === status
                    ? "bg-[#256af4] text-white shadow-lg shadow-blue-500/30"
                    : "bg-white dark:bg-[#182234] text-gray-600 dark:text-gray-300 hover:bg-gray-100"
                }`}
              >
                {status === "All" ? "Tất cả" : status}
              </button>
            )
          )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#182234] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">
            Đang tải dữ liệu...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 dark:bg-white/5 text-gray-500 uppercase text-xs border-b border-gray-200 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-4 font-bold">Mã đơn</th>
                  <th className="px-6 py-4 font-bold">Khách hàng</th>
                  <th className="px-6 py-4 font-bold">Sản phẩm</th>
                  <th className="px-6 py-4 font-bold">Ngày đặt</th>
                  <th className="px-6 py-4 font-bold">Tổng tiền</th>
                  <th className="px-6 py-4 font-bold">Trạng thái</th>
                  <th className="px-6 py-4 font-bold text-right">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {filteredOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium text-[#111318] dark:text-white">
                      #{order._id.slice(-6).toUpperCase()}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900 dark:text-white">
                          {order.shippingAddress.fullName}
                        </span>
                        <span className="text-xs text-gray-500">
                          {order.shippingAddress.phone}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300 max-w-xs truncate">
                      {order.orderItems.map((item) => item.name).join(", ")}
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                      {formatDate(order.createdAt)}
                    </td>
                    <td className="px-6 py-4 font-bold text-[#256af4]">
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
                    <td className="px-6 py-4 text-right">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        className="bg-gray-100 dark:bg-gray-700 border-none text-xs rounded-lg py-1 px-2 focus:ring-2 focus:ring-[#256af4] cursor-pointer outline-none"
                      >
                        <option value="Pending">Chờ xử lý</option>
                        <option value="Shipping">Đang giao</option>
                        <option value="Delivered">Đã giao</option>
                        <option value="Cancelled">Hủy đơn</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredOrders.length === 0 && (
              <div className="p-12 text-center text-gray-500">
                <span className="material-symbols-outlined text-4xl mb-2 block">
                  inbox
                </span>
                Không có đơn hàng nào.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
