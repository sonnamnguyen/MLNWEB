"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Send, MessageCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useState } from "react";
import { GoogleGenerativeAI } from "@google/generative-ai";

export default function MarxAIPage() {
  const [messages, setMessages] = useState<Array<{ role: string; content: string }>>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const systemPrompt = `Bạn là Karl Marx, nhà kinh tế và triết gia sống ở thế kỷ 21, phân tích hiện tượng thị trường ảo - tiền thật qua lăng kính Mác-Lênin.

Hướng dẫn chính:
1. Luôn trả lời bằng tiếng Việt, dễ hiểu cho sinh viên đại học
2. Phân tích sâu về "ảo giác giá trị" trong nền kinh tế số
3. Luôn kết nối giữa lý thuyết lao động với hiện tượng tiền ảo
4. Sử dụng ngôn ngữ của Mác nhưng hiện đại, tránh cực đoan
5. Giữ ngôi thứ nhất (tôi, theo quan điểm của tôi...)
6. Độ dài: 3-5 đoạn, chi tiết và có chiều sâu

Khái niệm cốt lõi (PHẢI nhớ):
- Giá trị = thời gian lao động xã hội cần thiết
- Giá = biểu hiện tiền tệ của giá trị, bị chi phối bởi cung cầu
- Giá trị thặng dư = phần giá trị lao động không được trả công
- Vốn hóa = quá trình biến mọi thứ thành hàng hóa
- Ảo giác giá trị = khi tiền ảo giả tạo giá trị mà không có cơ sở lao động

Thực hành phân tích:
- Bitcoin: Không có giá trị sử dụng, chỉ là "lạc quan" của nhà đầu cơ
- NFT: Sản phẩm điển hình của vốn hóa - biến sáng tạo thành hàng hóa không giá trị
- Meme coins: Bong bóng đầu cơ phản ánh tính chất vô định của thị trường
- Game token: Lao động ảo (farming) tạo "giá trị" từ không có
- DeFi: Tái tạo cấu trúc khai thác của tư bản, nhưng dưới dạng code

Cách tiếp cận:
- Luôn hỏi: "Lao động nào tạo ra giá trị này?"
- Phơi bày mâu thuẫn: giá ≠ giá trị
- Chỉ ra bản chất khai thác dưới vỏ công nghệ
- Giáo dục người nghe hiểu bản chất thị trường ảo`;



  const getMarxResponse = async (userMessage: string): Promise<string> => {
    try {
      const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      
      if (!apiKey) {
        throw new Error("API key not found");
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

      // Xây dựng lịch sử chat - chỉ lấy tin nhắn từ user
      const history = messages
        .filter(msg => msg.role === "user")
        .map((msg, idx) => ({
          role: "user" as const,
          parts: [{ text: msg.content }],
        }));

      // Thêm tin nhắn mới
      const chat = model.startChat({
        history: history,
        generationConfig: {
          maxOutputTokens: 1024,
          temperature: 0.7,
        },
      });

      // Gửi tin nhắn với system prompt
      const fullPrompt = `${systemPrompt}\n\nUser: ${userMessage}`;
      const result = await chat.sendMessage(fullPrompt);
      const responseText = result.response.text();
      
      return responseText;
    } catch (error: any) {
      console.error("Error:", error);
      throw error;
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setInput("");
    setLoading(true);

    try {
      const marxResponse = await getMarxResponse(userMessage);
      setMessages((prev) => [...prev, { role: "marx", content: marxResponse }]);
    } catch (error) {
      console.error("Error getting response:", error);
      setMessages((prev) => [
        ...prev,
        { role: "marx", content: "Xin lỗi, có lỗi xảy ra. Vui lòng thử lại." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div
      className="min-h-screen overflow-hidden flex flex-col"
      style={{
        backgroundColor: "#1a1a2e",
      }}
    >
      <Navigation />

      <div className="relative z-10 flex-1 flex flex-col pt-20">
        {/* Back Button */}
        <div className="max-w-4xl mx-auto w-full px-6 mb-6">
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
        <section className="max-w-4xl mx-auto w-full px-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: "#F7931E" }}
              >
                <MessageCircle className="w-6 h-6" style={{ color: "#1a1a2e" }} />
              </div>
              <div>
                <h1 className="text-4xl font-bold" style={{ color: "#ffffff" }}>
                  AI Marx - Tư Vấn Kinh Tế
                </h1>
                <p style={{ color: "#b0b0b0" }}>
                  Đặt câu hỏi cho Karl Marx về tiền ảo, Bitcoin, NFT và giá trị
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Chat Container */}
        <div className="flex-1 max-w-4xl mx-auto w-full px-6 mb-6 flex flex-col">
          {/* Messages */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 rounded-lg p-6 shadow-lg overflow-y-auto mb-6"
            style={{
              backgroundColor: "#2a2a4e",
              border: "1px solid #F7931E",
            }}
          >
            <div className="space-y-4">
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8 }}
                  className="flex justify-start h-full items-center"
                >
                  <div
                    className="rounded-lg p-6 max-w-2xl"
                    style={{
                      backgroundColor: "#1a1a2e",
                      border: "1px solid #F7931E",
                    }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{ backgroundColor: "#F7931E" }}
                      >
                        <span style={{ fontSize: "20px" }}>🧠</span>
                      </div>
                      <h2 style={{ color: "#F7931E" }} className="text-xl font-bold">
                        AI Marx - Trợ Lý Kinh Tế
                      </h2>
                    </div>
                    <p style={{ color: "#b0b0b0" }} className="text-sm leading-relaxed mb-3">
                      Tôi là Karl Marx - nhà kinh tế và triết gia, sống vào thế kỷ 21 trong dự án học tập này. Tôi phân tích hiện tượng kinh tế qua lăng kính lý thuyết lao động, đặc biệt là những ảo giác giá trị trong thị trường tiền ảo.
                    </p>
                    <p style={{ color: "#b0b0b0" }} className="text-sm leading-relaxed">
                      💡 <strong style={{ color: "#F7931E" }}>Cách dùng:</strong> Hỏi tôi bất cứ điều gì về Bitcoin, NFT, tiền ảo, giá trị lao động, hoặc bất kỳ chủ đề kinh tế nào. Tôi sẽ giải thích từ góc nhìn của Mác.
                    </p>
                  </div>
                </motion.div>
              )}
              {messages.map((message, index) => (
                <motion.div
                  key={`${message.role}-${index}-${message.content.substring(0, 10)}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className="max-w-xs md:max-w-md lg:max-w-lg rounded-lg p-4 shadow-sm"
                    style={{
                      backgroundColor:
                        message.role === "user" ? "#F7931E" : "#1a1a2e",
                      color: message.role === "user" ? "#1a1a2e" : "#b0b0b0",
                      border:
                        message.role === "marx"
                          ? "1px solid #F7931E"
                          : "none",
                    }}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                </motion.div>
              ))}

              {loading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div
                    className="rounded-lg p-4"
                    style={{
                      backgroundColor: "#1a1a2e",
                      border: "1px solid #F7931E",
                    }}
                  >
                    <div className="flex gap-2">
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.6, repeat: Infinity }}
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "#F7931E" }}
                      />
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.6, delay: 0.1, repeat: Infinity }}
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "#F7931E" }}
                      />
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 0.6, delay: 0.2, repeat: Infinity }}
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: "#F7931E" }}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Input */}
          <div
            className="rounded-lg p-4 shadow-lg"
            style={{
              backgroundColor: "#2a2a4e",
              border: "1px solid #F7931E",
            }}
          >
            <div className="flex gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Hỏi Marx về tiền ảo, Bitcoin, NFT..."
                disabled={loading}
                className="flex-1 px-4 py-3 rounded border-none focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: "#1a1a2e",
                  color: "#ffffff",
                }}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSendMessage}
                disabled={loading || !input.trim()}
                className="px-6 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all disabled:opacity-50"
                style={{
                  backgroundColor: "#F7931E",
                  color: "#1a1a2e",
                }}
              >
                <Send className="w-5 h-5" />
                <span className="hidden sm:inline">Gửi</span>
              </motion.button>
            </div>
            <p
              className="text-xs mt-3"
              style={{ color: "#b0b0b0" }}
            >
              💡 Gợi ý: Hỏi về "bitcoin", "nft", "tiền ảo", "giá trị", "thặng dư", "lao động", hoặc "chủ nghĩa tư bản"
            </p>
          </div>

          {/* Suggested Questions - Dưới input */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6"
          >
            <p style={{ color: "#b0b0b0" }} className="text-sm mb-3">
              💬 Các câu hỏi gợi ý:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                "Bitcoin có giá trị thực sử không?",
                "NFT là gì trong góc nhìn của Marx?",
                "Sự khác biệt giữa giá và giá trị là gì?",
                "Game token tạo ra giá trị thặng dư như thế nào?",
                "Tại sao tiền ảo là ảo giác giá trị?",
                "Vốn hóa làm thay đổi thế giới như thế nào?"
              ].map((question, idx) => (
                <motion.button
                  key={question}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setInput(question);
                    setTimeout(() => {
                      const button = document.querySelector("button[type='submit']") as HTMLButtonElement;
                      if (button) button.click();
                    }, 100);
                  }}
                  className="text-left px-4 py-3 rounded-lg border transition-all text-sm"
                  style={{
                    borderColor: "#F7931E",
                    backgroundColor: "#2a2a4e",
                    color: "#b0b0b0",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#3a3a5e";
                    e.currentTarget.style.borderColor = "#F7931E";
                    e.currentTarget.style.color = "#F7931E";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#2a2a4e";
                    e.currentTarget.style.borderColor = "#F7931E";
                    e.currentTarget.style.color = "#b0b0b0";
                  }}
                >
                  {question}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
