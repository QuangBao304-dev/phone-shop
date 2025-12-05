import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // State cho Modal
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [currentId, setCurrentId] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Form Data
  const [formData, setFormData] = useState({
    name: "",
    rawPrice: "",
    image: "",
    brand: "",
    category: "Phone",
    description: "",
    specs: "",
    colors: "",
    storage: "",
  });

  // 1. Fetch Data
  const fetchProducts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/products");
      setProducts(res.data);
      setLoading(false);
    } catch (error) {
      console.error("Lỗi tải sản phẩm:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // 2. Xử lý Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 3. Xử lý Upload Ảnh
  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formDataUpload = new FormData();
    formDataUpload.append("image", file);
    setUploading(true);

    try {
      const config = {
        headers: { "Content-Type": "multipart/form-data" },
      };
      const { data } = await axios.post(
        "http://localhost:5000/api/products/upload",
        formDataUpload,
        config
      );
      setFormData((prev) => ({
        ...prev,
        image: `http://localhost:5000${data}`,
      }));
      setUploading(false);
    } catch (error) {
      console.error(error);
      setUploading(false);
      alert("Lỗi upload ảnh!");
    }
  };

  // --- HÀM MỚI: XÓA ẢNH ĐANG CHỌN ---
  const handleRemoveImage = () => {
    setFormData((prev) => ({ ...prev, image: "" }));
    // Reset luôn cả input file nếu có (để chọn lại cùng 1 file nếu muốn)
    const fileInput = document.getElementById("image-file");
    if (fileInput) fileInput.value = "";
  };

  // 4. Mở Modal
  const handleOpenModal = (product = null) => {
    if (product) {
      setIsEdit(true);
      setCurrentId(product._id);

      const displayImage =
        product.image || (product.images && product.images[0]) || "";

      setFormData({
        name: product.name,
        rawPrice: product.rawPrice,
        image: displayImage,
        brand: product.brand || "",
        category: product.category || "Phone",
        description: product.description || "",
        specs: product.specs || "",
        colors: product.colors ? product.colors.join(", ") : "",
        storage: product.storage ? product.storage.join(", ") : "",
      });
    } else {
      setIsEdit(false);
      setCurrentId(null);
      setFormData({
        name: "",
        rawPrice: "",
        image: "",
        brand: "",
        category: "Phone",
        description: "",
        specs: "",
        colors: "",
        storage: "",
      });
    }
    setShowModal(true);
  };

  // 5. Submit Form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isEdit) {
        await axios.put(
          `http://localhost:5000/api/products/${currentId}`,
          formData
        );
        alert("Cập nhật thành công!");
      } else {
        await axios.post("http://localhost:5000/api/products", formData);
        alert("Thêm sản phẩm thành công!");
      }
      setShowModal(false);
      fetchProducts();
    } catch (error) {
      alert("Có lỗi xảy ra!");
    }
  };

  // 6. Delete Product
  const handleDelete = async (id) => {
    if (window.confirm("Xóa sản phẩm này?")) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        alert("Đã xóa!");
        fetchProducts();
      } catch (error) {
        alert("Lỗi xóa");
      }
    }
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency: "VND",
    }).format(price);

  return (
    <div className="p-6 bg-[#f5f6f8] dark:bg-[#101622] min-h-screen font-display">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black text-[#111318] dark:text-white">
          Quản lý Sản phẩm
        </h1>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 px-4 py-2 bg-[#256af4] text-white rounded-lg font-bold shadow-lg hover:bg-blue-600 transition-all"
        >
          <span className="material-symbols-outlined">add</span> Thêm mới
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white dark:bg-[#182234] rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">Đang tải...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 dark:bg-white/5 text-gray-500 border-b border-gray-200 dark:border-gray-800">
                <tr>
                  <th className="px-6 py-4">Hình ảnh</th>
                  <th className="px-6 py-4">Tên sản phẩm</th>
                  <th className="px-6 py-4">Giá</th>
                  <th className="px-6 py-4">Danh mục</th>
                  <th className="px-6 py-4">Thương hiệu</th>
                  <th className="px-6 py-4 text-right">Hành động</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
                {products.map((product) => (
                  <tr
                    key={product._id}
                    className="hover:bg-gray-50 dark:hover:bg-white/5"
                  >
                    <td className="px-6 py-4">
                      <div className="h-12 w-12 rounded bg-white border p-1 overflow-hidden">
                        <img
                          src={
                            product.image ||
                            (product.images && product.images[0]) ||
                            "https://placehold.co/50?text=No+Img"
                          }
                          alt=""
                          className="h-full w-full object-contain"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://placehold.co/50?text=Error";
                          }}
                        />
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-[#111318] dark:text-white max-w-xs truncate">
                      {product.name}
                    </td>
                    <td className="px-6 py-4 text-[#256af4] font-bold">
                      {formatPrice(product.rawPrice)}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {product.category}
                    </td>
                    <td className="px-6 py-4 text-gray-500">{product.brand}</td>
                    <td className="px-6 py-4 text-right flex justify-end gap-2">
                      <button
                        onClick={() => handleOpenModal(product)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                      >
                        <span className="material-symbols-outlined">edit</span>
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <span className="material-symbols-outlined">
                          delete
                        </span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-[#182234] rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center">
              <h2 className="text-xl font-bold text-[#111318] dark:text-white">
                {isEdit ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}
              </h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-red-500"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Tên sản phẩm
                  </label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    type="text"
                    className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Giá (VNĐ)
                  </label>
                  <input
                    name="rawPrice"
                    value={formData.rawPrice}
                    onChange={handleChange}
                    type="number"
                    className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                    required
                  />
                </div>

                {/* --- PHẦN QUAN TRỌNG ĐÃ SỬA: ẢNH --- */}
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">
                    Hình ảnh sản phẩm
                  </label>

                  {formData.image ? (
                    // TRƯỜNG HỢP 1: ĐÃ CÓ ẢNH -> HIỆN ẢNH + NÚT XÓA
                    <div className="relative w-32 h-32 border rounded-lg overflow-hidden group">
                      <img
                        src={formData.image}
                        alt="Preview"
                        className="w-full h-full object-contain bg-gray-50"
                        onError={(e) => {
                          e.target.src = "https://placehold.co/100?text=Error";
                        }}
                      />
                      {/* Nút Xóa ảnh */}
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
                        title="Xóa ảnh này để chọn ảnh mới"
                      >
                        <span className="material-symbols-outlined text-sm">
                          close
                        </span>
                      </button>
                    </div>
                  ) : (
                    // TRƯỜNG HỢP 2: CHƯA CÓ ẢNH -> HIỆN INPUT FILE
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-4">
                        <input
                          type="file"
                          id="image-file"
                          onChange={uploadFileHandler}
                          className="block w-full text-sm text-gray-500
                                file:mr-4 file:py-2 file:px-4
                                file:rounded-full file:border-0
                                file:text-sm file:font-semibold
                                file:bg-blue-50 file:text-blue-700
                                hover:file:bg-blue-100 cursor-pointer"
                        />
                        {uploading && (
                          <span className="text-sm text-blue-500 animate-pulse">
                            Đang tải lên...
                          </span>
                        )}
                      </div>
                      {/* Input nhập link thủ công nếu muốn */}
                      <input
                        type="text"
                        name="image"
                        value={formData.image}
                        onChange={handleChange}
                        placeholder="Hoặc nhập link ảnh trực tiếp..."
                        className="w-full p-2 border rounded text-xs text-gray-500"
                      />
                    </div>
                  )}
                </div>
                {/* ----------------------------------- */}

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Thương hiệu
                  </label>
                  <input
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    type="text"
                    className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Danh mục
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                  >
                    <option value="Phone">Điện thoại</option>
                    <option value="Accessory">Phụ kiện</option>
                    <option value="Tablet">Tablet</option>
                    <option value="Laptop">Laptop</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">
                    Thông số
                  </label>
                  <input
                    name="specs"
                    value={formData.specs}
                    onChange={handleChange}
                    type="text"
                    className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">
                    Mô tả
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700 h-20"
                  ></textarea>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Màu sắc
                  </label>
                  <input
                    name="colors"
                    value={formData.colors}
                    onChange={handleChange}
                    className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Dung lượng
                  </label>
                  <input
                    name="storage"
                    value={formData.storage}
                    onChange={handleChange}
                    className="w-full p-2 border rounded dark:bg-gray-800 dark:border-gray-700"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded text-gray-600 hover:bg-gray-100"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-[#256af4] text-white rounded font-bold hover:bg-blue-600"
                >
                  Lưu sản phẩm
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
