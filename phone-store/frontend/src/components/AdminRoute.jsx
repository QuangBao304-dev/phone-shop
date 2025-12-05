import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminRoute = ({ children }) => {
  const { user } = useAuth();

  // Nếu chưa đăng nhập -> Về trang Login
  if (!user) {
    return <Navigate to="/login" />;
  }

  // Nếu đã đăng nhập nhưng KHÔNG PHẢI ADMIN -> Về trang chủ
  if (user.role !== "admin") {
    return <Navigate to="/" />;
  }

  // Nếu là Admin -> Cho phép truy cập
  return children;
};

export default AdminRoute;
