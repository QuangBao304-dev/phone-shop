import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext"; // 1. Import Context

const CheckoutPage = () => {
  const navigate = useNavigate();
  // 2. Lấy giỏ hàng thật từ Context
  const { cartItems, totalAmount, clearCart } = useCart();

  const shippingFee = 0; // Miễn phí vận chuyển

  // State Form
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    note: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [isLoading, setIsLoading] = useState(false);

  // Kiểm tra nếu giỏ hàng rỗng thì đá về trang chủ
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate("/cart");
    }
  }, [cartItems, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleOrder = async () => {
    if (!formData.fullName || !formData.phone || !formData.address) {
      alert("Vui lòng điền đầy đủ thông tin giao hàng!");
      return;
    }

    setIsLoading(true);

    // Giả lập gọi API đặt hàng (delay 1.5s)
    setTimeout(() => {
      setIsLoading(false);
      alert(
        `🎉 Đặt hàng thành công!\nCảm ơn ${formData.fullName} đã mua sắm tại TechPhone.`
      );

      // 3. QUAN TRỌNG: Xóa sạch giỏ hàng sau khi mua thành công
      clearCart();

      navigate("/"); // Quay về trang chủ
    }, 1500);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);
  };

  if (cartItems.length === 0) return null; // Tránh flash content khi đang redirect

  return (
    <main className="container mx-auto px-4 py-8 md:py-12 bg-background-light dark:bg-background-dark min-h-screen">
      <div className="flex flex-col-reverse lg:flex-row gap-8 lg:gap-12">
        {/* CỘT TRÁI: FORM */}
        <div className="w-full lg:w-2/3 space-y-8">
          <div>
            <h2 className="text-3xl font-black text-[#111318] dark:text-white">
              Thông tin giao hàng
            </h2>
          </div>

          <div className="bg-white dark:bg-[#182234] rounded-xl border border-gray-200 dark:border-gray-800 p-6 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <label className="block">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Họ và tên
                </span>
                <input
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="Nguyễn Văn A"
                  className="w-full h-12 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Số điện thoại
                </span>
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="0912 345 678"
                  className="w-full h-12 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Email
                </span>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  type="email"
                  placeholder="email@example.com"
                  className="w-full h-12 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Địa chỉ nhận hàng
                </span>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  type="text"
                  placeholder="Số nhà, đường, phường/xã..."
                  className="w-full h-12 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none transition-all"
                />
              </label>
              <label className="block md:col-span-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                  Ghi chú
                </span>
                <textarea
                  name="note"
                  value={formData.note}
                  onChange={handleInputChange}
                  placeholder="Ghi chú về đơn hàng..."
                  className="w-full h-24 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary/50 outline-none transition-all resize-y"
                ></textarea>
              </label>
            </div>
          </div>

          <div className="bg-white dark:bg-[#182234] rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
              <h3 className="text-xl font-bold text-[#111318] dark:text-white">
                Phương thức thanh toán
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <label
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                  paymentMethod === "cod"
                    ? "border-primary bg-primary/5"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="cod"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                  className="w-5 h-5 text-primary focus:ring-primary"
                />
                <span className="ml-4 flex-1 font-medium text-gray-900 dark:text-white">
                  Thanh toán khi nhận hàng (COD)
                </span>
                <span className="material-symbols-outlined text-gray-500">
                  local_shipping
                </span>
              </label>
              <label
                className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all ${
                  paymentMethod === "banking"
                    ? "border-primary bg-primary/5"
                    : "border-gray-200 dark:border-gray-700 hover:border-gray-300"
                }`}
              >
                <input
                  type="radio"
                  name="payment"
                  value="banking"
                  checked={paymentMethod === "banking"}
                  onChange={() => setPaymentMethod("banking")}
                  className="w-5 h-5 text-primary focus:ring-primary"
                />
                <span className="ml-4 flex-1 font-medium text-gray-900 dark:text-white">
                  Chuyển khoản ngân hàng (QR Code)
                </span>
                <span className="material-symbols-outlined text-gray-500">
                  qr_code_scanner
                </span>
              </label>
            </div>
          </div>

          <div className="flex justify-end pt-4">
            <button
              onClick={handleOrder}
              disabled={isLoading}
              className={`w-full sm:w-auto px-8 py-4 bg-primary text-white font-bold rounded-xl shadow-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-2 ${
                isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isLoading ? (
                "Đang xử lý..."
              ) : (
                <>
                  <span>Hoàn tất đặt hàng</span>
                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* CỘT PHẢI: TÓM TẮT (Dùng dữ liệu thật từ cartItems) */}
        <aside className="w-full lg:w-1/3">
          <div className="sticky top-24 bg-white dark:bg-[#182234] rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50">
              <h3 className="text-lg font-bold text-[#111318] dark:text-white">
                Đơn hàng ({cartItems.length} sản phẩm)
              </h3>
            </div>

            <div className="p-6">
              <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="h-16 w-16 rounded-lg border border-gray-200 dark:border-gray-700 bg-white p-1 flex-shrink-0">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="h-full w-full object-contain"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="text-sm font-bold text-gray-900 dark:text-white line-clamp-1">
                          {item.name}
                        </h4>
                        <span className="text-sm font-semibold text-gray-900 dark:text-white ml-2">
                          {formatPrice(item.price)}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        {item.variant}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        x{item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm text-gray-600 dark:text-gray-300 border-t border-gray-100 dark:border-gray-800 pt-4">
                <div className="flex justify-between">
                  <span>Tạm tính</span>
                  <span className="font-medium">
                    {formatPrice(totalAmount)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Phí vận chuyển</span>
                  <span className="text-green-500 font-medium">Miễn phí</span>
                </div>
              </div>

              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                <span className="text-base font-bold text-gray-900 dark:text-white">
                  Tổng cộng
                </span>
                <span className="text-2xl font-black text-primary">
                  {formatPrice(totalAmount + shippingFee)}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default CheckoutPage;
