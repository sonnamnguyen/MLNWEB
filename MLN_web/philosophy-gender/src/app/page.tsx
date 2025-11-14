"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  Gamepad2,
  BarChart3,
} from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function HomePage() {
  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{
        backgroundColor: "#1a1a2e",
        fontFamily:
          "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23F7931E' fill-opacity='0.05' fill-rule='evenodd'/%3E%3C/svg%3E")`,
      }}
    >
      <Navigation />

      {/* Digital Economy Background */}
      <div className="fixed inset-0 z-0">
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='200' viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cdefs%3E%3Cpattern id='grid' x='0' y='0' width='20' height='20' patternUnits='userSpaceOnUse'%3E%3Cpath d='M0 10h20M10 0v20' stroke='%23F7931E' stroke-width='0.5' opacity='0.1'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width='200' height='200' fill='url(%23grid)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 pt-16">
        {/* Hero Section */}
        <section className="py-16 px-6 text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg mb-8 shadow-sm"
            style={{
              backgroundColor: "#F7931E",
              border: "1px solid #F7931E",
            }}
          >
            <Sparkles className="w-4 h-4" style={{ color: "#1a1a2e" }} />
            <span
              className="text-sm font-medium tracking-wide"
              style={{ color: "#1a1a2e" }}
            >
              Phân tích Kinh tế & Mác - Lênin
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
            className="text-6xl md:text-7xl font-bold mb-6"
            style={{
              color: "#ffffff",
              fontFamily:
                "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
              fontWeight: 700,
            }}
          >
            <span className="block">Thị trường ảo - Tiền thật</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">
              Ảo giác giá trị
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
            className="text-xl leading-relaxed max-w-3xl mx-auto"
            style={{
              color: "#b0b0b0",
              fontFamily:
                "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
            }}
          >
            Phân tích giá trị lao động và giá trị thặng dư trong nền kinh tế số. 
            Khám phá cách tiền ảo, NFT và tài sản kỹ thuật số thách thức học thuyết Mác - Lênin.
          </motion.p>
        </section>

        {/* CTA Buttons */}
        <section className="py-10 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-10"
            >
              <Link href="/marx-ai">
                <motion.button
                  whileHover={{ scale: 1.01, y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="group relative font-semibold py-4 px-9 rounded-lg shadow-sm hover:shadow-md transition-all duration-500 flex items-center gap-3"
                  style={{
                    backgroundColor: "#F7931E",
                    color: "#1a1a2e",
                    border: "1px solid #F7931E",
                    fontFamily:
                      "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                  }}
                >
                  <Gamepad2 className="w-5 h-5" />
                  <span>Tư Vấn AI Marx</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-500" />
                </motion.button>
              </Link>

              <Link href="/project-intro">
                <motion.button
                  whileHover={{ scale: 1.01, y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="font-semibold py-4 px-9 rounded-lg shadow-sm hover:shadow-md transition-all duration-500"
                  style={{
                    backgroundColor: "#2a2a4e",
                    color: "#F7931E",
                    border: "1px solid #F7931E",
                    fontFamily:
                      "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                  }}
                >
                  Khám phá dự án
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Feature Cards */}
        <section className="py-10 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              {[
                {
                  icon: Gamepad2,
                  title: "Tư Vấn AI Marx",
                  desc: "Hỏi Marx về tiền ảo, Bitcoin, NFT và giá trị",
                  link: "/marx-ai",
                },
                {
                  icon: BookOpen,
                  title: "Cơ sở Lý luận",
                  desc: "Giá trị lao động & giá trị thặng dư Mác - Lênin",
                  link: "/theory",
                },
                {
                  icon: BarChart3,
                  title: "Phân tích Giá trị Ảo",
                  desc: "Blockchain, NFT, Crypto: ảo giác giá trị",
                  link: "/analysis",
                },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.8 + index * 0.1,
                    ease: "easeOut",
                  }}
                  whileHover={{ y: -6, scale: 1.01 }}
                  className="group relative rounded-lg p-8 cursor-pointer shadow-sm hover:shadow-md transition-all duration-500"
                  style={{
                    backgroundColor: "#2a2a4e",
                    border: "1px solid #F7931E",
                  }}
                >
                  <Link href={feature.link}>
                    <div className="text-center">
                      <div
                        className="inline-flex w-16 h-16 rounded-lg items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-500 shadow-sm"
                        style={{ backgroundColor: "#F7931E" }}
                      >
                        <feature.icon
                          className="w-8 h-8"
                          style={{ color: "#1a1a2e" }}
                        />
                      </div>
                      <h3
                        className="text-lg font-bold mb-3 transition-colors duration-500"
                        style={{
                          color: "#ffffff",
                          fontFamily:
                            "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                        }}
                      >
                        {feature.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{
                          color: "#b0b0b0",
                          fontFamily:
                            "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                        }}
                      >
                        {feature.desc}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Introduction Section */}
        <section className="py-10 px-6">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="rounded-lg p-12 mb-8 shadow-sm hover:shadow-md transition-all duration-500"
              style={{
                backgroundColor: "#2a2a4e",
                border: "1px solid #F7931E",
              }}
            >
              <h2
                className="text-4xl font-bold mb-8 text-center"
                style={{
                  color: "#F7931E",
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                Vấn đề Trung tâm
              </h2>
              <p
                className="text-xl max-w-4xl mx-auto leading-relaxed text-center"
                style={{
                  color: "#b0b0b0",
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                Tài sản số (crypto, NFT) tăng giá vô lý mà không gắn liền với lao động thực. 
                Giá trị ảo này thách thức học thuyết giá trị lao động truyền thống. 
                Dự án này vận dụng Mác - Lênin để phân tích "ảo giác giá trị" trong nền kinh tế số 
                và giúp người trẻ hiểu rõ bản chất của giá trị trong kỷ nguyên số.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Marx Quote Section */}
        <section className="py-10 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="rounded-lg p-12 shadow-sm hover:shadow-md transition-all duration-500"
              style={{
                backgroundColor: "#2a2a4e",
                border: "1px solid #F7931E",
              }}
            >
              <h2
                className="text-3xl font-bold mb-8"
                style={{
                  color: "#F7931E",
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                "Lao động là nguồn gốc của giá trị"
              </h2>
              <p
                className="text-lg mb-8 leading-relaxed italic"
                style={{
                  color: "#b0b0b0",
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                Nhưng làm sao giải thích khi NFT bán giá hàng triệu không tốn lao động? 
                Khi Meme coin tăng giá vì kỳ vọng chứ không vì sản xuất? 
                Đó là nơi Mác gặp Bitcoin.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link href="/game">
                  <motion.button
                    whileHover={{ scale: 1.01, y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="font-semibold py-4 px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500"
                    style={{
                      backgroundColor: "#F7931E",
                      color: "#1a1a2e",
                      border: "1px solid #F7931E",
                      fontFamily:
                        "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                    }}
                  >
                    Chơi Game Ngay
                  </motion.button>
                </Link>
                <Link href="/theory">
                  <motion.button
                    whileHover={{ scale: 1.01, y: -2 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="font-semibold py-4 px-8 rounded-lg shadow-sm hover:shadow-md transition-all duration-500"
                    style={{
                      backgroundColor: "#2a2a4e",
                      color: "#F7931E",
                      border: "1px solid #F7931E",
                      fontFamily:
                        "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                    }}
                  >
                    Học Lý Thuyết
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Key Concepts Preview */}
        <section className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="text-center mb-16"
            >
              <h2
                className="text-5xl font-bold mb-6"
                style={{
                  color: "#ffffff",
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                Các Khái niệm Chính
              </h2>
              <p
                className="text-xl max-w-4xl mx-auto leading-relaxed"
                style={{
                  color: "#b0b0b0",
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                Khám phá bốn trụ cột của phân tích giá trị trong nền kinh tế số
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "Giá Trị Lao Động",
                  desc: "Giá trị được tạo ra từ lao động xã hội cần thiết",
                  icon: "💼",
                },
                {
                  title: "Giá Trị Thặng Dư",
                  desc: "Lợi nhuận chiết xuất từ lao động thặng dư của người lao động",
                  icon: "📈",
                },
                {
                  title: "Giá Trị Ảo",
                  desc: "Giá tăng dựa vào kỳ vọng, tin tức, bong bóng - không lao động",
                  icon: "👻",
                },
                {
                  title: "Ảo Giác Giá Trị",
                  desc: "Sự nhầm lẫn giá cả với giá trị thực trong nền kinh tế số",
                  icon: "🪞",
                },
              ].map((concept, index) => (
                <motion.div
                  key={concept.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1,
                    ease: "easeOut",
                  }}
                  className="rounded-lg p-8 shadow-sm hover:shadow-md transition-all duration-500"
                  style={{
                    backgroundColor: "#2a2a4e",
                    border: "1px solid #F7931E",
                  }}
                >
                  <div className="text-4xl mb-4">{concept.icon}</div>
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{
                      color: "#F7931E",
                      fontFamily:
                        "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                    }}
                  >
                    {concept.title}
                  </h3>
                  <p
                    className="text-base leading-relaxed"
                    style={{
                      color: "#b0b0b0",
                      fontFamily:
                        "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                    }}
                  >
                    {concept.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
