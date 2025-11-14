import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thị trường ảo - Tiền thật: Ảo giác giá trị trong nền kinh tế số",
  description:
    "Phân tích giá trị lao động và giá trị thặng dư thông qua game Marx vs. Bitcoin. Khám phá bản chất giá trị thực và giá trị ảo trong nền kinh tế số",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
