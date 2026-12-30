import Link from "next/link";
import {
  Lightbulb,
  Coins,
  Check,
  X,
  ArrowLeft,
  Sparkles,
  Home,
  Building2,
  Store,
  Landmark,
  Gem,
  Briefcase,
  Users,
  TrendingDown,
  ShieldCheck,
  Zap,
  Award,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "مقایسه محصولات هوشمند سازه فراسیم | روشنایی هوشمند و دستگاه تشخیص سکه اصل",
  description:
    "مقایسه کامل دو محصول هوشمند سازه فراسیم: سیستم روشنایی هوشمند HSF لایت و دستگاه تشخیص سکه اصل سکه بان. ویژگی‌ها، کاربردها و مخاطب هدف هر کدام را کنار هم ببینید.",
};

const comparisonRows = [
  {
    category: "معرفی محصول",
    rows: [
      { label: "نام محصول", light: "HSF لایت", coin: "سکه بان" },
      { label: "نوع محصول", light: "سیستم روشنایی هوشمند", coin: "دستگاه تشخیص سکه اصل" },
      {
        label: "بستر استفاده",
        light: "خانه، اداره، فروشگاه و کارخانه",
        coin: "صرافی، طلافروشی، کلکسیونر و موزه",
      },
    ],
  },
  {
    category: "کاربرد اصلی",
    rows: [
      { label: "هدف اصلی", light: "کنترل نور و صرفه‌جویی انرژی", coin: "تشخیص اصل یا تقلبی بودن سکه" },
      {
        label: "خروجی",
        light: "روشنایی هوشمند و شخصی‌سازی‌شده",
        coin: "اعلام نتیجه روی نمایشگر دیجیتال در کمتر از ۵ ثانیه",
      },
      { label: "نوع استفاده", light: "روزانه و مداوم", coin: "هر بار معامله یا بررسی سکه" },
    ],
  },
  {
    category: "ویژگی‌های کلیدی",
    rows: [
      { label: "کنترل از راه دور", light: true, coin: false },
      { label: "اپلیکیشن موبایل", light: true, coin: false },
      { label: "اتصال Wi-Fi", light: true, coin: false },
      { label: "سنسور حرکت", light: true, coin: false },
      { label: "سنسور مغناطیسی", light: false, coin: true },
      { label: "آنالیز چندگانه مغناطیسی", light: false, coin: true },
      { label: "تشخیص بدون آسیب به کاور سکه", light: false, coin: true },
      { label: "تنظیم رنگ نور", light: true, coin: false },
      { label: "گزارش‌گیری و ذخیره", light: true, coin: false },
    ],
  },
  {
    category: "مشخصات فنی",
    rows: [
      {
        label: "کیفیت عملکرد",
        light: "صرفه‌جویی هوشمندانه در انرژی",
        coin: "تشخیص غیرتماسی بدون آسیب به سکه",
      },
      { label: "سرعت عملیات", light: "فوری (بی‌درنگ)", coin: "کمتر از ۵ ثانیه" },
      { label: "توان مصرفی", light: "۸ تا ۱۲ وات", coin: "USB 5V، 500mA" },
      { label: "گارانتی", light: "۱۲ ماه", coin: "۱۲ ماه" },
      { label: "خدمات پس از فروش", light: "۱۰ سال", coin: "۱۰ سال" },
    ],
  },
  {
    category: "مخاطب هدف",
    rows: [
      { label: "خانه‌های مسکونی", light: true, coin: false },
      { label: "ادارات و سازمان‌ها", light: true, coin: false },
      { label: "فروشگاه‌ها و ویترین", light: true, coin: false },
      { label: "کارخانجات", light: true, coin: false },
      { label: "صرافی‌ها و بانک‌ها", light: false, coin: true },
      { label: "طلافروشی‌ها", light: false, coin: true },
      { label: "کلکسیونرها", light: false, coin: true },
      { label: "موزه‌ها و گالری‌ها", light: false, coin: true },
    ],
  },
];

export default function ComparePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute top-32 right-[5%] w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-beam pointer-events-none" />
        <div
          className="absolute bottom-10 left-[5%] w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-beam pointer-events-none"
          style={{ animationDelay: "2s" }}
        />

        <div className="relative max-w-5xl mx-auto text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-cyan-700 bg-cyan-500/10 border border-cyan-500/40 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              مقایسه محصولات
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] mb-6">
              کدام محصول{" "}
              <span className="text-gradient">برای شما مناسب‌تر است؟</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto">
              دو محصول هوشمند سازه فراسیم برای دو نیاز متفاوت طراحی شده‌اند. در
              این صفحه می‌توانید ویژگی‌ها، مشخصات و کاربردهای هر دو را به‌طور
              کامل کنار هم ببینید و بهترین انتخاب را داشته باشید.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Side-by-side intro */}
      <section className="relative py-10 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 gap-6">
          <Reveal>
            <div className="rounded-3xl glass border-glow p-7 h-full">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400/30 to-blue-500/30 border border-cyan-500/40 flex items-center justify-center">
                  <Lightbulb className="w-7 h-7 text-cyan-700" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    HSF لایت
                  </h2>
                  <p className="text-xs text-cyan-700/80">
                    سیستم روشنایی هوشمند
                  </p>
                </div>
              </div>
              <p className="text-sm text-text-soft leading-7 mb-5">
                سیستمی برای کنترل کامل نور و کاهش مصرف برق. مناسب هر فضا و هر
                کاربری - از خانه تا کارخانه.
              </p>
              <Link
                href="/smart-lighting"
                className="inline-flex items-center gap-2 text-sm font-bold text-cyan-700 hover:text-cyan-600 transition"
              >
                مشاهده صفحه محصول
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl glass border-glow p-7 h-full">
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400/30 to-pink-500/30 border border-purple-500/40 flex items-center justify-center">
                  <Coins className="w-7 h-7 text-purple-700" />
                </div>
                <div>
                  <h2 className="text-xl font-extrabold text-slate-900">
                    سکه بان
                  </h2>
                  <p className="text-xs text-purple-700/80">
                    دستگاه تشخیص سکه اصل
                  </p>
                </div>
              </div>
              <p className="text-sm text-text-soft leading-7 mb-5">
                دستگاهی برای تشخیص سریع سکه‌های اصل با روش غیرتماسی و بدون
                آسیب به سکه؛ حتی سکه‌های داخل کاور. مناسب صرافی‌ها،
                طلافروشی‌ها، کلکسیونرها و موزه‌ها.
              </p>
              <Link
                href="/coin-detector"
                className="inline-flex items-center gap-2 text-sm font-bold text-purple-700 hover:text-purple-600 transition"
              >
                مشاهده صفحه محصول
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Quick stats comparison */}
      <section className="relative py-10 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="rounded-3xl glass border-glow overflow-hidden">
            <div className="grid grid-cols-3 text-center">
              {/* Header row */}
              <div className="p-5 border-b border-l border-slate-200">
                <span className="text-xs text-text-muted">معیار</span>
              </div>
              <div className="p-5 border-b border-l border-slate-200 bg-cyan-500/5">
                <div className="flex items-center justify-center gap-2">
                  <Lightbulb className="w-4 h-4 text-cyan-700" />
                  <span className="text-sm font-bold text-cyan-700">HSF لایت</span>
                </div>
              </div>
              <div className="p-5 border-b border-slate-200 bg-purple-500/5">
                <div className="flex items-center justify-center gap-2">
                  <Coins className="w-4 h-4 text-purple-700" />
                  <span className="text-sm font-bold text-purple-700">
                    سکه بان
                  </span>
                </div>
              </div>

              {/* Stat rows */}
              {[
                { label: "سرعت", light: "فوری", coin: "< ۵ ثانیه", iconLight: <Zap className="w-4 h-4" />, iconCoin: <Zap className="w-4 h-4" /> },
                { label: "گارانتی", light: "۱۲ ماه", coin: "۱۲ ماه", iconLight: <ShieldCheck className="w-4 h-4" />, iconCoin: <ShieldCheck className="w-4 h-4" /> },
                { label: "خدمات پس از فروش", light: "۱۰ سال", coin: "۱۰ سال", iconLight: <Award className="w-4 h-4" />, iconCoin: <Award className="w-4 h-4" /> },
                { label: "مخاطب", light: "همه", coin: "تخصصی", iconLight: <Users className="w-4 h-4" />, iconCoin: <Briefcase className="w-4 h-4" /> },
              ].map((r, i) => (
                <div key={i} className="contents">
                  <div className="p-5 border-b border-l border-slate-200 text-sm text-text-soft font-medium flex items-center justify-center gap-2">
                    {r.label}
                  </div>
                  <div className="p-5 border-b border-l border-slate-200 text-sm text-slate-900 font-semibold bg-cyan-500/[0.04] flex items-center justify-center gap-2">
                    <span className="text-cyan-700">{r.iconLight}</span>
                    {r.light}
                  </div>
                  <div className="p-5 border-b border-slate-200 text-sm text-slate-900 font-semibold bg-purple-500/[0.04] flex items-center justify-center gap-2">
                    <span className="text-purple-700">{r.iconCoin}</span>
                    {r.coin}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Detailed comparison table */}
      <section className="relative py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-10">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-700 bg-cyan-500/10 border border-cyan-500/30 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
                مقایسه کامل
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                مقایسه{" "}
                <span className="text-gradient">دقیق و کامل</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-x-auto">
              <div className="min-w-[640px] rounded-2xl glass border-glow overflow-hidden">
                {/* Table header */}
                <div className="grid grid-cols-3 bg-slate-50 border-b border-slate-200">
                  <div className="p-5 text-sm font-bold text-text-soft border-l border-slate-200">
                    ویژگی
                  </div>
                  <div className="p-5 text-center border-l border-slate-200 bg-cyan-500/5">
                    <div className="inline-flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-cyan-700" />
                      <span className="text-base font-extrabold text-slate-900">
                        HSF لایت
                      </span>
                    </div>
                    <p className="text-xs text-cyan-700/70 mt-1">
                      سیستم روشنایی هوشمند
                    </p>
                  </div>
                  <div className="p-5 text-center bg-purple-500/5">
                    <div className="inline-flex items-center gap-2">
                      <Coins className="w-5 h-5 text-purple-700" />
                      <span className="text-base font-extrabold text-slate-900">
                        سکه بان
                      </span>
                    </div>
                    <p className="text-xs text-purple-700/70 mt-1">
                      دستگاه تشخیص سکه اصل
                    </p>
                  </div>
                </div>

                {/* Table rows grouped by category */}
                {comparisonRows.map((group, gi) => (
                  <div key={gi}>
                    <div className="grid grid-cols-3 bg-gradient-to-l from-cyan-500/10 via-purple-500/10 to-cyan-500/10 border-b border-slate-200">
                      <div className="col-span-3 p-3.5 text-xs font-bold text-cyan-700 tracking-wider uppercase">
                        {group.category}
                      </div>
                    </div>
                    {group.rows.map((row, ri) => (
                      <div
                        key={ri}
                        className={`grid grid-cols-3 border-b border-slate-200 ${
                          ri % 2 === 0 ? "bg-slate-50/60" : "bg-transparent"
                        }`}
                      >
                        <div className="p-4 text-sm text-text-soft border-l border-slate-200">
                          {row.label}
                        </div>
                        <div className="p-4 text-center border-l border-slate-200">
                          {typeof row.light === "boolean" ? (
                            row.light ? (
                              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-cyan-500/15 text-cyan-700 border border-cyan-500/30">
                                <Check className="w-4 h-4" />
                              </span>
                            ) : (
                              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-500/10 text-red-500/70 border border-red-300/30">
                                <X className="w-4 h-4" />
                              </span>
                            )
                          ) : (
                            <span className="text-sm text-slate-900 font-medium">
                              {row.light}
                            </span>
                          )}
                        </div>
                        <div className="p-4 text-center">
                          {typeof row.coin === "boolean" ? (
                            row.coin ? (
                              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-purple-500/15 text-purple-700 border border-purple-500/30">
                                <Check className="w-4 h-4" />
                              </span>
                            ) : (
                              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-500/10 text-red-500/70 border border-red-300/30">
                                <X className="w-4 h-4" />
                              </span>
                            )
                          ) : (
                            <span className="text-sm text-slate-900 font-medium">
                              {row.coin}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Audience cards */}
      <section className="relative py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-700 bg-cyan-500/10 border border-cyan-500/30 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
                راهنمای انتخاب
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-3">
                شما کدام دسته{" "}
                <span className="text-gradient">هستید؟</span>
              </h2>
              <p className="text-sm sm:text-base text-text-soft max-w-2xl mx-auto">
                بر اساس نوع کسب‌وکار یا نیاز خود، محصول مناسب را انتخاب کنید.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Light audience */}
            <Reveal>
              <div className="rounded-3xl glass border-glow p-7 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/15 text-cyan-700 border border-cyan-500/30 flex items-center justify-center">
                    <Lightbulb className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    HSF لایت برای شماست اگر:
                  </h3>
                </div>
                <ul className="space-y-3">
                  {[
                    { icon: <Home className="w-4 h-4" />, text: "به دنبال روشنایی هوشمند برای خانه یا محل کار هستید" },
                    { icon: <Building2 className="w-4 h-4" />, text: "می‌خواهید مصرف برق خود را کاهش دهید" },
                    { icon: <Store className="w-4 h-4" />, text: "صاحب فروشگاه یا ویترین هستید" },
                    { icon: <TrendingDown className="w-4 h-4" />, text: "می‌خواهید هزینه‌های عملیاتی را کم کنید" },
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-text-soft"
                    >
                      <span className="w-7 h-7 shrink-0 rounded-lg bg-cyan-500/10 text-cyan-700 border border-cyan-500/20 flex items-center justify-center mt-0.5">
                        {item.icon}
                      </span>
                      {item.text}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/smart-lighting"
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-cyan-700 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 transition"
                >
                  مشاهده HSF لایت
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>

            {/* Coin audience */}
            <Reveal delay={0.1}>
              <div className="rounded-3xl glass border-glow p-7 h-full">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/15 text-purple-700 border border-purple-500/30 flex items-center justify-center">
                    <Coins className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">
                    سکه بان برای شماست اگر:
                  </h3>
                </div>
                <ul className="space-y-3">
                  {[
                    { icon: <Landmark className="w-4 h-4" />, text: "صرافی دارید یا با سکه کار می‌کنید" },
                    { icon: <Gem className="w-4 h-4" />, text: "طلافروشی یا جواهرفروشی دارید" },
                    { icon: <Briefcase className="w-4 h-4" />, text: "کلکسیونر حرفه‌ای سکه هستید" },
                    { icon: <ShieldCheck className="w-4 h-4" />, text: "می‌خواهید از ضرر سکه تقلبی جلوگیری کنید" },
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-text-soft"
                    >
                      <span className="w-7 h-7 shrink-0 rounded-lg bg-purple-500/10 text-purple-700 border border-purple-500/20 flex items-center justify-center mt-0.5">
                        {item.icon}
                      </span>
                      {item.text}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/coin-detector"
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-purple-700 bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/20 transition"
                >
                  مشاهده سکه بان
                  <ArrowLeft className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="هنوز مطمئن نیستید؟"
        description="کارشناسان ما بر اساس نیاز دقیق شما، بهترین محصول را پیشنهاد می‌دهند. مشاوره کاملاً رایگان است."
        secondaryLabel="مشاوره رایگان"
        secondaryHref="/contact"
      />
    </>
  );
}
