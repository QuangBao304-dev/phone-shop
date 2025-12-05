import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Import Context

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth(); // Lấy hàm login từ Context (đã nối Backend)

  // 1. State quản lý form
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // 2. State ẩn/hiện mật khẩu
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false); // Thêm trạng thái loading để UX tốt hơn

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    setLoading(true);

    // Gọi hàm login
    const result = await login(formData.email, formData.password);

    setLoading(false);

    if (result.success) {
      // --- ĐOẠN CODE QUAN TRỌNG ĐỂ PHÂN QUYỀN ---
      // Kiểm tra role của user vừa đăng nhập
      if (result.user.role === "admin") {
        navigate("/admin/dashboard"); // Nếu là Admin -> Vào Dashboard
      } else {
        navigate("/"); // Nếu là Khách -> Về trang chủ
      }
      // -------------------------------------------
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="flex h-auto min-h-screen w-full flex-col overflow-x-hidden font-display bg-[#f5f6f8] dark:bg-[#101622] text-[#111318] dark:text-white">
      <div className="flex h-full grow flex-col">
        <div className="flex flex-1 justify-center items-center p-4 lg:p-8">
          <div className="flex flex-col w-full max-w-6xl flex-1">
            <div className="flex w-full grow bg-white dark:bg-[#182234] rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-800">
              {/* CỘT TRÁI: FORM ĐĂNG NHẬP */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center p-8 sm:p-12">
                <div className="max-w-md mx-auto w-full">
                  {/* Logo */}
                  <Link
                    to="/"
                    className="flex items-center gap-3 mb-8 hover:opacity-80 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-[#256af4] text-4xl">
                      smartphone
                    </span>
                    <span className="text-2xl font-bold text-[#111318] dark:text-white">
                      TechPhone
                    </span>
                  </Link>

                  <h1 className="text-[#111318] dark:text-white tracking-tight text-[32px] font-bold leading-tight text-left pb-3 pt-6">
                    Chào mừng trở lại!
                  </h1>
                  <p className="text-gray-500 mb-6">
                    Vui lòng nhập thông tin để đăng nhập.
                  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Input Email */}
                    <label className="flex flex-col min-w-40 flex-1">
                      <p className="text-[#111318] dark:text-gray-300 text-base font-medium leading-normal pb-2">
                        Email
                      </p>
                      <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        type="email"
                        className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111318] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#256af4]/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-gray-800 focus:border-[#256af4] h-14 placeholder:text-[#606e8a] dark:placeholder-gray-500 p-[15px] text-base font-normal leading-normal transition-all"
                        placeholder="Nhập email của bạn"
                        required
                      />
                    </label>

                    {/* Input Password */}
                    <div className="flex flex-col w-full">
                      <label className="flex flex-col min-w-40 flex-1">
                        <p className="text-[#111318] dark:text-gray-300 text-base font-medium leading-normal pb-2">
                          Mật khẩu
                        </p>
                        <div className="flex w-full flex-1 items-stretch relative">
                          <input
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            type={showPassword ? "text" : "password"}
                            className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-[#111318] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#256af4]/50 border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-gray-800 focus:border-[#256af4] h-14 placeholder:text-[#606e8a] dark:placeholder-gray-500 p-[15px] pr-12 text-base font-normal leading-normal transition-all"
                            placeholder="Nhập mật khẩu"
                            required
                          />
                          {/* Nút mắt ẩn/hiện */}
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-0 top-0 h-full px-4 text-[#606e8a] dark:text-gray-400 flex items-center justify-center hover:text-[#256af4] transition-colors"
                          >
                            <span className="material-symbols-outlined">
                              {showPassword ? "visibility" : "visibility_off"}
                            </span>
                          </button>
                        </div>
                      </label>
                      <a
                        className="text-[#256af4] text-sm font-normal leading-normal pb-3 pt-3 text-right underline hover:no-underline"
                        href="#"
                      >
                        Quên mật khẩu?
                      </a>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className={`flex items-center justify-center font-bold text-base leading-normal px-6 h-14 rounded-lg bg-[#256af4] text-white hover:bg-blue-600 transition-all duration-200 w-full shadow-lg shadow-blue-500/30
                        ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
                    >
                      {loading ? (
                        <span className="material-symbols-outlined animate-spin">
                          progress_activity
                        </span>
                      ) : (
                        "Đăng nhập"
                      )}
                    </button>
                  </form>

                  {/* Divider */}
                  <div className="relative py-8 flex items-center">
                    <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                    <span className="flex-shrink mx-4 text-gray-500 dark:text-gray-400 text-sm">
                      Hoặc tiếp tục với
                    </span>
                    <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
                  </div>

                  {/* Social Buttons (Giao diện) */}
                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-3 w-full h-12 px-4 rounded-lg border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <img
                        src="https://www.svgrepo.com/show/475656/google-color.svg"
                        className="w-5 h-5"
                        alt="Google"
                      />
                      <span className="text-sm font-medium text-[#111318] dark:text-gray-300">
                        Google
                      </span>
                    </button>
                    <button className="flex items-center justify-center gap-3 w-full h-12 px-4 rounded-lg border border-[#dbdfe6] dark:border-gray-600 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                      <img
                        src="https://www.svgrepo.com/show/475647/facebook-color.svg"
                        className="w-5 h-5"
                        alt="Facebook"
                      />
                      <span className="text-sm font-medium text-[#111318] dark:text-gray-300">
                        Facebook
                      </span>
                    </button>
                  </div>

                  <p className="text-[#606e8a] dark:text-gray-400 text-sm font-normal text-center mt-8">
                    Chưa có tài khoản?{" "}
                    <Link
                      to="/register"
                      className="font-bold text-[#256af4] hover:underline"
                    >
                      Đăng ký ngay
                    </Link>
                  </p>
                </div>
              </div>

              {/* CỘT PHẢI: ẢNH MINH HỌA */}
              <div className="hidden lg:block w-1/2 relative bg-gray-100 dark:bg-gray-900">
                <img
                  src="https://images.unsplash.com/photo-1556656793-02715d8dd660?q=80&w=1974&auto=format&fit=crop"
                  alt="Login Banner"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20"></div>{" "}
                {/* Lớp phủ mờ */}
                <div className="absolute bottom-10 left-10 text-white p-6 max-w-lg">
                  <h3 className="text-3xl font-bold mb-2">
                    Trải nghiệm công nghệ đỉnh cao
                  </h3>
                  <p className="text-lg opacity-90">
                    Mua sắm điện thoại chính hãng với giá tốt nhất thị trường.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
