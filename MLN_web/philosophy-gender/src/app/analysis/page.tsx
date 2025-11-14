"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function AnalysisPage() {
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
              Phân Tích "Giá Trị Ảo"
            </h1>
            <p
              className="text-xl"
              style={{ color: "#b0b0b0" }}
            >
              Trong Nền Kinh Tế Số
            </p>
          </motion.div>
        </section>

        {/* Content */}
        <section className="max-w-6xl mx-auto px-6 space-y-12">
          {/* No Labor Digital Assets */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">💻</span>
              <h2
                className="text-3xl font-bold"
                style={{ color: "#F7931E" }}
              >
                Tài Sản Số Không Gắn Lao Động
              </h2>
            </div>
            <div
              className="space-y-6 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  🖼️ NFT - "Tệp Ảnh Vô Giá Trị"
                </h3>
                <div className="pl-4 border-l-2" style={{ borderColor: "#F7931E" }}>
                  <p>
                    <strong>Ví Dụ:</strong> Bored Ape NFT bán giá 100.000 USD. 
                    Nhưng tệp ảnh được vẽ trong vài giờ, lao động tối thiểu.
                  </p>
                  <p className="mt-2">
                    <strong>Phân Tích Marx:</strong> Giá 100.000 USD ≠ Giá trị lao động (vài giờ). 
                    Đó là <strong style={{ color: "#F7931E" }}>đầu cơ thôi</strong>.
                  </p>
                </div>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  🪙 Meme Coin - "Lao Động Không"
                </h3>
                <div className="pl-4 border-l-2" style={{ borderColor: "#F7931E" }}>
                  <p>
                    <strong>Ví Dụ:</strong> Dogecoin, Shiba Inu được tạo bằng code đơn giản, 
                    nhưng giá tăng hàng tỷ vì "meme". Không sản xuất gì, không lao động thực.
                  </p>
                  <p className="mt-2">
                    <strong>Phân Tích Marx:</strong> Giá trị lao động = 0, nhưng giá cao vô lý. 
                    Đó là <strong style={{ color: "#F7931E" }}>ảo giác giá trị hoàn toàn</strong>.
                  </p>
                </div>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  💎 Crypto - "Vô Giá Trị Sử Dụng"
                </h3>
                <div className="pl-4 border-l-2" style={{ borderColor: "#F7931E" }}>
                  <p>
                    Bitcoin là chữ số, không gắn với hàng hóa vật chất thực. 
                    Lao động behind Bitcoin (mining) không đúng tỷ lệ với giá.
                  </p>
                  <p className="mt-2">
                    <strong>Phân Tích Marx:</strong> Lao động mining hàng năm không thể giải thích 
                    giá Bitcoin đạt hàng nghìn tỷ USD. <strong style={{ color: "#F7931E" }}>Giá ≠ Giá trị</strong>.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bubble of Trust */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">🫧</span>
              <h2
                className="text-3xl font-bold"
                style={{ color: "#F7931E" }}
              >
                Bong Bóng Niềm Tin
              </h2>
            </div>
            <div
              className="space-y-6 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <p>
                Giá tăng không vì <strong style={{ color: "#F7931E" }}>lao động</strong>, 
                mà vì <strong style={{ color: "#F7931E" }}>kỳ vọng</strong>.
              </p>
              <div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "#F7931E" }}
                >
                  Các Yếu Tố Tạo Bong Bóng
                </h3>
                <div className="space-y-3">
                  <div className="flex gap-4">
                    <span style={{ color: "#F7931E" }}>1.</span>
                    <div>
                      <p style={{ color: "#F7931E" }}>
                        <strong>Tâm Lý FOMO (Fear of Missing Out)</strong>
                      </p>
                      <p>Mọi người mua vì sợ lỡ cơ hội, không vì giá trị thật.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span style={{ color: "#F7931E" }}>2.</span>
                    <div>
                      <p style={{ color: "#F7931E" }}>
                        <strong>Truyền Thông & Hype</strong>
                      </p>
                      <p>Báo chí quảng cáo "cơ hội triệu phú", khiến người dân ùa vào mua.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <span style={{ color: "#F7931E" }}>3.</span>
                    <div>
                      <p style={{ color: "#F7931E" }}>
                        <strong>Nhóm Pump & Dump</strong>
                      </p>
                      <p>Những người nước trong hợp tác để đẩy giá lên, 
                        rồi bán tháo lấy lợi nhuận khổng lồ.</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-900 p-4 rounded">
                <p style={{ color: "#F7931E" }}>
                  <strong>Kết Quả:</strong> Giá tăng cao vô tích sự, rồi bột nát khi bong bóng vỡ.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Technology Creates Illusion */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">🔮</span>
              <h2
                className="text-3xl font-bold"
                style={{ color: "#F7931E" }}
              >
                Công Nghệ Tạo Ảo Giác Giá Trị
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
                  🔗 Blockchain
                </h3>
                <p>
                  Blockchain làm cho NFT và crypto trông "có giá trị" vì chúng "hiếm" 
                  (không thể copy). Nhưng<strong style={{ color: "#F7931E" }}> "hiếm" ≠ "có giá trị"</strong>.
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "#F7931E" }}
                >
                  🪙 Tokenization
                </h3>
                <p>
                  Chia nhỏ tài sản thành token "trông chuyên nghiệp" hơn, 
                  nhưng bản chất vẫn là <strong style={{ color: "#F7931E" }}>giá trị ảo</strong>.
                </p>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ color: "#F7931E" }}
                >
                  🤖 AI Hype
                </h3>
                <p>
                  Công ty nhắc từ "AI" là giá vồn tăng. Nhưng AI dùng để làm gì? 
                  Tạo ra giá trị gì? Rõ ràng không.
                </p>
              </div>
              <div className="bg-gray-900 p-4 rounded">
                <p style={{ color: "#F7931E" }}>
                  <strong>Tóm Tắt:</strong> Công nghệ là "mặt nạ" của ảo giác giá trị. 
                  Nó làm cho giá trị ảo trông thực hơn.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Real Cases */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-10 shadow-sm"
            style={{ backgroundColor: "#2a2a4e", border: "1px solid #F7931E" }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-5xl">📊</span>
              <h2
                className="text-3xl font-bold"
                style={{ color: "#F7931E" }}
              >
                Trường Hợp Thực Tế
              </h2>
            </div>
            <div
              className="space-y-6 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  📈 Bitcoin All-Time High (ATH)
                </h3>
                <div className="pl-4 border-l-2" style={{ borderColor: "#F7931E" }}>
                  <p>
                    <strong>2017-2018:</strong> Bitcoin tăng từ $5k lên $19k rồi sụp về $3k.
                  </p>
                  <p>
                    <strong>2021:</strong> Lên $69k rồi lại sụp.
                  </p>
                  <p>
                    <strong>Điều gì thay đổi?</strong> Không phải công nghệ, 
                    không phải lao động sản xuất. Chỉ có <strong style={{ color: "#F7931E" }}>tâm lý thị trường</strong>.
                  </p>
                </div>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  🎨 Bored Ape NFT Sụp
                </h3>
                <div className="pl-4 border-l-2" style={{ borderColor: "#F7931E" }}>
                  <p>
                    <strong>2021-2022:</strong> NFT bán giá hàng triệu, toàn bộ không.
                  </p>
                  <p>
                    <strong>2023:</strong> Bored Ape từng 100k USD xuống còn vài USD.
                  </p>
                  <p>
                    <strong>Câu Hỏi Marx:</strong> Giá trị thực là bao nhiêu? 
                    0 USD. Tất cả chỉ là <strong style={{ color: "#F7931E" }}>ảo giác</strong>.
                  </p>
                </div>
              </div>
              <div>
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  🗑️ Shitcoin
                </h3>
                <div className="pl-4 border-l-2" style={{ borderColor: "#F7931E" }}>
                  <p>
                    Hàng ngàn altcoin được tạo từ code sao chép (zero lao động), 
                    bán giá cao rồi tắt hệ thống mất hút (exit scam).
                  </p>
                  <p>
                    <strong>Điều Này Chứng Minh:</strong> Khi không có <strong style={{ color: "#F7931E" }}>lao động thực</strong> {" "}
                    đằng sau, giá cả là <strong style={{ color: "#F7931E" }}>ảo giác</strong> 100%.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Summary */}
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
              🎯 Kết Luận
            </h2>
            <div
              className="space-y-4 text-lg leading-relaxed"
              style={{ color: "#b0b0b0" }}
            >
              <p>
                <span style={{ color: "#F7931E" }}>Ảo Giác Giá Trị</span> xảy ra khi:
              </p>
              <div className="space-y-2 pl-4">
                <p>✗ Lao động thực = 0 hoặc rất ít</p>
                <p>✗ Nhưng giá cả tăng vô lý</p>
                <p>✗ Vì đầu cơ, tin tức, niềm tin, không lý do kinh tế thật</p>
              </div>
              <p>
                <strong style={{ color: "#F7931E" }}>Học thuyết Marx vẫn đúng:</strong> {" "}
                Lao động là nguồn gốc của giá trị. Khi lao động không có, 
                giá cả cao cũng chỉ là <strong style={{ color: "#F7931E" }}>ảo giác</strong>.
              </p>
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
                Kiểm Chứng Kiến Thức Của Bạn
              </h3>
            </div>
            <Link href="/game">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="font-semibold py-4 px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500 inline-block"
                style={{
                  backgroundColor: "#F7931E",
                  color: "#1a1a2e",
                  border: "1px solid #F7931E",
                }}
              >
                Chơi Game "Marx vs. Bitcoin" Ngay
              </motion.button>
            </Link>
          </motion.div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
