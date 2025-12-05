import React from "react";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-[#182234] mt-16 border-t border-gray-200 dark:border-gray-800 pt-12 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 text-[#256af4] mb-4">
              <span className="material-symbols-outlined text-3xl">
                smartphone
              </span>
              <h3 className="text-xl font-bold text-[#111318] dark:text-[#f0f1f5]">
                TechPhone
              </h3>
            </div>
            <p className="text-gray-500">
              Nơi mua sắm điện thoại uy tín, chất lượng với giá tốt nhất.
            </p>
          </div>

          {/* Cột thông tin */}
          {[
            {
              title: "Sản phẩm",
              links: ["Điện thoại", "Phụ kiện", "Khuyến mãi"],
            },
            {
              title: "Hỗ trợ",
              links: ["Hướng dẫn mua hàng", "Chính sách bảo hành", "Đổi trả"],
            },
            {
              title: "Liên hệ",
              links: ["Email: support@techphone.vn", "Hotline: 1900 1234"],
            },
          ].map((col, idx) => (
            <div key={idx}>
              <h4 className="font-semibold text-[#111318] dark:text-[#f0f1f5] mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2 text-gray-500">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-[#256af4]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="text-center text-gray-500 pt-8 border-t border-gray-200 dark:border-gray-800">
          © 2024 TechPhone. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
