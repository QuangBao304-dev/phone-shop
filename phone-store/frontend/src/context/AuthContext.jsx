import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Giữ nguyên logic load user từ localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Hàm Login: Giữ nguyên (Có lưu user và token)
  const login = async (email, password) => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });
      const { token, user } = res.data;

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
      setUser(user);

      // SỬA DÒNG NÀY: Trả về cả object user để LoginPage kiểm tra role
      return { success: true, user: user };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Đăng nhập thất bại",
      };
    }
  };

  // --- SỬA HÀM NÀY: Hàm Register chuẩn nghiệp vụ ---
  const register = async (fullName, email, password) => {
    try {
      // Gọi API đăng ký
      await axios.post("http://localhost:5000/api/auth/register", {
        fullName,
        email,
        password,
      });

      // QUAN TRỌNG:
      // Không gọi setUser(user) ở đây -> Để không tự động đăng nhập.
      // Không lưu token.

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.response?.data?.message || "Đăng ký thất bại",
      };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
