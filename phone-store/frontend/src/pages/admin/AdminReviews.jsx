import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterRating, setFilterRating] = useState("All"); // Lọc theo số sao

  // 1. Fetch dữ liệu
  const fetchReviews = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/reviews");
      setReviews(res.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // 2. Xử lý Xóa
  const handleDelete = async (id) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa đánh giá này?")) {
      try {
        await axios.delete(`http://localhost:5000/api/reviews/${id}`);
        setReviews((prev) => prev.filter((r) => r._id !== id));
        alert("Đã xóa thành công!");
      } catch (error) {
        alert("Lỗi khi xóa");
      }
    }
  };

  // Logic lọc và hiển thị
  const filteredReviews =
    filterRating === "All"
      ? reviews
      : reviews.filter((r) => r.rating === parseInt(filterRating));

  // Helper render sao
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <span
        key={i}
        className={`material-symbols-outlined text-sm ${
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }`}
      >
        star
      </span>
    ));
  };

  const formatDate = (date) => new Date(date).toLocaleDateString("vi-VN");

  return (
    <div className="p-6 bg-[#f5f6f8] dark:bg-[#101622] min-h-screen font-display">
      {/* Header Stats */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#111318] dark:text-white mb-2">
            Quản lý Đánh giá
          </h1>
          <p className="text-gray-500">
            Xem và quản lý phản hồi từ khách hàng.
          </p>
        </div>

        {/* Stats Mini Cards */}
        <div className="flex gap-4">
          <div className="bg-white dark:bg-[#182234] px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm text-center">
            <p className="text-xs text-gray-500 uppercase font-bold">
              Tổng đánh giá
            </p>
            <p className="text-2xl font-black text-primary">{reviews.length}</p>
          </div>
          <div className="bg-white dark:bg-[#182234] px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm text-center">
            <p className="text-xs text-gray-500 uppercase font-bold">
              Trung bình
            </p>
            <div className="flex items-center gap-1 justify-center">
              <span className="text-2xl font-black text-yellow-500">4.8</span>
              <span className="material-symbols-outlined text-yellow-500 fill-current">
                star
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {["All", 5, 4, 3, 2, 1].map((r) => (
          <button
            key={r}
            onClick={() => setFilterRating(r)}
            className={`px-4 py-2 rounded-lg text-sm font-bold border transition-all whitespace-nowrap flex items-center gap-1 ${
              filterRating === r
                ? "bg-primary text-white border-primary shadow-lg shadow-blue-500/30"
                : "bg-white dark:bg-[#182234] border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50"
            }`}
          >
            {r === "All" ? (
              "Tất cả"
            ) : (
              <>
                {r}{" "}
                <span className="material-symbols-outlined text-sm">star</span>
              </>
            )}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-[#182234] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        {loading ? (
          <div className="p-10 text-center text-gray-500">
            Đang tải dữ liệu...
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 dark:bg-white/5 text-gray-500 uppercase text-xs border-b border-gray-200 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-4 font-bold">Sản phẩm</th>
                  <th className="px-6 py-4 font-bold">Khách hàng</th>
                  <th className="px-6 py-4 font-bold w-1/3">Đánh giá</th>
                  <th className="px-6 py-4 font-bold">Ngày</th>
                  <th className="px-6 py-4 font-bold text-right">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {filteredReviews.map((review) => (
                  <tr
                    key={review._id}
                    className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                  >
                    {/* Sản phẩm */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-lg border border-gray-200 bg-white p-1 flex-shrink-0">
                          <img
                            src={
                              review.product?.image ||
                              review.product?.images?.[0] ||
                              "https://placehold.co/50"
                            }
                            className="h-full w-full object-contain"
                            alt=""
                          />
                        </div>
                        <span className="font-bold text-[#111318] dark:text-white line-clamp-2 max-w-[200px]">
                          {review.product?.name || "Sản phẩm đã xóa"}
                        </span>
                      </div>
                    </td>

                    {/* Khách hàng */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold text-gray-600">
                          {review.user?.hoTen
                            ? review.user.hoTen.charAt(0)
                            : "U"}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 dark:text-white">
                            {review.user?.hoTen || "Ẩn danh"}
                          </p>
                          <p className="text-xs text-gray-500">
                            {review.user?.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Nội dung đánh giá */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 mb-1 text-yellow-400">
                        {renderStars(review.rating)}
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 italic">
                        "{review.comment}"
                      </p>
                    </td>

                    {/* Ngày */}
                    <td className="px-6 py-4 text-gray-500">
                      {formatDate(review.createdAt)}
                    </td>

                    {/* Hành động - ĐÃ CẬP NHẬT */}
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        {/* 1. Nút Xem & Trả lời (Mới) */}
                        <a
                          href={`/product/${
                            review.product?.id || review.product?._id
                          }`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-colors tooltip"
                          title="Đến trang sản phẩm để trả lời"
                        >
                          <span className="material-symbols-outlined">
                            output
                          </span>
                        </a>

                        {/* 2. Nút Xóa (Cũ) */}
                        <button
                          onClick={() => handleDelete(review._id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors tooltip"
                          title="Xóa đánh giá"
                        >
                          <span className="material-symbols-outlined">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredReviews.length === 0 && (
              <div className="p-12 text-center text-gray-500">
                <span className="material-symbols-outlined text-4xl mb-2 block">
                  reviews
                </span>
                Không có đánh giá nào phù hợp.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminReviews;
