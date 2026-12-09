import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "هوشمند سازه فراسیم | سیستم هوشمند روشنایی و دستگاه تشخیص سکه تقلبی",
  description:
    "هوشمند سازه فراسیم (HSF)، ارائه‌دهنده محصولات هوشمند شامل سیستم روشنایی هوشمند و دستگاه تشخیص سکه‌های تقلبی از اصل با دقت ۹۹٫۹٪. راهکارهای نوین برای خانه، کسب‌وکار و صرافی‌ها.",
  keywords: [
    "سیستم هوشمند روشنایی",
    "دستگاه تشخیص سکه تقلبی",
    "روشنایی هوشمند",
    "تشخیص سکه اصل",
    "هوشمند سازه فراسیم",
    "HSF",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
