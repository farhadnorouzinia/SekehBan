import Link from "next/link";
import {
  Lightbulb,
  Coins,
  ArrowLeft,
  Sparkles,
  Smartphone,
  ShieldCheck,
  Zap,
  Award,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import ProductImage from "@/components/ProductImage";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "محصولات هوشمند سازه فراسیم | روشنایی هوشمند و دستگاه تشخیص سکه اصل",
  description:
    "معرفی کامل محصولات هوشمند سازه فراسیم: سیستم روشنایی هوشمند و دستگاه تشخیص سکه اصل سکه بان. هر محصول صفحه معرفی اختصاصی دارد.",
};

export default function ProductsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-12 sm:pt-44 sm:pb-16 px-5 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute top-32 right-[5%] w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-beam pointer-events-none" />
        <div
          className="absolute bottom-0 left-[5%] w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-beam pointer-events-none"
          style={{ animationDelay: "2s" }}
        />

        <div className="relative max-w-5xl mx-auto text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              محصولات هوشمند سازه فراسیم
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6">
              دو راهکار هوشمند،
              <br />
              <span className="text-gradient">دو نیاز متفاوت</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto">
              محصولات هوشمند سازه فراسیم برای دو نیاز اساسی طراحی شده‌اند: کنترل
              نور و صرفه‌جویی انرژی با سیستم روشنایی هوشمند، و اطمینان از اصالت
              سکه‌ها با دستگاه تشخیص سکه اصل سکه بان. هر محصول را در صفحه
              اختصاصی خود بررسی کنید.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Products grid */}
      <section className="relative py-10 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Product 1: Smart Lighting */}
            <Reveal delay={0.1}>
              <Link
                href="/smart-lighting"
                className="group relative block overflow-hidden rounded-3xl glass border-glow transition-all duration-500 hover:-translate-y-2 h-full"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#0a1a35] via-[#0a1530] to-[#0c0a30]">
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-50 animate-beam bg-cyan-500" />
                  <div
                    className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full blur-3xl opacity-30 animate-beam bg-blue-500"
                    style={{ animationDelay: "1.5s" }}
                  />
                  <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
                    <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 bg-gradient-to-br from-cyan-400/30 to-blue-500/30 border border-cyan-400/40 shadow-[0_0_40px_-8px_rgba(0,229,255,0.6)]">
                      <Lightbulb className="w-10 h-10 text-cyan-300" />
                    </div>
                    <p className="text-xs text-text-muted tracking-widest">
                      PRODUCT IMAGE
                    </p>
                    <p className="text-sm mt-1 font-medium text-cyan-300/70">
                      عکس محصول به‌زودی اضافه می‌شود
                    </p>
                  </div>
                  {/* عکس واقعی محصول در صورت وجود */}
                  <ProductImage
                    baseSrc="/images/smart-lighting"
                    alt="سیستم روشنایی هوشمند HSF لایت"
                    fallback={null}
                    containerClassName="absolute inset-0"
                  />
                </div>

                <div className="p-7">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold mb-3 bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                    محصول اول
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mb-1">
                    سیستم روشنایی هوشمند
                  </h3>
                  <p className="text-sm font-medium mb-3 text-cyan-300/80">
                    HSF Smart Lighting
                  </p>
                  <p className="text-sm text-text-soft leading-7 mb-5">
                    سیستمی یکپارچه برای کنترل کامل نور خانه یا محل کار. با موبایل،
                    صدا یا حضور خود، نور را مطابق سلیقه تنظیم کنید و در مصرف برق
                    صرفه‌جویی کنید.
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {[
                      { icon: <Smartphone className="w-4 h-4" />, label: "کنترل از موبایل" },
                      { icon: <ShieldCheck className="w-4 h-4" />, label: "صرفه‌جویی در برق" },
                      { icon: <Zap className="w-4 h-4" />, label: "سناریوهای هوشمند" },
                      { icon: <Award className="w-4 h-4" />, label: "گارانتی ۱۲ ماه" },
                    ].map((f, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-text-soft"
                      >
                        <span className="w-7 h-7 shrink-0 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-400/20 flex items-center justify-center">
                          {f.icon}
                        </span>
                        {f.label}
                      </div>
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-2 text-sm font-bold text-cyan-300 transition-all group-hover:gap-3">
                    مشاهده صفحه محصول
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </Reveal>

            {/* Product 2: Coin Detector */}
            <Reveal delay={0.2}>
              <Link
                href="/coin-detector"
                className="group relative block overflow-hidden rounded-3xl glass border-glow transition-all duration-500 hover:-translate-y-2 h-full"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-[#1a0a35] via-[#1a0a30] to-[#0c0a30]">
                  <div className="absolute inset-0 grid-bg opacity-30" />
                  <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-50 animate-beam bg-purple-500" />
                  <div
                    className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full blur-3xl opacity-30 animate-beam bg-pink-500"
                    style={{ animationDelay: "1.5s" }}
                  />
                  <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
                    <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 bg-gradient-to-br from-purple-400/30 to-pink-500/30 border border-purple-400/40 shadow-[0_0_40px_-8px_rgba(168,85,247,0.6)]">
                      <Coins className="w-10 h-10 text-purple-300" />
                    </div>
                    <p className="text-xs text-text-muted tracking-widest">
                      PRODUCT IMAGE
                    </p>
                    <p className="text-sm mt-1 font-medium text-purple-300/70">
                      عکس محصول به‌زودی اضافه می‌شود
                    </p>
                  </div>
                  {/* عکس واقعی محصول در صورت وجود */}
                  <ProductImage
                    baseSrc="/images/coin-detector"
                    alt="دستگاه تشخیص سکه اصل سکه بان"
                    fallback={null}
                    containerClassName="absolute inset-0"
                  />
                </div>

                <div className="p-7">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold mb-3 bg-purple-500/15 text-purple-300 border border-purple-400/30">
                    محصول دوم
                  </span>
                  <h3 className="text-2xl font-extrabold text-white mb-1">
                    دستگاه تشخیص سکه اصل
                  </h3>
                  <p className="text-sm font-medium mb-3 text-purple-300/80">
                    سکه بان
                  </p>
                  <p className="text-sm text-text-soft leading-7 mb-5">
                    دستگاه پیشرفته تشخیص سکه‌های اصل با روش غیرتماسی، بدون
                    کوچک‌ترین صدمه به سکه‌ها؛ حتی سکه‌های داخل کاور. مناسب
                    صرافی‌ها، طلافروشی‌ها، کلکسیونرها و همه کسانی که به نحوی با
                    سکه‌های طلا سروکار دارند.
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {[
                      { icon: <ShieldCheck className="w-4 h-4" />, label: "دقت بالا در تشخیص" },
                      { icon: <Zap className="w-4 h-4" />, label: "سرعت تشخیص < ۵ ثانیه" },
                      { icon: <Coins className="w-4 h-4" />, label: "آنالیز چندگانه مغناطیسی" },
                      { icon: <Award className="w-4 h-4" />, label: "گارانتی ۱۲ ماه" },
                    ].map((f, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-xs text-text-soft"
                      >
                        <span className="w-7 h-7 shrink-0 rounded-lg bg-purple-500/10 text-purple-300 border border-purple-400/20 flex items-center justify-center">
                          {f.icon}
                        </span>
                        {f.label}
                      </div>
                    ))}
                  </div>

                  <div className="inline-flex items-center gap-2 text-sm font-bold text-purple-300 transition-all group-hover:gap-3">
                    مشاهده صفحه محصول
                    <ArrowLeft className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats summary */}
      <section className="relative py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] glass-strong border-glow p-8 sm:p-12">
              <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
              <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { value: "۲", label: "محصول تخصصی", icon: <Sparkles className="w-5 h-5" /> },
                  { value: "< ۵ ثانیه", label: "سرعت تشخیص سکه", icon: <Zap className="w-5 h-5" /> },
                  { value: "۱۲ ماه", label: "گارانتی", icon: <Award className="w-5 h-5" /> },
                  { value: "۱۰ سال", label: "خدمات پس از فروش", icon: <ShieldCheck className="w-5 h-5" /> },
                ].map((s, i) => (
                  <div key={i} className="text-center">
                    <div className="w-11 h-11 mx-auto rounded-xl bg-gradient-to-br from-cyan-500/15 to-purple-500/15 border border-cyan-400/30 text-cyan-300 flex items-center justify-center mb-3">
                      {s.icon}
                    </div>
                    <div className="text-2xl sm:text-3xl font-extrabold text-gradient mb-1">
                      {s.value}
                    </div>
                    <div className="text-xs text-text-muted">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="برای دریافت اطلاعات بیشتر با ما در تماس باشید"
        description="کارشناسان هوشمند سازه فراسیم در ساعات کاری، آماده پاسخگویی به سوالات شما درباره محصولات هستند."
        secondaryLabel="بازگشت به خانه"
        secondaryHref="/"
      />
    </>
  );
}
