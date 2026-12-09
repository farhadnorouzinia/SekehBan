import Link from "next/link";
import {
  Coins,
  ScanLine,
  Magnet,
  Scale,
  Database,
  Gauge,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ArrowLeft,
  Zap,
  Building,
  Landmark,
  Gem,
  Briefcase,
  Clock,
  Cpu,
  TrendingUp,
  Award,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "دستگاه تشخیص سکه تقلبی HSF کوین‌چک | هوشمند سازه فراسیم",
  description:
    "دستگاه پیشرفته تشخیص سکه‌های تقلبی از اصل با دقت ۹۹٫۹٪، استفاده از سنسورهای اپتیکی، مغناطیسی و آنالیز آلیاژ. مناسب صرافی‌ها، طلافروشی‌ها و کلکسیونرها.",
};

export default function CoinDetectorPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute top-32 right-[5%] w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-beam pointer-events-none" />
        <div
          className="absolute bottom-10 left-[5%] w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-beam pointer-events-none"
          style={{ animationDelay: "2s" }}
        />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="text-center lg:text-right">
              <Reveal>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-purple-300 bg-purple-500/10 border border-purple-400/30 mb-6">
                  <Coins className="w-3.5 h-3.5" />
                  محصول دوم - دستگاه تشخیص سکه تقلبی
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6">
                  HSF <span className="text-gradient-purple">کوین‌چک</span>
                  <br />
                  اصل یا تقلبی؟ با اطمینان تشخیص دهید
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-base sm:text-lg text-text-soft leading-8 max-w-xl mx-auto lg:mx-0 mb-8">
                  دستگاه پیشرفته‌ای که با ترکیب چندین سنسور تخصصی، در کمتر از یک
                  ثانیه و با دقت ۹۹٫۹٪ تشخیص می‌دهد سکه اصل است یا تقلبی. مناسب
                  برای صرافی‌ها، طلافروشی‌ها، موزه‌ها و کلکسیونرهای حرفه‌ای.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                  <Link
                    href="/contact"
                    className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white w-full sm:w-auto justify-center"
                  >
                    <Sparkles className="w-4 h-4" />
                    درخواست دمو و مشاوره
                  </Link>
                  <Link
                    href="#features"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white glass border-glow hover:bg-white/5 transition w-full sm:w-auto justify-center"
                  >
                    مشاهده ویژگی‌ها
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.3} y={40}>
              <div className="relative">
                <ImagePlaceholder
                  label="HSF کوین‌چک"
                  hint="عکس محصول به‌زودی اضافه می‌شود"
                  variant="purple"
                  height="h-80 sm:h-96"
                />
                {/* Floating stat cards */}
                <div className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 border-glow animate-float">
                  <div className="text-2xl font-extrabold text-gradient-purple">
                    ۹۹٫۹٪
                  </div>
                  <div className="text-xs text-text-muted">دقت تشخیص</div>
                </div>
                <div
                  className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 border-glow animate-float"
                  style={{ animationDelay: "1s" }}
                >
                  <div className="text-2xl font-extrabold text-gradient-purple">
                    &lt; ۱ ثانیه
                  </div>
                  <div className="text-xs text-text-muted">سرعت بررسی</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quick stats */}
      <section className="relative py-10 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: <Gauge className="w-5 h-5" />, value: "۹۹٫۹٪", label: "دقت تشخیص" },
              { icon: <Zap className="w-5 h-5" />, value: "< ۱ ثانیه", label: "سرعت بررسی" },
              { icon: <Database className="w-5 h-5" />, value: "+۵۰۰", label: "سکه در پایگاه داده" },
              { icon: <Award className="w-5 h-5" />, value: "۲۴ ماه", label: "گارانتی" },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="glass rounded-2xl p-5 text-center border-glow">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-purple-500/15 text-purple-300 border border-purple-400/30 flex items-center justify-center mb-3">
                    {s.icon}
                  </div>
                  <div className="text-xl font-extrabold text-white mb-1">
                    {s.value}
                  </div>
                  <div className="text-xs text-text-muted">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section className="relative py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] glass-strong border-glow p-8 sm:p-12">
              <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
              <div className="relative text-center">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-pink-300 bg-pink-500/10 border border-pink-400/20 mb-5">
                  <span className="w-1.5 h-1.5 rounded-full bg-pink-400 animate-pulse-glow" />
                  چرا HSF کوین‌چک؟
                </span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight mb-5">
                  تقلب سکه‌های{" "}
                  <span className="text-gradient-purple">رو به افزایش است</span>
                </h2>
                <p className="text-base text-text-soft leading-8 max-w-3xl mx-auto">
                  با افزایش قیمت سکه‌های طلا و قدیمی، تقلب در این حوزه به‌شدت
                  افزایش یافته است. سکه‌های تقلبی با ظاهری بسیار شبیه به اصل،
                  حتی برای چشم متخصص هم قابل تشخیص نیستند. HSF کوین‌چک با
                  تکیه بر فناوری چندسنسوری، این مشکل را برای همیشه حل می‌کند.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-purple-300 bg-purple-500/10 border border-purple-400/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse-glow" />
                فناوری چندسنسوری
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                تشخیص با{" "}
                <span className="text-gradient-purple">پنج لایه امنیتی</span>
              </h2>
              <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto">
                کوین‌چک با ترکیب پنج سنسور تخصصی، هر سکه را از زوایای مختلف
                بررسی می‌کند و هیچ تقلبی از دید آن پنهان نمی‌ماند.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Scale className="w-6 h-6" />,
                title: "سنسور وزن دقیق",
                desc: "وزن سکه را با دقت ۰٫۰۱ گرم اندازه می‌گیرد. سکه‌های تقلبی معمولاً وزن متفاوتی دارند.",
              },
              {
                icon: <ScanLine className="w-6 h-6" />,
                title: "سنسور اپتیکی پیشرفته",
                desc: "تصویربرداری با رزولوشن بالا و تطبیق با الگوهای مرجع برای تشخیص جزئیات ظاهری.",
              },
              {
                icon: <Magnet className="w-6 h-6" />,
                title: "سنسور مغناطیسی",
                desc: "خواص مغناطیسی فلز را بررسی می‌کند. آلیاژهای تقلبی معمولاً رفتار مغناطیسی متفاوتی دارند.",
              },
              {
                icon: <Cpu className="w-6 h-6" />,
                title: "آنالیز آلیاژ فلز",
                desc: "ترکیب شیمیایی فلز را آنالیز می‌کند و با ترکیب مرجع سکه اصل مقایسه می‌نماید.",
              },
              {
                icon: <Database className="w-6 h-6" />,
                title: "پایگاه داده گسترده",
                desc: "بیش از ۵۰۰ نوع سکه در پایگاه داده دستگاه موجود است و به‌طور دوره‌ای به‌روزرسانی می‌شود.",
              },
              {
                icon: <Gauge className="w-6 h-6" />,
                title: "نمایش دیجیتال فوری",
                desc: "نتیجه بررسی در کمتر از ۱ ثانیه روی نمایشگر دیجیتال نمایش داده می‌شود.",
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: "گزارش قابل ذخیره",
                desc: "هر بررسی را می‌توانید با تاریخ، ساعت و نتیجه ذخیره و در صورت نیاز چاپ کنید.",
              },
              {
                icon: <TrendingUp className="w-6 h-6" />,
                title: "به‌روزرسانی دوره‌ای",
                desc: "پایگاه داده دستگاه به‌طور دوره‌ای با سکه‌های جدید و تکنیک‌های جدید تقلب به‌روز می‌شود.",
              },
              {
                icon: <Award className="w-6 h-6" />,
                title: "استانداردهای بین‌المللی",
                desc: "تأیید شده توسط آزمایشگاه‌های معتبر و مطابق با استانداردهای جهانی تشخیص سکه.",
              },
            ].map((f, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="group h-full p-7 rounded-2xl glass border-glow transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/5">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/15 text-purple-300 border border-purple-400/30 flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110">
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2.5">
                    {f.title}
                  </h3>
                  <p className="text-sm text-text-soft leading-7">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-purple-300 bg-purple-500/10 border border-purple-400/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse-glow" />
                نحوه کارکرد
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                سه گام تا{" "}
                <span className="text-gradient-purple">اطمینان کامل</span>
              </h2>
              <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto">
                کار با کوین‌چک بسیار ساده است. هر کسی بدون نیاز به آموزش تخصصی
                می‌تواند از آن استفاده کند.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 right-[16%] left-[16%] h-px bg-gradient-to-l from-purple-400/0 via-purple-400/40 to-purple-400/0" />

            {[
              {
                num: "۰۱",
                title: "قرار دادن سکه",
                desc: "سکه را روی سکوی مخصوص دستگاه قرار دهید. دستگاه به‌طور خودکار سکه را شناسایی می‌کند.",
                icon: <Coins className="w-6 h-6" />,
              },
              {
                num: "۰۲",
                title: "آنالیز خودکار",
                desc: "دستگاه در کمتر از ۱ ثانیه، سکه را با تمام سنسورها بررسی می‌کند و با پایگاه داده مقایسه می‌نماید.",
                icon: <Cpu className="w-6 h-6" />,
              },
              {
                num: "۰۳",
                title: "نتیجه فوری",
                desc: "نتیجه «اصل» یا «تقلبی» همراه با درصد اطمینان روی نمایشگر نمایش داده می‌شود.",
                icon: <ShieldCheck className="w-6 h-6" />,
              },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 0.15}>
                <div className="relative p-7 rounded-2xl glass border-glow h-full text-center">
                  <div className="relative inline-flex items-center justify-center mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-400/30 to-pink-500/30 border border-purple-400/40 flex items-center justify-center">
                      {s.icon}
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-purple-500 text-white text-xs font-extrabold flex items-center justify-center">
                      {s.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2.5">
                    {s.title}
                  </h3>
                  <p className="text-sm text-text-soft leading-7">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="relative py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-purple-300 bg-purple-500/10 border border-purple-400/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse-glow" />
                مشخصات فنی
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                جزئیات{" "}
                <span className="text-gradient-purple">فنی محصول</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl glass border-glow">
              <table className="w-full text-sm">
                <tbody>
                {[
                  ["دقت تشخیص", "۹۹٫۹٪"],
                  ["زمان بررسی هر سکه", "کمتر از ۱ ثانیه"],
                  ["دقت سنسور وزن", "۰٫۰۱ گرم"],
                  ["رزولوشن سنسور اپتیکی", "۵ مگاپیکسل"],
                  ["ظرفیت پایگاه داده", "+۵۰۰ نوع سکه"],
                  ["نمایشگر", "LCD رنگی ۳٫۵ اینچ"],
                  ["اتصال", "USB، Wi-Fi (اختیاری)"],
                  ["حافظه داخلی", "۱۶ گیگابایت (قابل ارتقا)"],
                  ["منبع تغذیه", "آداپتور ۱۲ ولت / باتری داخلی"],
                  ["ابعاد دستگاه", "۲۲ × ۱۸ × ۱۲ سانتی‌متر"],
                  ["وزن دستگاه", "۲٫۵ کیلوگرم"],
                  ["گارانتی", "۲۴ ماه"],
                ].map((row, i) => (
                  <tr
                    key={i}
                    className={i % 2 === 0 ? "bg-white/[0.02]" : "bg-transparent"}
                  >
                    <td className="py-4 px-5 sm:px-7 text-text-soft font-medium border-b border-[#25305e] w-1/2">
                      {row[0]}
                    </td>
                    <td className="py-4 px-5 sm:px-7 text-white font-semibold border-b border-[#25305e]">
                      {row[1]}
                    </td>
                  </tr>
                ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Use cases */}
      <section className="relative py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-purple-300 bg-purple-500/10 border border-purple-400/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse-glow" />
                کاربردها
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                برای{" "}
                <span className="text-gradient-purple">چه کسانی مناسب است؟</span>
              </h2>
              <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto">
                هر کسی که با سکه‌های طلا، قدیمی یا کلکسیونی سروکار دارد، به
                کوین‌چک نیاز دارد.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Landmark className="w-6 h-6" />, title: "صرافی‌ها و بانک‌ها", desc: "بررسی سریع و دقیق سکه‌ها قبل از هر معامله برای جلوگیری از ضرر." },
              { icon: <Gem className="w-6 h-6" />, title: "طلافروشی‌ها", desc: "اطمینان از اصل بودن سکه‌های دریافتی از مشتریان و تامین‌کنندگان." },
              { icon: <Briefcase className="w-6 h-6" />, title: "کلکسیونرها", desc: "خرید با اطمینان کامل و حفظ ارزش کلکسیون در طول زمان." },
              { icon: <Building className="w-6 h-6" />, title: "موزه‌ها و گالری‌ها", desc: "احراز هویت و ثبت سکه‌های تاریخی با دقت بالا و گزارش مستند." },
            ].map((u, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="group h-full p-7 rounded-2xl glass border-glow text-center transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/5">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-purple-500/15 text-purple-300 border border-purple-400/30 flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110">
                    {u.icon}
                  </div>
                  <h3 className="text-base font-bold text-white mb-2">
                    {u.title}
                  </h3>
                  <p className="text-xs text-text-soft leading-6">{u.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Detection methods comparison */}
      <section className="relative py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] glass-strong border-glow p-8 sm:p-12">
              <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
              <div className="relative">
                <div className="text-center mb-8">
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                    مقایسه روش‌های تشخیص
                  </h2>
                  <p className="text-sm text-text-soft">
                    چرا کوین‌چک از روش‌های سنتی بهتر است؟
                  </p>
                </div>
                <div className="grid sm:grid-cols-3 gap-5">
                  <div className="rounded-2xl bg-red-500/5 border border-red-400/20 p-6">
                    <Clock className="w-8 h-8 text-red-400 mb-3" />
                    <h4 className="text-base font-bold text-white mb-2">
                      چشم انسانی
                    </h4>
                    <p className="text-xs text-text-soft leading-6">
                      کند، وابسته به تجربه فرد، در برابر تقلب‌های پیشرفته ناتوان
                    </p>
                  </div>
                  <div className="rounded-2xl bg-yellow-500/5 border border-yellow-400/20 p-6">
                    <Scale className="w-8 h-8 text-yellow-400 mb-3" />
                    <h4 className="text-base font-bold text-white mb-2">
                      ترازوی ساده
                    </h4>
                    <p className="text-xs text-text-soft leading-6">
                      فقط وزن را بررسی می‌کند، ناقص است و قابل فریب
                    </p>
                  </div>
                  <div className="rounded-2xl bg-green-500/5 border border-green-400/30 p-6 relative">
                    <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full bg-green-500 text-[10px] font-bold text-[#060818]">
                      پیشنهاد ما
                    </span>
                    <ShieldCheck className="w-8 h-8 text-green-400 mb-3" />
                    <h4 className="text-base font-bold text-white mb-2">
                      کوین‌چک
                    </h4>
                    <p className="text-xs text-text-soft leading-6">
                      پنج‌گانه، سریع، دقیق و قابل اعتماد با دقت ۹۹٫۹٪
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="relative py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="text-center mb-12">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-purple-300 bg-purple-500/10 border border-purple-400/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse-glow" />
                سوالات متداول
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                پرسش‌های{" "}
                <span className="text-gradient-purple">رایج شما</span>
              </h2>
            </div>
          </Reveal>

          <div className="space-y-4">
            {[
              {
                q: "آیا این دستگاه همه نوع سکه را تشخیص می‌دهد؟",
                a: "بله. پایگاه داده دستگاه شامل بیش از ۵۰۰ نوع سکه از جمله تمام سکه‌های طیلا، قدیمی و کلکسیونی ایران و جهان است. در صورت نیاز به سکه خاصی که در پایگاه داده نیست، کارشناسان ما آن را اضافه می‌کنند.",
              },
              {
                q: "دقت دستگاه چقدر است؟",
                a: "دقت تشخیص دستگاه ۹۹٫۹٪ است. این بدان معناست که از هر ۱۰۰۰ سکه تقلبی، تنها یک مورد ممکن است از تشخیص دستگاه فرار کند که این رقم در مقایسه با روش‌های سنتی بسیار ناچیز است.",
              },
              {
                q: "آیا برای استفاده از دستگاه آموزش نیاز است؟",
                a: "خیر. دستگاه به‌گونه‌ای طراحی شده که هر کسی بدون نیاز به آموزش تخصصی بتواند از آن استفاده کند. کافی است سکه را روی سکوی دستگاه قرار دهید و نتیجه را روی نمایشگر ببینید.",
              },
              {
                q: "پایگاه داده دستگاه چطور به‌روزرسانی می‌شود؟",
                a: "پایگاه داده دستگاه از طریق اتصال USB یا Wi-Fi (در مدل‌های مجهز) به‌طور دوره‌ای به‌روزرسانی می‌شود. این به‌روزرسانی‌ها شامل سکه‌های جدید و تکنیک‌های جدید تقلب است و در طول گارانتی رایگان است.",
              },
              {
                q: "آیا دستگاه برای سکه‌های قدیمی و کمیاب هم کاربرد دارد؟",
                a: "بله. پایگاه داده دستگاه شامل سکه‌های قدیمی، کمیاب و تاریخی نیز هست. این دستگاه برای موزه‌ها، کلکسیونرها و گالری‌های هنری نیز بسیار کاربردی است.",
              },
              {
                q: "گارانتی و خدمات پس از فروش چه مدت است؟",
                a: "HSF کوین‌چک با ۲۴ ماه گارانتی کامل و ۵ سال خدمات پس از فروش ارائه می‌شود. در صورت بروز هرگونه مشکل، کارشناسان ما در کوتاه‌ترین زمان به شما کمک می‌کنند.",
              },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <details className="group rounded-2xl glass border-glow overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none">
                    <h3 className="text-base font-bold text-white flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-purple-400 shrink-0" />
                      {item.q}
                    </h3>
                    <span className="w-8 h-8 rounded-full bg-purple-500/10 border border-purple-400/30 flex items-center justify-center text-purple-300 transition-transform duration-300 group-open:rotate-45 shrink-0">
                      +
                    </span>
                  </summary>
                  <div className="px-5 sm:px-6 pb-5 sm:pb-6 pr-14 sm:pr-16">
                    <p className="text-sm text-text-soft leading-7">{item.a}</p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        title="آماده خرید کوین‌چک هستید؟"
        description="همین حالا با کارشناسان هوشمند سازه فراسیم تماس بگیرید تا مشاوره رایگان و دمو حضوری دریافت کنید. از ضررهای احتمالی جلوگیری کنید."
        primaryLabel="درخواست دمو و مشاوره"
        secondaryLabel="مشاهده محصول دیگر"
        secondaryHref="/smart-lighting"
      />
    </>
  );
}
