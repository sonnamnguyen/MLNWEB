"use client";

import { motion } from "framer-motion";
import { ArrowLeft, BookOpen } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ProjectIntroPage() {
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
              Giới Thiệu Dự Án
            </h1>
            <p
              className="text-xl"
              style={{ color: "#b0b0b0" }}
            >
              "Thị trường ảo – Tiền thật: Ảo giác giá trị trong nền kinh tế số"
            </p>
          </motion.div>
        </section>

        {/* Content */}
        <section className="max-w-6xl mx-auto px-6 space-y-12">
          {/* Background */}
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
              🌍 Bối Cảnh
            </h2>
            <div
              className="space-y-4 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <p>
                Tài sản số (crypto, NFT) tăng giá vô lý. Bitcoin từng vô giá trị 
                bây giờ giá hàng chục nghìn USD. NFT bán giá hàng triệu dù chỉ là tệp ảnh.
              </p>
              <p>
                Nhưng đâu là <strong style={{ color: "#F7931E" }}>giá trị thực</strong>? 
                {" "}Lao động nào đã được tiêu tốn? Sản phẩm gì được tạo ra?
              </p>
              <p>
                Khi "giá trị" không còn gắn liền với <strong style={{ color: "#F7931E" }}>lao động</strong>, 
                học thuyết giá trị của Marx bị thách thức. Đó là nơi dự án này bắt đầu.
              </p>
            </div>
          </motion.div>

          {/* Why This Topic */}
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
              ❓ Tại Sao Chọn Đề Tài Này?
            </h2>
            <ul
              className="space-y-4 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>→</span>
                <span>
                  Giá trị lao động Mác - Lênin bị thách thức bởi tài sản không gắn lao động.
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>→</span>
                <span>
                  Người trẻ tham gia thị trường tiền ảo nhưng hiểu sai bản chất giá trị.
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>→</span>
                <span>
                  Giáo dục kinh tế chính trị cần phải "sống động" hơn, gần gũi với cuộc sống.
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Goals */}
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
              🎯 Mục Tiêu Dự Án
            </h2>
            <ul
              className="space-y-4 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>✓</span>
                <span>
                  Phân tích mâu thuẫn giữa <strong style={{ color: "#F7931E" }}>giá trị thực</strong> 
                  {" "}và <strong style={{ color: "#F7931E" }}>giá trị ảo</strong> trong nền kinh tế số.
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>✓</span>
                <span>
                  Ứng dụng <strong style={{ color: "#F7931E" }}>học thuyết giá trị thặng dư</strong> 
                  {" "}vào bối cảnh nền kinh tế mới.
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>✓</span>
                <span>
                  Giúp sinh viên hiểu rõ <strong style={{ color: "#F7931E" }}>bản chất kinh tế</strong> 
                  {" "}của nền kinh tế số qua hình thức tương tác và trò chơi.
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>✓</span>
                <span>
                  Minh họa rằng <strong style={{ color: "#F7931E" }}>lao động vẫn là cốt lõi</strong> 
                  {" "}tạo ra giá trị, ngay cả trong thời đại crypto.
                </span>
              </li>
            </ul>
          </motion.div>

          {/* Project Structure */}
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
              🏗️ Cấu Trúc Dự Án
            </h2>
            <div
              className="space-y-6 text-lg"
              style={{ color: "#b0b0b0" }}
            >
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  1. Website Trang Chủ (Landing Page)
                </h3>
                <p>Giới thiệu sơ bộ, các nút chính để khám phá.</p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  2. Trang Giới Thiệu Dự Án
                </h3>
                <p>Bối cảnh, lý do, mục tiêu, cấu trúc dự án (bạn đang ở đây).</p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  3. Cơ Sở Lý Luận (Mác - Lênin)
                </h3>
                <p>
                  Giá trị lao động, giá trị thặng dư, mối quan hệ giữa 
                  giá trị - giá cả - đầu cơ.
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  4. Phân Tích "Giá Trị Ảo" Trong Nền Kinh Tế Số
                </h3>
                <p>
                  Tài sản số không gắn lao động, bong bóng niềm tin, 
                  công nghệ tạo ảo giác, các trường hợp thực tế.
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  5. Giới Thiệu Game "Marx vs. Bitcoin"
                </h3>
                <p>
                  Gameplay, cách chơi, các nhân vật (Marx, Lenin, Adam Smith, Satoshi), 
                  hệ thống tin tức, quizz.
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  6. Game Tương Tác
                </h3>
                <p>
                  Người chơi nhập vai các nhân vật kinh tế học, 
                  phân tích thị trường, "phá bong bóng ảo".
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  7. Kết Luận & Ý Nghĩa Học Thuật
                </h3>
                <p>
                  Tóm tắt tầm quan trọng của học thuyết giá trị trong 
                  giáo dục kinh tế chính trị hiện đại.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Key Features */}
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
              ⭐ Điểm Nhấn Dự Án
            </h2>
            <ul
              className="space-y-4 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>★</span>
                <span>
                  <strong>Game AI tương tác:</strong> Nhập vai Karl Marx, Lenin, Adam Smith...
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>★</span>
                <span>
                  <strong>Lý thuyết + Thực tiễn:</strong> Kết hợp cơ sở lý luận với 
                  các trường hợp thực tế (Bitcoin, NFT, Meme coin).
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>★</span>
                <span>
                  <strong>Giáo dục hấp dẫn:</strong> Dạy kinh tế chính trị 
                  thông qua trò chơi, không khô cứng.
                </span>
              </li>
              <li className="flex gap-4">
                <span style={{ color: "#F7931E" }}>★</span>
                <span>
                  <strong>Liên kết hiện đại:</strong> Giúp sinh viên hiểu bản chất 
                  của nền kinh tế số qua góc nhìn Mác - Lênin.
                </span>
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
                Bắt Đầu Khám Phá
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
                  <span>Cơ Sở Lý Luận</span>
                </motion.button>
              </Link>
              <Link href="/analysis">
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
                  <span>Phân Tích Giá Trị Ảo</span>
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
                  <span>Chơi Game</span>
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
