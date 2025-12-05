import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // Thêm loading cho chuyên nghiệp

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Mật khẩu xác nhận không khớp!");
      return;
    }

    setIsLoading(true); // Bật loading

    // Gọi hàm đăng ký (Hàm này giờ chỉ trả về True/False chứ không đăng nhập)
    const result = await register(
      formData.fullName,
      formData.email,
      formData.password
    );

    setIsLoading(false); // Tắt loading

    if (result.success) {
      // Nghiệp vụ chuẩn: Thông báo -> Chuyển trang Login
      const confirmLogin = confirm(
        "Đăng ký thành công! Bạn có muốn chuyển sang trang Đăng nhập ngay không?"
      );
      if (confirmLogin) {
        navigate("/login");
      }
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center bg-[#f5f6f8] dark:bg-[#101622] p-4 font-display">
      <div className="flex h-full w-full max-w-md flex-col grow justify-center">
        <div className="flex flex-col bg-white dark:bg-[#182234] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="p-6 sm:p-8 flex flex-col gap-6">
            <div className="text-center flex flex-col gap-2">
              <h1 className="text-[#111318] dark:text-white text-3xl font-bold tracking-tight">
                Tạo tài khoản mới
              </h1>
              <p className="text-[#606e8a] dark:text-gray-400 text-base">
                Điền thông tin của bạn để bắt đầu
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {/* ... Các ô input Họ tên, Email giữ nguyên ... */}
              <label className="flex flex-col w-full">
                <span className="text-[#111318] dark:text-gray-200 text-sm font-medium pb-2">
                  Họ và tên
                </span>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-3 rounded-lg border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-gray-800 text-[#111318] dark:text-white focus:border-[#256af4] outline-none"
                  placeholder="Nhập họ tên"
                />
              </label>

              <label className="flex flex-col w-full">
                <span className="text-[#111318] dark:text-gray-200 text-sm font-medium pb-2">
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full h-12 px-3 rounded-lg border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-gray-800 text-[#111318] dark:text-white focus:border-[#256af4] outline-none"
                  placeholder="email@example.com"
                />
              </label>

              {/* ... Các ô input Password giữ nguyên ... */}
              <label className="flex flex-col w-full">
                <span className="text-[#111318] dark:text-gray-200 text-sm font-medium pb-2">
                  Mật khẩu
                </span>
                <div className="relative flex items-center">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full h-12 px-3 pr-10 rounded-lg border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-gray-800 text-[#111318] dark:text-white focus:border-[#256af4] outline-none"
                    placeholder="Nhập mật khẩu"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-0 h-full px-3 text-gray-500 hover:text-[#256af4]"
                  >
                    <span className="material-symbols-outlined">
                      {showPassword ? "visibility" : "visibility_off"}
                    </span>
                  </button>
                </div>
              </label>

              <label className="flex flex-col w-full">
                <span className="text-[#111318] dark:text-gray-200 text-sm font-medium pb-2">
                  Nhập lại mật khẩu
                </span>
                <div className="relative flex items-center">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="w-full h-12 px-3 pr-10 rounded-lg border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-gray-800 text-[#111318] dark:text-white focus:border-[#256af4] outline-none"
                    placeholder="Nhập lại mật khẩu"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-0 h-full px-3 text-gray-500 hover:text-[#256af4]"
                  >
                    <span className="material-symbols-outlined">
                      {showConfirmPassword ? "visibility" : "visibility_off"}
                    </span>
                  </button>
                </div>
              </label>

              <button
                type="submit"
                disabled={isLoading}
                className={`flex items-center justify-center w-full h-12 mt-4 px-6 text-base font-bold text-white bg-[#256af4] rounded-lg hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/30 ${
                  isLoading ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {isLoading ? "Đang xử lý..." : "Đăng Ký"}
              </button>
            </form>

            <p className="text-center text-sm text-gray-500 mt-2">
              Bạn đã có tài khoản?{" "}
              <Link
                to="/login"
                className="ml-1 font-bold text-[#256af4] hover:underline"
              >
                Đăng nhập
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
