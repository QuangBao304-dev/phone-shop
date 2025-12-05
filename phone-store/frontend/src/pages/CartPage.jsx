import React, { useState } from "react"; // Thêm useState
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import axios from "axios"; // Import axios

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, totalPrice } = useCart(); // Giả sử totalPrice là tổng tiền gốc
  const navigate = useNavigate();

  // --- STATE KHUYẾN MÃI ---
  const [couponCode, setCouponCode] = useState("");
  const [discountAmount, setDiscountAmount] = useState(0); // Số tiền được giảm
  const [appliedCoupon, setAppliedCoupon] = useState(null); // Thông tin coupon đã áp dụng
  const [couponMessage, setCouponMessage] = useState({ type: "", text: "" }); // Thông báo lỗi/thành công

  // --- HÀM XỬ LÝ ÁP DỤNG MÃ ---
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;

    // Reset trạng thái cũ
    setCouponMessage({ type: "", text: "Đang kiểm tra..." });
    setDiscountAmount(0);
    setAppliedCoupon(null);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/promotions/check",
        {
          code: couponCode,
          orderValue: totalPrice,
        }
      );

      const { discountType, discountValue, name } = res.data;

      // Tính toán số tiền giảm
      let discount = 0;
      if (discountType === "percent") {
        discount = (totalPrice * discountValue) / 100;
      } else {
        discount = discountValue;
      }

      // Cập nhật State
      setDiscountAmount(discount);
      setAppliedCoupon(name);
      setCouponMessage({
        type: "success",
        text: `Áp dụng thành công: ${name}`,
      });
    } catch (error) {
      setCouponMessage({
        type: "error",
        text: error.response?.data?.message || "Mã giảm giá không hợp lệ!",
      });
      setDiscountAmount(0);
    }
  };

  // Tính tổng tiền cuối cùng
  const finalTotal = totalPrice - discountAmount;

  // Helper format
  const formatPrice = (val) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(val);

  if (cartItems.length === 0)
    return "... Giữ nguyên giao diện giỏ hàng trống ...";
  return (
    <main className="w-full max-w-[1200px] mx-auto px-4 py-8 bg-[#f5f6f8] dark:bg-[#101622] min-h-screen">
      <h1 className="text-2xl font-bold mb-6 text-[#111318] dark:text-white">
        Giỏ hàng của bạn
      </h1>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* DANH SÁCH SẢN PHẨM (Giữ nguyên phần này) */}
        <div className="flex-1">
          {/* ... Code hiển thị list sản phẩm cũ ... */}
        </div>

        {/* CỘT TỔNG TIỀN & MÃ GIẢM GIÁ */}
        <div className="w-full lg:w-[350px]">
          <div className="bg-white dark:bg-[#182234] p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800">
            <h3 className="font-bold text-lg mb-4 text-[#111318] dark:text-white">
              Tổng cộng
            </h3>

            <div className="flex justify-between mb-2 text-gray-600 dark:text-gray-400">
              <span>Tạm tính:</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>

            {/* Hiển thị dòng giảm giá nếu có */}
            {discountAmount > 0 && (
              <div className="flex justify-between mb-2 text-green-600 font-medium">
                <span>Giảm giá ({appliedCoupon}):</span>
                <span>-{formatPrice(discountAmount)}</span>
              </div>
            )}

            <div className="flex justify-between mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 text-xl font-black text-primary">
              <span>Thành tiền:</span>
              <span>{formatPrice(finalTotal)}</span>
            </div>

            {/* --- KHUNG NHẬP MÃ GIẢM GIÁ --- */}
            <div className="mt-6">
              <p className="text-sm font-semibold mb-2 text-[#111318] dark:text-white">
                Mã giảm giá / Quà tặng
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                  placeholder="Nhập mã..."
                  className="flex-1 p-2 border rounded-lg uppercase text-sm dark:bg-gray-800 dark:border-gray-600"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="bg-[#256af4] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-600"
                >
                  Áp dụng
                </button>
              </div>
              {/* Thông báo lỗi/thành công */}
              {couponMessage.text && (
                <p
                  className={`text-xs mt-2 ${
                    couponMessage.type === "success"
                      ? "text-green-600"
                      : "text-red-500"
                  }`}
                >
                  {couponMessage.text}
                </p>
              )}
            </div>
            {/* ----------------------------- */}

            <button
              onClick={() => navigate("/checkout")} // (Lưu ý: Cần truyền discount sang trang checkout nếu muốn giữ giá giảm)
              className="w-full mt-6 bg-primary text-white py-3 rounded-lg font-bold text-lg hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30"
            >
              Thanh toán ngay
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
