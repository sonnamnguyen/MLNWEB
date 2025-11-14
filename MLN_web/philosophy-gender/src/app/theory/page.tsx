"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function TheoryPage() {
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
              Cơ Sở Lý Luận
            </h1>
            <p
              className="text-xl"
              style={{ color: "#b0b0b0" }}
            >
              Học Thuyết Giá Trị Lao Động & Giá Trị Thặng Dư của Mác - Lênin
            </p>
          </motion.div>
        </section>

        {/* Content */}
        <section className="max-w-6xl mx-auto px-6 space-y-12">
          {/* Labor Value */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">💼</span>
              <h2
                className="text-3xl font-bold"
                style={{ color: "#F7931E" }}
              >
                Giá Trị Lao Động
              </h2>
            </div>
            <div
              className="space-y-4 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Khái Niệm Cơ Bản
                </h3>
                <p>
                  Giá trị của một hàng hóa được xác định bởi <strong style={{ color: "#F7931E" }}>lượng lao động</strong> 
                  {" "}xã hội cần thiết để sản xuất ra nó.
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Lao Động Xã Hội Cần Thiết
                </h3>
                <p>
                  Không phải tất cả lao động có giá trị như nhau. Chỉ <strong style={{ color: "#F7931E" }}>lao động xã hội cần thiết</strong> {" "}
                  (thời gian trung bình để sản xuất một hàng hóa) mới tạo ra giá trị.
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Ví Dụ
                </h3>
                <p>
                  Chiếc áo được công nhân sản xuất trong 2 giờ có giá trị tương ứng 
                  với 2 giờ lao động xã hội cần thiết.
                </p>
              </div>
              <div className="pt-4 pl-4 border-l-2" style={{ borderColor: "#F7931E" }}>
                <p
                  className="italic"
                  style={{ color: "#F7931E" }}
                >
                  "Lao động là nguồn gốc của mọi giá trị" - Karl Marx
                </p>
              </div>
            </div>
          </motion.div>

          {/* Surplus Value */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">📈</span>
              <h2
                className="text-3xl font-bold"
                style={{ color: "#F7931E" }}
              >
                Giá Trị Thặng Dư
              </h2>
            </div>
            <div
              className="space-y-4 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Định Nghĩa
                </h3>
                <p>
                  Giá trị thặng dư là phần giá trị được tạo ra bởi <strong style={{ color: "#F7931E" }}>lao động thặng dư</strong> {" "}
                  của người lao động, nhưng được chủ tư bản chiết xuất.
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Cách Nó Hoạt Động
                </h3>
                <p>
                  Công nhân làm việc 8 giờ, nhưng chỉ nhận tiền công tương ứng 
                  với 4 giờ. 4 giờ còn lại là <strong style={{ color: "#F7931E" }}>lao động thặng dư</strong>, 
                  giá trị được chủ sở hữu chiết xuất.
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  Công Thức
                </h3>
                <p>
                  <span style={{ color: "#F7931E" }}>Giá trị thặng dư = Lao động thặng dư × Giá trị trung bình</span>
                </p>
              </div>
              <div className="bg-gray-900 p-4 rounded">
                <p
                  style={{ color: "#F7931E" }}
                >
                  <strong>Ví Dụ:</strong> Người lao động tạo giá trị 200 USD trong ngày, 
                  nhưng chỉ nhận 100 USD tiền công. 100 USD còn lại là giá trị thặng dư 
                  bị chủ tư bản chiết xuất.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Relationship */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">🔗</span>
              <h2
                className="text-3xl font-bold"
                style={{ color: "#F7931E" }}
              >
                Mối Quan Hệ: Giá Trị - Giá Cả - Đầu Cơ
              </h2>
            </div>
            <div
              className="space-y-6 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "#F7931E" }}
                >
                  Bốn Tầng Lớp Của Giá Trị
                </h3>
                <div className="space-y-3">
                  <div className="flex gap-4">
                    <span style={{ color: "#F7931E" }}>1.</span>
                    <div>
                      <p style={{ color: "#F7931E" }}>
                        <strong>Lao Động (Nền Tảng)</strong>
                      </p>
                      <p>Nỗ lực và thời gian của con người tạo nên giá trị.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span style={{ color: "#F7931E" }}>2.</span>
                    <div>
                      <p style={{ color: "#F7931E" }}>
                        <strong>Giá Trị Thật</strong>
                      </p>
                      <p>Lượng lao động xã hội cần thiết để sản xuất hàng hóa.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span style={{ color: "#F7931E" }}>3.</span>
                    <div>
                      <p style={{ color: "#F7931E" }}>
                        <strong>Giá Cả Thị Trường</strong>
                      </p>
                      <p>Giá cả dao động xung quanh giá trị thực do cung cầu.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span style={{ color: "#F7931E" }}>4.</span>
                    <div>
                      <p style={{ color: "#F7931E" }}>
                        <strong>Đầu Cơ (Bong Bóng)</strong>
                      </p>
                      <p>Giá cả lên xuống điên cuồng, mất liên hệ với giá trị thực.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 p-4 rounded">
                <p
                  style={{ color: "#F7931E" }}
                >
                  <strong>Sơ Đồ:</strong> Lao động → Giá trị → Giá cả → Đầu cơ
                </p>
              </div>
            </div>
          </motion.div>

          {/* Marx to Modern */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">🚀</span>
              <h2
                className="text-3xl font-bold"
                style={{ color: "#F7931E" }}
              >
                Từ Tư Bản Công Nghiệp đến Tư Bản Tài Chính
              </h2>
            </div>
            <div
              className="space-y-4 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <p>
                Marx phân tích <strong style={{ color: "#F7931E" }}>tư bản công nghiệp</strong> {" "}
                (chủ sở hữu nhà máy) chiết xuất giá trị thặng dư từ công nhân.
              </p>
              <p>
                Nhưng hiện đại hơn, <strong style={{ color: "#F7931E" }}>tư bản tài chính</strong> {" "}
                (ngân hàng, quỹ, nhà đầu tư) chiết xuất "giá trị" mà không cần sản xuất hàng hóa thực.
              </p>
              <p>
                Crypto là bước nhảy xa hơn: <strong style={{ color: "#F7931E" }}>tư bản ảo</strong> {" "}
                - giá trị được tạo ra từ niềm tin, kỳ vọng, và đầu cơ thôi.
              </p>
              <div className="bg-gray-900 p-4 rounded space-y-2">
                <p style={{ color: "#F7931E" }}>
                  <strong>Quá Trình Tiến Hóa:</strong>
                </p>
                <p>Tư bản công nghiệp → Tư bản tài chính → Tư bản ảo (Crypto)</p>
              </div>
            </div>
          </motion.div>

          {/* Key Questions */}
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
              ❓ Những Câu Hỏi Mấu Chốt
            </h2>
            <ul
              className="space-y-4 text-lg"
              style={{ color: "#b0b0b0" }}
            >
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>Q1:</span>
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>Làm sao NFT có giá mà không gắn lao động?</strong>
                  </p>
                  <p>Vì <strong style={{ color: "#F7931E" }}>giá ≠ giá trị</strong>. Giá là kết quả đầu cơ, không giá trị thật.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>Q2:</span>
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>Ai chiết xuất giá trị thặng dư trong nền kinh tế số?</strong>
                  </p>
                  <p>Chủ sở hữu nền tảng (Apple, Google), thương nhân crypto, nhà đầu tư.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>Q3:</span>
                <div>
                  <p style={{ color: "#F7931E" }}>
                    <strong>Lao động vẫn quan trọng trong nền kinh tế số không?</strong>
                  </p>
                  <p>
                    <strong style={{ color: "#F7931E" }}>Có.</strong> Những người viết code, 
                    thiết kế đóng góp lao động thật. Nhưng giá trị của họ bị chiết xuất.
                  </p>
                </div>
              </li>
            </ul>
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
                Tìm Hiểu Thêm
              </h3>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link href="/analysis">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="font-semibold py-4 px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500"
                  style={{
                    backgroundColor: "#F7931E",
                    color: "#1a1a2e",
                    border: "1px solid #F7931E",
                  }}
                >
                  Phân Tích Giá Trị Ảo
                </motion.button>
              </Link>
              <Link href="/game">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="font-semibold py-4 px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500"
                  style={{
                    backgroundColor: "#2a2a4e",
                    color: "#F7931E",
                    border: "1px solid #F7931E",
                  }}
                >
                  Chơi Game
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
