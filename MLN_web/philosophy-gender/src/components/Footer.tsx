"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, Sparkles, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative z-10 border-t backdrop-blur-xl"
      style={{
        borderColor: "#F7931E",
        backgroundColor: "rgba(26, 26, 46, 0.95)",
      }}
    >
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Project Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3
                className="text-2xl font-bold mb-4"
                style={{
                  color: "#ffffff",
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                Thị trường ảo - Tiền thật
              </h3>
              <p
                className="mb-6 leading-relaxed"
                style={{
                  color: "#b0b0b0",
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                Dự án phân tích ảo giác giá trị trong nền kinh tế số qua góc nhìn Mác-Lênin. Khám phá bản chất thực của Bitcoin, NFT, Crypto và những hình thức khai thác giá trị trong thời đại vốn hóa số.
              </p>
              <div className="flex items-center gap-4">
                <div
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "#b0b0b0" }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "#F7931E" }}
                  ></div>
                  <span>Đại học FPT - MLN111</span>
                </div>
                <div
                  className="flex items-center gap-2 text-sm"
                  style={{ color: "#b0b0b0" }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "#F7931E" }}
                  ></div>
                  <span>Group 10</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Quick Links */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h4
                className="text-lg font-bold mb-4"
                style={{
                  color: "#ffffff",
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                Khám phá
              </h4>
              <ul className="space-y-3">
                {[
                  { name: "Trang chủ", href: "/" },
                  { name: "Dự Án", href: "/project-intro" },
                  { name: "Lý Thuyết", href: "/theory" },
                  { name: "Khái Niệm", href: "/concepts" },
                  { name: "Phân Tích", href: "/analysis" },
                  { name: "Marx AI", href: "/marx-ai" },
                  { name: "Liên Hệ", href: "/contact" },
                ].map((link, index) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="transition-colors duration-300 flex items-center gap-2"
                      style={{
                        color: "#b0b0b0",
                        fontFamily:
                          "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#F7931E";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#b0b0b0";
                      }}
                    >
                      <ArrowRight className="w-3 h-3" />
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          {/* Contact */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4
                className="text-lg font-bold mb-4"
                style={{
                  color: "#ffffff",
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                Liên hệ & Tài liệu
              </h4>
              <div className="space-y-3">
                <div
                  className="flex items-center gap-3"
                  style={{ color: "#b0b0b0" }}
                >
                  <Mail className="w-4 h-4" style={{ color: "#F7931E" }} />
                  <span
                    className="text-sm"
                    style={{
                      fontFamily:
                        "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                    }}
                  >
                    group10@marxvirtual.edu
                  </span>
                </div>
                <div
                  className="flex items-center gap-3"
                  style={{ color: "#b0b0b0" }}
                >
                  <Users className="w-4 h-4" style={{ color: "#F7931E" }} />
                  <span
                    className="text-sm"
                    style={{
                      fontFamily:
                        "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                    }}
                  >
                    Group 10 - Khoa Kinh tế
                  </span>
                </div>
                <div
                  className="flex items-center gap-3"
                  style={{ color: "#b0b0b0" }}
                >
                  <BookOpen className="w-4 h-4" style={{ color: "#F7931E" }} />
                  <span
                    className="text-sm"
                    style={{
                      fontFamily:
                        "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                    }}
                  >
                    MLN111 - Mác - Lênin
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t pt-8" style={{ borderColor: "#F7931E" }}>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-sm"
              style={{ color: "#b0b0b0" }}
            >
              <Sparkles className="w-4 h-4" style={{ color: "#F7931E" }} />
              <span
                style={{
                  fontFamily:
                    "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                }}
              >
                © 2025 Thị trường ảo - Tiền thật. Dự án MLN111 Đại học FPT.
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-6"
            >
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: "#b0b0b0" }}
              >
                <div
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{ backgroundColor: "#F7931E" }}
                ></div>
                <span
                  style={{
                    fontFamily:
                      "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                  }}
                >
                  Group 10
                </span>
              </div>
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: "#b0b0b0" }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "#F7931E" }}
                ></div>
                <span
                  style={{
                    fontFamily:
                      "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                  }}
                >
                  Next.js 14
                </span>
              </div>
              <div
                className="flex items-center gap-2 text-sm"
                style={{ color: "#b0b0b0" }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "#F7931E" }}
                ></div>
                <span
                  style={{
                    fontFamily:
                      "var(--font-inter), 'Inter', 'Roboto', 'Segoe UI', 'Tahoma', 'Arial', sans-serif",
                  }}
                >
                  Gemini AI
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}
