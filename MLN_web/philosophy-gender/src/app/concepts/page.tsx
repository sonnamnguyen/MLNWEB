"use client";

import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function ConceptsPage() {
  const comparisons = [
    {
      title: "Giá Trị Thật",
      icon: "⚙️",
      features: [
        "Gắn liền với lao động",
        "Xác định bởi thời gian sản xuất",
        "Ổn định, dự đoán được",
        "Ví dụ: Chiếc áo = 2 giờ lao động",
      ],
      color: "#4CAF50",
    },
    {
      title: "Giá Trị Ảo",
      icon: "👻",
      features: [
        "Không gắn lao động thực",
        "Xác định bởi niềm tin, kỳ vọng",
        "Biến động, không dự đoán",
        "Ví dụ: NFT giá $100k không tốn lao động",
      ],
      color: "#FF6B6B",
    },
  ];

  const caseStudies = [
    {
      title: "Bitcoin ATH (All-Time High)",
      year: "2017-2021",
      value: "$69,000 → $3,000 → $69,000",
      analysis:
        "Giá tăng vì kỳ vọng và FOMO, không phải vì lao động mining tăng.",
      icon: "📈",
    },
    {
      title: "Bored Ape NFT",
      year: "2021-2022",
      value: "$100,000+ → Vài USD",
      analysis:
        "NFT bán giá khủng dù sản xuất chỉ vài giờ. Đó là ảo giác giá trị hoàn toàn.",
      icon: "🎨",
    },
    {
      title: "Dogecoin (Meme Coin)",
      year: "2021",
      value: "$0.0008 → $0.68",
      analysis:
        "Không có giá trị sử dụng, không có lao động. Tăng vì meme và pump/dump.",
      icon: "🐕",
    },
    {
      title: "Shiba Inu",
      year: "2021-2023",
      value: "Peak $0.000088 → $0.000003",
      analysis:
        "Lao động = 0, nhưng giá tăng chóng mặt rồi sụp. Điều này chứng tỏ giá ≠ giá trị.",
      icon: "🐶",
    },
  ];

  const factors = [
    {
      title: "Tâm Lý FOMO",
      desc: "Fear of Missing Out - Mọi người mua vì sợ lỡ cơ hội, không vì giá trị thật.",
      emoji: "😨",
    },
    {
      title: "Truyền Thông & Hype",
      desc: "Báo chí quảng cáo 'cơ hội triệu phú' khiến người dân ùa vào mua.",
      emoji: "📺",
    },
    {
      title: "Pump & Dump",
      desc: "Nhóm nước trong hợp tác đẩy giá lên, rồi bán tháo lấy lợi nhuận khổng lồ.",
      emoji: "📊",
    },
    {
      title: "Công Nghệ & Halo Effect",
      desc: "Blockchain, AI hype làm cho tài sản vô giá trị trông 'có giá trị' hơn.",
      emoji: "🔮",
    },
  ];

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
              Giá Trị Thật vs. Giá Trị Ảo
            </h1>
            <p
              className="text-xl"
              style={{ color: "#b0b0b0" }}
            >
              So sánh chi tiết và case study thực tế
            </p>
          </motion.div>
        </section>

        {/* Comparison Cards */}
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {comparisons.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="rounded-lg p-8 shadow-lg"
                style={{
                  backgroundColor: "#2a2a4e",
                  border: `2px solid ${item.color}`,
                }}
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h2
                  className="text-3xl font-bold mb-6"
                  style={{ color: item.color }}
                >
                  {item.title}
                </h2>
                <ul className="space-y-3">
                  {item.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex gap-3"
                      style={{ color: "#b0b0b0" }}
                    >
                      <span style={{ color: item.color }}>✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Value Creation Illusion */}
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-12 shadow-lg"
            style={{
              backgroundColor: "#2a2a4e",
              border: "2px solid #F7931E",
            }}
          >
            <h2
              className="text-4xl font-bold mb-8 text-center"
              style={{ color: "#F7931E" }}
            >
              🔮 Bốn Yếu Tố Tạo Ra Ảo Giác Giá Trị
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {factors.map((factor, index) => (
                <motion.div
                  key={factor.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="p-6 rounded border border-orange-500/30"
                >
                  <div className="text-4xl mb-3">{factor.emoji}</div>
                  <h3
                    className="text-xl font-bold mb-2"
                    style={{ color: "#F7931E" }}
                  >
                    {factor.title}
                  </h3>
                  <p style={{ color: "#b0b0b0" }}>{factor.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Case Studies */}
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2
              className="text-4xl font-bold mb-12 text-center"
              style={{ color: "#ffffff" }}
            >
              📋 Case Studies: Từ Bong Bóng Đến Sự Thật
            </h2>

            <div className="space-y-8">
              {caseStudies.map((study, index) => (
                <motion.div
                  key={study.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className="rounded-lg p-8 shadow-lg"
                  style={{
                    backgroundColor: "#2a2a4e",
                    border: "1px solid #F7931E",
                  }}
                >
                  <div className="flex items-start gap-6">
                    <div className="text-5xl">{study.icon}</div>
                    <div className="flex-1">
                      <div className="flex items-baseline gap-4 mb-2">
                        <h3
                          className="text-2xl font-bold"
                          style={{ color: "#F7931E" }}
                        >
                          {study.title}
                        </h3>
                        <span
                          className="text-sm"
                          style={{ color: "#b0b0b0" }}
                        >
                          {study.year}
                        </span>
                      </div>
                      <div className="mb-4">
                        <p
                          className="text-lg font-bold mb-2"
                          style={{ color: "#ffffff" }}
                        >
                          Giá: {study.value}
                        </p>
                        <p style={{ color: "#b0b0b0" }}>{study.analysis}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Key Takeaway */}
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-lg p-12 text-center shadow-lg"
            style={{
              backgroundColor: "#F7931E",
              color: "#1a1a2e",
            }}
          >
            <h2 className="text-3xl font-bold mb-6">
              💡 Điểm Mấu Chốt
            </h2>
            <p className="text-xl leading-relaxed">
              <strong>Giá ≠ Giá Trị.</strong> Khi lao động = 0, nhưng giá cao vô lý, đó là <strong>ảo giác giá trị</strong>. Học thuyết Mác vẫn đúng: <strong>lao động là nền tảng của mọi giá trị thật</strong>.
            </p>
          </motion.div>
        </section>

        {/* CTA */}
        <section className="max-w-6xl mx-auto px-6 mb-16 text-center">
          <h3
            className="text-2xl font-bold mb-8"
            style={{ color: "#F7931E" }}
          >
            Muốn Hiểu Sâu Hơn?
          </h3>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/theory">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="font-semibold py-4 px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500"
                style={{
                  backgroundColor: "#F7931E",
                  color: "#1a1a2e",
                }}
              >
                Học Lý Thuyết
              </motion.button>
            </Link>
            <Link href="/marx-ai">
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
                Tư Vấn AI Marx
              </motion.button>
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
