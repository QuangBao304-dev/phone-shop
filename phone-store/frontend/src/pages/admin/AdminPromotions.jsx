import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminPromotions = () => {
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form Data
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    discountType: "percent",
    discountValue: "",
    minOrderValue: "",
    startDate: "",
    endDate: "",
    description: "",
  });

  // Fetch Data
  const fetchPromotions = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/promotions");
      setPromotions(res.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPromotions();
  }, []);

  // Xử lý Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/promotions", formData);
      alert("Tạo khuyến mãi thành công!");
      setShowModal(false);
      fetchPromotions();
    } catch (error) {
      alert("Lỗi tạo khuyến mãi");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Xóa khuyến mãi này?")) {
      await axios.delete(`http://localhost:5000/api/promotions/${id}`);
      fetchPromotions();
    }
  };

  // Helper
  const formatDate = (d) => new Date(d).toLocaleDateString("vi-VN");
  const formatCurrency = (val) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(val);

  const getStatusBadge = (status) => {
    switch (status) {
      case "active":
        return (
          <span className="rounded-full bg-green-100 text-green-700 px-3 py-1 text-xs font-bold">
            Đang hoạt động
          </span>
        );
      case "upcoming":
        return (
          <span className="rounded-full bg-blue-100 text-blue-700 px-3 py-1 text-xs font-bold">
            Sắp diễn ra
          </span>
        );
      case "expired":
        return (
          <span className="rounded-full bg-gray-200 text-gray-600 px-3 py-1 text-xs font-bold">
            Đã kết thúc
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6 bg-[#f5f6f8] dark:bg-[#101622] min-h-screen font-display">
      {/* Header & Actions */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black text-[#111318] dark:text-white">
          Quản lý khuyến mãi
        </h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 h-10 px-5 text-sm font-bold text-white rounded-lg bg-[#256af4] hover:bg-blue-600 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">add</span>
          <span>Tạo khuyến mãi mới</span>
        </button>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#182234] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">Đang tải...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-4 font-bold">Tên chương trình</th>
                  <th className="px-6 py-4 font-bold">Mã giảm giá</th>
                  <th className="px-6 py-4 font-bold">Thời gian hiệu lực</th>
                  <th className="px-6 py-4 font-bold">Mức giảm</th>
                  <th className="px-6 py-4 font-bold">Điều kiện</th>
                  <th className="px-6 py-4 font-bold">Trạng thái</th>
                  <th className="px-6 py-4 font-bold text-center">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {promotions.map((promo) => (
                  <tr
                    key={promo._id}
                    className="hover:bg-gray-50 dark:hover:bg-white/5"
                  >
                    <td className="px-6 py-4 font-bold text-[#111318] dark:text-white">
                      {promo.name}
                    </td>
                    <td className="px-6 py-4 font-mono text-primary font-bold">
                      {promo.code}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {formatDate(promo.startDate)} -{" "}
                      {formatDate(promo.endDate)}
                    </td>
                    <td className="px-6 py-4 font-bold text-red-500">
                      {promo.discountType === "percent"
                        ? `${promo.discountValue}%`
                        : formatCurrency(promo.discountValue)}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {promo.description ||
                        `Đơn từ ${formatCurrency(promo.minOrderValue)}`}
                    </td>
                    <td className="px-6 py-4">
                      {getStatusBadge(promo.status)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDelete(promo._id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                      >
                        <span className="material-symbols-outlined">
                          delete
                        </span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Form */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-[#182234] rounded-2xl w-full max-w-2xl p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4 dark:text-white">
              Tạo chương trình khuyến mãi
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Tên chương trình"
                  className="p-2 border rounded w-full dark:bg-gray-800"
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
                <input
                  type="text"
                  placeholder="Mã Code (VD: SALE50)"
                  className="p-2 border rounded w-full dark:bg-gray-800"
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, code: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <select
                  className="p-2 border rounded w-full dark:bg-gray-800"
                  onChange={(e) =>
                    setFormData({ ...formData, discountType: e.target.value })
                  }
                >
                  <option value="percent">Giảm theo %</option>
                  <option value="fixed">Giảm số tiền cố định</option>
                </select>
                <input
                  type="number"
                  placeholder="Giá trị giảm"
                  className="p-2 border rounded w-full dark:bg-gray-800"
                  required
                  onChange={(e) =>
                    setFormData({ ...formData, discountValue: e.target.value })
                  }
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs">Ngày bắt đầu</label>
                  <input
                    type="date"
                    className="p-2 border rounded w-full dark:bg-gray-800"
                    required
                    onChange={(e) =>
                      setFormData({ ...formData, startDate: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-xs">Ngày kết thúc</label>
                  <input
                    type="date"
                    className="p-2 border rounded w-full dark:bg-gray-800"
                    required
                    onChange={(e) =>
                      setFormData({ ...formData, endDate: e.target.value })
                    }
                  />
                </div>
              </div>
              <textarea
                placeholder="Mô tả điều kiện áp dụng..."
                className="p-2 border rounded w-full h-20 dark:bg-gray-800"
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              ></textarea>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded text-gray-600 hover:bg-gray-100"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary text-white rounded font-bold hover:bg-blue-600"
                >
                  Tạo khuyến mãi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPromotions;
