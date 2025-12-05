import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // State quản lý dữ liệu form
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
  });

  const [isSuccess, setIsSuccess] = useState(false);

  // Khi vào trang, tự động điền thông tin user đang đăng nhập vào form
  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName || "",
        phone: user.phone || "", // Nếu user chưa có sdt thì để trống
        address: user.address || "", // Tương tự với địa chỉ
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    // Giả lập gọi API cập nhật (Sau này sẽ nối Backend sau)
    console.log("Dữ liệu cập nhật:", formData);

    setIsSuccess(true);

    // Tắt thông báo thành công sau 3 giây
    setTimeout(() => setIsSuccess(false), 3000);
  };

  const handleLogout = () => {
    const confirmLogout = window.confirm("Bạn có chắc chắn muốn đăng xuất?");
    if (confirmLogout) {
      logout();
      navigate("/login");
    }
  };

  // Nếu chưa đăng nhập thì không hiện trang này (hoặc redirect)
  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p>Vui lòng đăng nhập để xem thông tin.</p>
        <Link to="/login" className="text-primary hover:underline">
          Đăng nhập ngay
        </Link>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#f5f6f8] dark:bg-[#101622] font-display">
      <div className="flex h-full grow flex-col">
        <div className="px-4 sm:px-6 lg:px-8 xl:px-20 py-10 flex flex-1 justify-center">
          <div className="flex flex-col md:flex-row gap-8 w-full max-w-6xl">
            {/* SIDEBAR TRÁI: Menu User */}
            <aside className="w-full md:w-72 flex-shrink-0">
              <div className="flex h-full flex-col bg-white dark:bg-[#182234] p-6 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                {/* User Info Card */}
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

                {/* Navigation Links */}
                <div className="flex flex-col gap-1 mt-6">
                  <Link
                    to="/profile"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[#256af4]/10 text-[#256af4] font-medium transition-colors"
                  >
                    <span className="material-symbols-outlined fill-current">
                      person
                    </span>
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
                  <Link
                    to="/orders"
                    className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <span className="material-symbols-outlined">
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

            {/* MAIN CONTENT: Form chỉnh sửa */}
            <main className="flex-1 flex flex-col gap-6">
              {/* Thông báo thành công */}
              {isSuccess && (
                <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-green-100 dark:bg-green-900/30 border border-green-200 dark:border-green-800 animate-fade-in-down">
                  <span className="material-symbols-outlined text-green-600 dark:text-green-400">
                    check_circle
                  </span>
                  <p className="text-green-800 dark:text-green-300 text-sm font-medium">
                    Thông tin của bạn đã được cập nhật thành công!
                  </p>
                </div>
              )}

              <div className="bg-white dark:bg-[#182234] p-6 lg:p-10 rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm">
                <div className="mb-8">
                  <h2 className="text-[#111318] dark:text-white text-2xl font-bold">
                    Chỉnh sửa hồ sơ
                  </h2>
                  <p className="text-[#606e8a] dark:text-gray-400 mt-1">
                    Cập nhật thông tin cá nhân và địa chỉ giao hàng mặc định.
                  </p>
                </div>

                <form onSubmit={handleUpdate} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Họ và Tên */}
                    <label className="flex flex-col gap-2">
                      <span className="text-[#111318] dark:text-gray-200 text-sm font-semibold">
                        Họ và Tên
                      </span>
                      <input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        type="text"
                        className="w-full h-12 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-[#111318] dark:text-white focus:ring-2 focus:ring-[#256af4]/50 focus:border-[#256af4] outline-none transition-all"
                      />
                    </label>

                    {/* Số điện thoại */}
                    <label className="flex flex-col gap-2">
                      <span className="text-[#111318] dark:text-gray-200 text-sm font-semibold">
                        Số điện thoại
                      </span>
                      <input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        type="text"
                        placeholder="Thêm số điện thoại"
                        className="w-full h-12 px-4 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-[#111318] dark:text-white focus:ring-2 focus:ring-[#256af4]/50 focus:border-[#256af4] outline-none transition-all"
                      />
                    </label>

                    {/* Email (Readonly) */}
                    <label className="flex flex-col gap-2 col-span-1 md:col-span-2">
                      <span className="text-[#111318] dark:text-gray-200 text-sm font-semibold">
                        Email (Không thể thay đổi)
                      </span>
                      <input
                        value={user.email}
                        readOnly
                        type="email"
                        className="w-full h-12 px-4 rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-900 text-gray-500 cursor-not-allowed outline-none"
                      />
                    </label>

                    {/* Địa chỉ */}
                    <label className="flex flex-col gap-2 col-span-1 md:col-span-2">
                      <span className="text-[#111318] dark:text-gray-200 text-sm font-semibold">
                        Địa chỉ giao hàng
                      </span>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="Nhập địa chỉ cụ thể (Số nhà, đường, phường/xã...)"
                        className="w-full h-32 px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-[#111318] dark:text-white focus:ring-2 focus:ring-[#256af4]/50 focus:border-[#256af4] outline-none transition-all resize-y"
                      ></textarea>
                    </label>
                  </div>

                  <div className="flex justify-end mt-4 pt-6 border-t border-gray-100 dark:border-gray-700">
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-8 py-3 rounded-lg text-white bg-[#256af4] hover:bg-blue-600 font-bold shadow-lg shadow-blue-500/30 transition-all"
                    >
                      <span className="material-symbols-outlined">save</span>
                      Lưu thay đổi
                    </button>
                  </div>
                </form>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
