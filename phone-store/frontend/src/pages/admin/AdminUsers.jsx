import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch dữ liệu từ API
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users");
      setUsers(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Lỗi tải danh sách user:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 2. Hàm Xóa User
  const handleDelete = async (id) => {
    if (
      window.confirm(
        "Bạn có chắc chắn muốn xóa người dùng này? Hành động này không thể hoàn tác."
      )
    ) {
      try {
        await axios.delete(`http://localhost:5000/api/users/${id}`);
        alert("Đã xóa thành công!");
        fetchUsers(); // Load lại danh sách
      } catch (error) {
        alert(error.response?.data?.message || "Lỗi khi xóa!");
      }
    }
  };

  // Helper format ngày
  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("vi-VN");

  return (
    <div className="p-6 bg-[#f5f6f8] dark:bg-[#101622] min-h-screen font-display">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-black text-[#111318] dark:text-white">
            Quản lý Khách hàng
          </h1>
          <p className="text-gray-500 text-sm">
            Danh sách tất cả tài khoản trong hệ thống ({users.length})
          </p>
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
                  <th className="px-6 py-4 font-bold">Khách hàng</th>
                  <th className="px-6 py-4 font-bold">Liên hệ</th>
                  <th className="px-6 py-4 font-bold">Vai trò</th>
                  <th className="px-6 py-4 font-bold">Ngày tham gia</th>
                  <th className="px-6 py-4 font-bold text-right">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {users.map((user) => (
                  <tr
                    key={user._id}
                    className="hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                  >
                    {/* Cột Tên & Avatar */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                          <img
                            src={`https://ui-avatars.com/api/?name=${user.hoTen}&background=random`}
                            alt={user.hoTen}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-bold text-[#111318] dark:text-white">
                            {user.hoTen || "Chưa đặt tên"}
                          </p>
                          <p className="text-xs text-gray-500">
                            @{user.tenDangNhap || "user"}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Cột Liên hệ */}
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-gray-700 dark:text-gray-300">
                          {user.email}
                        </span>
                        <span className="text-xs text-gray-500">
                          {user.sdt}
                        </span>
                      </div>
                    </td>

                    {/* Cột Vai trò (Role) */}
                    <td className="px-6 py-4">
                      {user.role === "admin" ? (
                        <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold border border-purple-200">
                          Quản trị viên
                        </span>
                      ) : (
                        <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-medium border border-blue-100">
                          Khách hàng
                        </span>
                      )}
                    </td>

                    {/* Cột Ngày tham gia */}
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                      {formatDate(user.createdAt)}
                    </td>

                    {/* Cột Hành động */}
                    <td className="px-6 py-4 text-right">
                      {user.role !== "admin" && (
                        <button
                          onClick={() => handleDelete(user._id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          title="Xóa tài khoản"
                        >
                          <span className="material-symbols-outlined">
                            delete
                          </span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {users.length === 0 && (
              <div className="p-12 text-center text-gray-500">
                <span className="material-symbols-outlined text-4xl mb-2 block">
                  group_off
                </span>
                Chưa có khách hàng nào.
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
