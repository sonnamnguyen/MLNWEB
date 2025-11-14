"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Mail, MapPin, Phone, Linkedin, ExternalLink } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 3000);
  };

  const resources = [
    {
      title: "Tác Phẩm của Karl Marx",
      icon: "📖",
      items: [
        { name: "Das Kapital (Tập 1)", link: "https://www.marxists.org/archive/marx/works/1867-c1/" },
        { name: "The Communist Manifesto", link: "https://www.marxists.org/archive/marx/works/1848/communist-manifesto/" },
        { name: "A Contribution to the Critique of Political Economy", link: "https://www.marxists.org/archive/marx/works/1859/critique-pol-economy/" },
      ],
    },
    {
      title: "Tác Phẩm của Lenin",
      icon: "✊",
      items: [
        { name: "The State and Revolution", link: "https://www.marxists.org/archive/lenin/works/1917/staterev/" },
        { name: "Imperialism: The Highest Stage of Capitalism", link: "https://www.marxists.org/archive/lenin/works/1916/imp-hsc/" },
        { name: "What is to be Done?", link: "https://www.marxists.org/archive/lenin/works/1902/wtbt/" },
      ],
    },
    {
      title: "Phân Tích Kinh Tế Hiện Đại",
      icon: "📊",
      items: [
        { name: "CoinGecko - Dữ liệu Crypto", link: "https://www.coingecko.com/" },
        { name: "Trading View - Biểu Đồ Giá", link: "https://www.tradingview.com/" },
        { name: "Investopedia - Kiến Thức Tài Chính", link: "https://www.investopedia.com/" },
      ],
    },
    {
      title: "Bài Viết & Nghiên Cứu",
      icon: "📰",
      items: [
        { name: "Marx & Digital Economy - ResearchGate", link: "https://www.researchgate.net/" },
        { name: "Marxist Internet Archive", link: "https://www.marxists.org/" },
        { name: "Journal of Political Economy", link: "https://www.journals.uchicago.edu/doi/10.1086/260757" },
      ],
    },
  ];

  const team = [
    {
      name: "Trần Văn A",
      role: "Project Lead - Lý Thuyết",
      email: "trana@example.com",
      bio: "Chuyên gia kinh tế Mác với 10 năm nghiên cứu",
    },
    {
      name: "Nguyễn Thị B",
      role: "Content Developer",
      email: "nguyenb@example.com",
      bio: "Phát triển nội dung giáo dục kinh tế",
    },
    {
      name: "Phạm Minh C",
      role: "UI/UX Designer",
      email: "phamc@example.com",
      bio: "Thiết kế giao diện học tập tương tác",
    },
    {
      name: "Hoàng Đức D",
      role: "Data Analyst",
      email: "hoangd@example.com",
      bio: "Phân tích dữ liệu thị trường tiền điện tử",
    },
  ];

  return (
    <div
      className="min-h-screen overflow-hidden"
      style={{
        backgroundColor: "#1a1a2e",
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
              📞 Liên Hệ & Tài Nguyên
            </h1>
            <p
              className="text-xl"
              style={{ color: "#b0b0b0" }}
            >
              Tìm hiểu thêm về dự án hoặc liên hệ đội ngũ
            </p>
          </motion.div>
        </section>

        {/* Contact Form & Info */}
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="rounded-lg p-8 shadow-lg"
              style={{
                backgroundColor: "#2a2a4e",
                border: "1px solid #F7931E",
              }}
            >
              <h2
                className="text-2xl font-bold mb-6"
                style={{ color: "#F7931E" }}
              >
                Gửi Tin Nhắn
              </h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-6 rounded text-center"
                  style={{
                    backgroundColor: "#4CAF50",
                    color: "#ffffff",
                  }}
                >
                  <p className="text-lg font-semibold">✅ Cảm ơn bạn!</p>
                  <p>Chúng tôi sẽ phản hồi sớm nhất.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#b0b0b0" }}
                    >
                      Tên của bạn
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 rounded border-none focus:outline-none focus:ring-2"
                      style={{
                        backgroundColor: "#1a1a2e",
                        color: "#ffffff",
                      }}
                      placeholder="Nhập tên của bạn"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#b0b0b0" }}
                    >
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 rounded border-none focus:outline-none focus:ring-2"
                      style={{
                        backgroundColor: "#1a1a2e",
                        color: "#ffffff",
                      }}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#b0b0b0" }}
                    >
                      Chủ Đề
                    </label>
                    <input
                      id="subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 rounded border-none focus:outline-none focus:ring-2"
                      style={{
                        backgroundColor: "#1a1a2e",
                        color: "#ffffff",
                      }}
                      placeholder="Chủ đề tin nhắn"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium mb-2"
                      style={{ color: "#b0b0b0" }}
                    >
                      Nội Dung
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={5}
                      className="w-full px-4 py-2 rounded border-none focus:outline-none focus:ring-2 resize-none"
                      style={{
                        backgroundColor: "#1a1a2e",
                        color: "#ffffff",
                      }}
                      placeholder="Nội dung tin nhắn..."
                    ></textarea>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="w-full font-semibold py-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-500"
                    style={{
                      backgroundColor: "#F7931E",
                      color: "#1a1a2e",
                    }}
                  >
                    Gửi Tin Nhắn
                  </motion.button>
                </form>
              )}
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div
                className="rounded-lg p-8 shadow-lg"
                style={{
                  backgroundColor: "#2a2a4e",
                  border: "1px solid #F7931E",
                }}
              >
                <div className="flex items-start gap-4">
                  <Mail
                    className="w-6 h-6 flex-shrink-0 mt-1"
                    style={{ color: "#F7931E" }}
                  />
                  <div>
                    <h3
                      className="font-bold mb-2"
                      style={{ color: "#F7931E" }}
                    >
                      Email
                    </h3>
                    <p style={{ color: "#b0b0b0" }}>contact@marxvsbitcoin.edu</p>
                  </div>
                </div>
              </div>

              <div
                className="rounded-lg p-8 shadow-lg"
                style={{
                  backgroundColor: "#2a2a4e",
                  border: "1px solid #F7931E",
                }}
              >
                <div className="flex items-start gap-4">
                  <MapPin
                    className="w-6 h-6 flex-shrink-0 mt-1"
                    style={{ color: "#F7931E" }}
                  />
                  <div>
                    <h3
                      className="font-bold mb-2"
                      style={{ color: "#F7931E" }}
                    >
                      Địa Chỉ
                    </h3>
                    <p style={{ color: "#b0b0b0" }}>
                      Đại Học Kinh Tế Tp.HCM,
                      <br />
                      Cơ Sở 1, Quận 1, TP.HCM
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="rounded-lg p-8 shadow-lg"
                style={{
                  backgroundColor: "#2a2a4e",
                  border: "1px solid #F7931E",
                }}
              >
                <div className="flex items-start gap-4">
                  <Phone
                    className="w-6 h-6 flex-shrink-0 mt-1"
                    style={{ color: "#F7931E" }}
                  />
                  <div>
                    <h3
                      className="font-bold mb-2"
                      style={{ color: "#F7931E" }}
                    >
                      Điện Thoại
                    </h3>
                    <p style={{ color: "#b0b0b0" }}>+84 28 8888 8888</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Team Section */}
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center"
            style={{ color: "#ffffff" }}
          >
            👥 Đội Ngũ Dự Án
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="rounded-lg p-8 shadow-lg"
                style={{
                  backgroundColor: "#2a2a4e",
                  border: "1px solid #F7931E",
                }}
              >
                <h3
                  className="text-xl font-bold mb-2"
                  style={{ color: "#F7931E" }}
                >
                  {member.name}
                </h3>
                <p
                  className="font-semibold mb-3"
                  style={{ color: "#4CAF50" }}
                >
                  {member.role}
                </p>
                <p
                  className="mb-4"
                  style={{ color: "#b0b0b0" }}
                >
                  {member.bio}
                </p>
                <a
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
                  style={{ color: "#F7931E" }}
                >
                  <Mail className="w-4 h-4" />
                  {member.email}
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Resources Section */}
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold mb-12 text-center"
            style={{ color: "#ffffff" }}
          >
            📚 Tài Nguyên & Liên Kết
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {resources.map((resource, index) => (
              <motion.div
                key={resource.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="rounded-lg p-8 shadow-lg"
                style={{
                  backgroundColor: "#2a2a4e",
                  border: "1px solid #F7931E",
                }}
              >
                <h3
                  className="text-2xl font-bold mb-6"
                  style={{ color: "#F7931E" }}
                >
                  {resource.icon} {resource.title}
                </h3>
                <ul className="space-y-3">
                  {resource.items.map((item) => (
                    <li key={item.name}>
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 hover:opacity-80 transition-opacity"
                        style={{ color: "#b0b0b0" }}
                      >
                        <ExternalLink className="w-4 h-4" />
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Marx AI CTA Section */}
        <section className="max-w-6xl mx-auto px-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-lg p-12 text-center shadow-lg"
            style={{
              backgroundColor: "#F7931E",
              color: "#1a1a2e",
            }}
          >
            <h2 className="text-4xl font-bold mb-6">
              🤖 Tư Vấn Kinh Tế Từ Marx
            </h2>
            <p className="text-lg mb-8 leading-relaxed">
              Muốn hiểu rõ hơn về tiền ảo, Bitcoin, NFT?
              <br />
              Hãy hỏi AI Marx về giá trị, lao động và chủ nghĩa tư bản!
            </p>
            <Link href="/marx-ai">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="font-bold text-lg py-4 px-10 rounded-lg shadow-sm hover:shadow-md transition-all duration-500"
                style={{
                  backgroundColor: "#1a1a2e",
                  color: "#F7931E",
                  border: "2px solid #F7931E",
                }}
              >
                💬 Chat Với Marx
              </motion.button>
            </Link>
          </motion.div>
        </section>

        {/* Social Links */}
        <section className="max-w-6xl mx-auto px-6 mb-16 text-center">
          <h3
            className="text-2xl font-bold mb-8"
            style={{ color: "#F7931E" }}
          >
            🔗 Theo Dõi Chúng Tôi
          </h3>
          <div className="flex gap-6 justify-center">
            {[
              { icon: <Mail className="w-8 h-8" />, name: "Email", link: "mailto:contact@marxvsbitcoin.edu" },
              { icon: <Linkedin className="w-8 h-8" />, name: "LinkedIn", link: "https://linkedin.com" },
            ].map((social) => (
              <motion.a
                key={social.name}
                whileHover={{ scale: 1.2 }}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-full transition-all duration-500"
                style={{
                  backgroundColor: "#2a2a4e",
                  color: "#F7931E",
                  border: "1px solid #F7931E",
                }}
                title={social.name}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
