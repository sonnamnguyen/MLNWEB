"use client";

import { motion } from "framer-motion";
import { ArrowLeft, BookOpen } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ConclusionPage() {
  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{
        backgroundColor: "#1a1a2e",
        fontFamily:
          "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
      }}
    >
      <Navigation />

      <div className="relative z-10 pt-20 pb-16">
        {/* Back Button */}
        <div className="max-w-6xl mx-auto px-6 mb-8">
          <Link href="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 text-orange-400 hover:text-orange-300 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Quay lại</span>
            </motion.button>
          </Link>
        </div>

        {/* Header */}
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1
              className="text-5xl md:text-6xl font-bold mb-6"
              style={{ color: "#ffffff" }}
            >
              Kết Luận & Ý Nghĩa Học Thuật
            </h1>
            <p
              className="text-xl"
              style={{ color: "#b0b0b0" }}
            >
              Tóm tắt và ứng dụng của dự án
            </p>
          </motion.div>
        </section>

        {/* Content */}
        <section className="max-w-6xl mx-auto px-6 space-y-12">
          {/* Main Findings */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <h2
              className="text-3xl font-bold mb-6"
              style={{ color: "#F7931E" }}
            >
              📌 Những Phát Hiện Chính
            </h2>
            <ul
              className="space-y-4 text-lg"
              style={{ color: "#b0b0b0" }}
            >
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>1.</span>
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>Giá Trị Ảo Thách Thức Học Thuyết Giá Trị Lao Động</strong>
                  </p>
                  <p>
                    NFT, Meme coin, Crypto tăng giá vô lý mà không gắn lao động. 
                    Điều này dường như phủ nhận học thuyết Marx.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>2.</span>
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>Nhưng Lao Động Vẫn Là Cốt Lõi</strong>
                  </p>
                  <p>
                    Những người viết code, thiết kế NFT, quản lý nền tảng crypto vẫn đóng góp lao động. 
                    Nhưng giá trị của họ bị chiết xuất bởi chủ sở hữu/nhà đầu tư.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>3.</span>
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>Giá Cả ≠ Giá Trị</strong>
                  </p>
                  <p>
                    Phân biệt rõ ràng: Giá cả cao không có nghĩa là giá trị thực cao. 
                    Giá cả do đầu cơ, tin tức, niềm tin; giá trị do lao động.
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>4.</span>
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>Tư Bản Ảo - Giai Đoạn Mới</strong>
                  </p>
                  <p>
                    Crypto là bước nhảy xa của chủ nghĩa tư bản: từ tư bản công nghiệp 
                    → tư bản tài chính → tư bản ảo (không sản xuất hàng hóa, chỉ chiết xuất từ niềm tin).
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>

          {/* Academic Significance */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <h2
              className="text-3xl font-bold mb-6"
              style={{ color: "#F7931E" }}
            >
              🎓 Ý Nghĩa Học Thuật
            </h2>
            <div
              className="space-y-6 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Trong Giáo Dục Kinh Tế Chính Trị
                </h3>
                <p>
                  Dự án này giúp sinh viên hiểu rõ <strong style={{ color: "#F7931E" }}>học thuyết Mác - Lênin</strong> {" "}
                  không phải lý thuyết trừu tượng, mà là công cụ để <strong style={{ color: "#F7931E" }}>phân tích thực tiễn</strong>.
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Trong Phân Tích Nền Kinh Tế Số
                </h3>
                <p>
                  Cung cấp <strong style={{ color: "#F7931E" }}>góc nhìn lý luận</strong> {" "}
                  để phân tích hiện tượng "giá trị ảo" trong crypto, NFT. 
                  Giúp người trẻ <strong style={{ color: "#F7931E" }}>có cái nhìn biết</strong> {" "}
                  thay vì chỉ "theo đám đông".
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Trong Phê Bình Tư Bản Chủ Nghĩa
                </h3>
                <p>
                  Chứng minh rằng <strong style={{ color: "#F7931E" }}>tư bản ảo</strong> {" "}
                  là hình thức <strong style={{ color: "#F7931E" }}>chiết xuất giá trị thặng dư</strong> {" "}
                  mới nhất. Nó không tạo ra giá trị thật, chỉ chuyển giao giá trị từ người chơi 
                  thành công thất bại sang chủ sở hữu nền tảng.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Educational Method */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <h2
              className="text-3xl font-bold mb-6"
              style={{ color: "#F7931E" }}
            >
              🎮 Phương Pháp Giáo Dục Mới
            </h2>
            <div
              className="space-y-6 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <p>
                Thay vì chỉ <strong style={{ color: "#F7931E" }}>đọc lý thuyết</strong>, 
                dự án này kết hợp:
              </p>
              <div className="space-y-3 pl-4">
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>🎭 Gamification:</strong> Nhập vai các nhân vật kinh tế học
                  </p>
                </div>
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>📊 Dữ Liệu Thực:</strong> Sử dụng biểu đồ giá thực tế
                  </p>
                </div>
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>❓ Kiểm Chứng:</strong> Câu hỏi trắc nghiệm liên tục ôn tập
                  </p>
                </div>
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>📈 Phân Tích:</strong> Nhật ký giao dịch để tự phân tích
                  </p>
                </div>
              </div>
              <p className="pt-4">
                Cách này <strong style={{ color: "#F7931E" }}>gợi nhớ</strong> {" "}
                lâu hơn, <strong style={{ color: "#F7931E" }}>hiểu sâu hơn</strong> {" "}
                so với chỉ học lý thuyết khô cứng.
              </p>
            </div>
          </motion.div>

          {/* Future Applications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <h2
              className="text-3xl font-bold mb-6"
              style={{ color: "#F7931E" }}
            >
              🚀 Ứng Dụng Trong Tương Lai
            </h2>
            <ul
              className="space-y-4 text-lg"
              style={{ color: "#b0b0b0" }}
            >
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>→</span>
                <span>
                  Mở rộng để phân tích các hiện tượng kinh tế khác 
                  (bất động sản, chứng khoán, bảo hiểm)
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>→</span>
                <span>
                  Tích hợp AI để game tự tạo tin tức giả mạo ngày càng thực hơn
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>→</span>
                <span>
                  Đa ngôn ngữ, đa nền tảng (mobile, web, VR)
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>→</span>
                <span>
                  Dùng trong giáo dục đại học và phổ thông
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>→</span>
                <span>
                  Kết nối với các tổ chức giáo dục, viện nghiên cứu kinh tế
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Key Takeaway */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-12 shadow-sm text-center"
            style={{
              backgroundColor: "#F7931E",
              color: "#1a1a2e",
            }}
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
            >
              💡 Điểm Chính
            </h2>
            <p
              className="text-xl leading-relaxed"
            >
              "Trong nền kinh tế số, giá trị ảo tăng vô lý, 
              nhưng <strong>lao động vẫn là nền tảng</strong>. 
              Người trẻ cần hiểu rõ: <strong>không phải tất cả giá cao = giá trị thật</strong>. 
              Những giáo viên sử dụng dự án này sẽ giúp sinh viên trở thành nhà phân tích có lý luận, 
              chứ không phải chỉ là <strong>thương nhân bị mù quáng</strong> trên thị trường ảo."
            </p>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <h2
              className="text-3xl font-bold mb-6"
              style={{ color: "#F7931E" }}
            >
              📚 Tài Liệu Tham Khảo
            </h2>
            <div
              className="space-y-4 text-lg"
              style={{ color: "#b0b0b0" }}
            >
              <div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Sách Và Giáo Trình
                </h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Marx, K. (1867). <em>Das Kapital</em> (Tập 1)</li>
                  <li>Lenin, V.I. <em>Những vấn đề cơ bản của chủ nghĩa Mác</em></li>
                  <li>Smith, A. (1776). <em>The Wealth of Nations</em></li>
                </ul>
              </div>
              <div>
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Nghiên Cứu Gần Đây
                </h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Các báo cáo về blockchain, NFT, crypto từ CoinMarketCap, CoinGecko</li>
                  <li>Nghiên cứu về "FOMO" và tâm lý thị trường chứng khoán</li>
                  <li>Báo cáo về nền kinh tế số từ các viện nghiên cứu</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            <div>
              <h3
                className="text-2xl font-bold mb-4"
                style={{ color: "#F7931E" }}
              >
                Quay Lại Khám Phá
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/theory">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="font-semibold py-4 px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500 flex items-center gap-2 mx-auto"
                  style={{
                    backgroundColor: "#F7931E",
                    color: "#1a1a2e",
                    border: "1px solid #F7931E",
                  }}
                >
                  <BookOpen className="w-5 h-5" />
                  <span>Lý Thuyết</span>
                </motion.button>
              </Link>
              <Link href="/game">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="font-semibold py-4 px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500 flex items-center gap-2 mx-auto"
                  style={{
                    backgroundColor: "#2a2a4e",
                    color: "#F7931E",
                    border: "1px solid #F7931E",
                  }}
                >
                  <span>🎮 Chơi Game</span>
                </motion.button>
              </Link>
              <Link href="/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="font-semibold py-4 px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500 flex items-center gap-2 mx-auto"
                  style={{
                    backgroundColor: "#2a2a4e",
                    color: "#F7931E",
                    border: "1px solid #F7931E",
                  }}
                >
                  <span>Trang Chủ</span>
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
