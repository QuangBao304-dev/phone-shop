import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);

  // Form Data
  const [formData, setFormData] = useState({
    name: "",
    parent: "",
    description: "",
  });

  // 1. Fetch Data
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");
      setCategories(res.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 2. Open Modal
  const handleOpenModal = (cat = null) => {
    if (cat) {
      setIsEdit(true);
      setCurrentId(cat._id);
      setFormData({
        name: cat.name,
        parent: cat.parent?._id || "", // Lấy ID cha nếu có
        description: cat.description || "",
      });
    } else {
      setIsEdit(false);
      setCurrentId(null);
      setFormData({ name: "", parent: "", description: "" });
    }
    setShowModal(true);
  };

  // 3. Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate cơ bản (Ví dụ: Kiểm tra tên danh mục)
    if (!formData.name.trim()) {
      alert("Tên danh mục không được để trống!");
      return;
    }

    try {
      if (isEdit) {
        if (!currentId) throw new Error("ID danh mục bị thiếu!");

        await axios.put(
          `http://localhost:5000/api/categories/${currentId}`,
          formData
        );
        alert("Cập nhật thành công!");
      } else {
        await axios.post("http://localhost:5000/api/categories", formData);
        alert("Thêm mới thành công!");
      }
      setShowModal(false);
      fetchCategories();
    } catch (error) {
      console.error("Lỗi submit:", error);
      const msg =
        error.response?.data?.message || error.message || "Lỗi xử lý!";
      alert(msg);
    }
  };

  // 4. Delete
  const handleDelete = async (id) => {
    if (window.confirm("Bạn chắc chắn muốn xóa?")) {
      try {
        await axios.delete(`http://localhost:5000/api/categories/${id}`);
        fetchCategories();
      } catch (err) {
        alert("Lỗi xóa!");
      }
    }
  };

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("vi-VN");

  // Lọc ra danh mục cha để hiển thị trong select box (tránh chọn chính nó làm cha)
  const parentOptions = categories.filter(
    (c) => !c.parent && c._id !== currentId
  );

  // Sắp xếp hiển thị: Cha trước -> Con sau
  const sortedCategories = [];
  const roots = categories.filter((c) => !c.parent);
  roots.forEach((root) => {
    sortedCategories.push(root);
    const children = categories.filter((c) => c.parent?._id === root._id);
    children.forEach((child) => sortedCategories.push(child));
  });

  return (
    <div className="p-6 bg-[#f5f6f8] dark:bg-[#101622] min-h-screen font-display">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold text-[#111318] dark:text-white">
          Danh sách Danh mục
        </h3>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 h-10 px-4 text-sm font-bold text-white bg-primary rounded-lg hover:bg-blue-600 transition-colors"
        >
          <span className="material-symbols-outlined">add</span>
          <span>Thêm Danh mục</span>
        </button>
      </div>

      <div className="bg-white dark:bg-[#182234] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">Đang tải...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-gray-50 dark:bg-white/5 border-b border-gray-200 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-4 font-bold text-[#111318] dark:text-white">
                    Tên Danh mục
                  </th>
                  <th className="px-6 py-4 font-bold text-[#111318] dark:text-white">
                    Số lượng sản phẩm
                  </th>
                  <th className="px-6 py-4 font-bold text-[#111318] dark:text-white">
                    Ngày tạo
                  </th>
                  <th className="px-6 py-4 font-bold text-[#111318] dark:text-white text-right">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {sortedCategories.map((cat) => (
                  <tr
                    key={cat._id}
                    className="hover:bg-gray-50 dark:hover:bg-white/5"
                  >
                    <td className="px-6 py-4 font-medium text-[#111318] dark:text-white">
                      <div
                        className={`flex items-center gap-3 ${
                          cat.parent ? "ml-8" : ""
                        }`}
                      >
                        <span
                          className={`material-symbols-outlined text-gray-400 ${
                            cat.parent ? "text-sm" : ""
                          }`}
                        >
                          {cat.parent
                            ? "subdirectory_arrow_right"
                            : "drag_handle"}
                        </span>
                        <span>{cat.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                      {cat.productCount}
                    </td>
                    <td className="px-6 py-4 text-gray-600 dark:text-gray-300">
                      {formatDate(cat.createdAt)}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <button
                          onClick={() => handleOpenModal(cat)}
                          className="flex items-center justify-center rounded-lg size-9 hover:bg-gray-100 dark:hover:bg-white/10 text-blue-600"
                        >
                          <span className="material-symbols-outlined !text-xl">
                            edit
                          </span>
                        </button>
                        <button
                          onClick={() => handleDelete(cat._id)}
                          className="flex items-center justify-center rounded-lg size-9 hover:bg-gray-100 dark:hover:bg-white/10 text-red-600"
                        >
                          <span className="material-symbols-outlined !text-xl">
                            delete
                          </span>
                        </button>
                      </div>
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
          <div className="bg-white dark:bg-[#182234] rounded-2xl w-full max-w-lg p-6 shadow-2xl">
            <h2 className="text-xl font-bold mb-4 dark:text-white">
              {isEdit ? "Cập nhật danh mục" : "Thêm danh mục mới"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-1 block text-gray-700 dark:text-gray-300">
                  Tên danh mục
                </label>
                <input
                  type="text"
                  className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block text-gray-700 dark:text-gray-300">
                  Danh mục cha (Tùy chọn)
                </label>
                <select
                  className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white"
                  value={formData.parent}
                  onChange={(e) =>
                    setFormData({ ...formData, parent: e.target.value })
                  }
                >
                  <option value="">-- Không có (Danh mục gốc) --</option>
                  {parentOptions.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium mb-1 block text-gray-700 dark:text-gray-300">
                  Mô tả
                </label>
                <textarea
                  className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 dark:text-white h-20"
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                ></textarea>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-primary text-white rounded font-bold hover:bg-blue-600"
                >
                  Lưu lại
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
