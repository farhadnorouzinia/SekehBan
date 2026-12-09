import Link from "next/link";
import {
  Lightbulb,
  Smartphone,
  Mic,
  Activity,
  Palette,
  Timer,
  TrendingDown,
  Wifi,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ArrowLeft,
  Sun,
  Moon,
  Home,
  Building2,
  Store,
  Factory,
  Settings2,
  Clock,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "سیستم هوشمند روشنایی HSF لایت | هوشمند سازه فراسیم",
  description:
    "سیستم یکپارچه روشنایی هوشمند HSF لایت با کنترل از راه دور، سنسور حرکت، تنظیم شدت و رنگ نور و سناریوهای هوشمند. کاهش مصرف برق تا ۶۰٪.",
};

export default function SmartLightingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-20 px-5 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
        <div className="absolute top-32 right-[5%] w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-beam pointer-events-none" />
        <div
          className="absolute bottom-10 left-[5%] w-80 h-80 bg-blue-500/20 rounded-full blur-3xl animate-beam pointer-events-none"
          style={{ animationDelay: "2s" }}
        />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="text-center lg:text-right">
              <Reveal>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 mb-6">
                  <Lightbulb className="w-3.5 h-3.5" />
                  محصول اول - سیستم روشنایی هوشمند
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6">
                  HSF <span className="text-gradient-cyan">لایت</span>
                  <br />
                  روشنایی هوشمند، زندگی هوشمندتر
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-base sm:text-lg text-text-soft leading-8 max-w-xl mx-auto lg:mx-0 mb-8">
                  سیستمی یکپارچه که کنترل کامل نور خانه یا محل کار شما را در دستان
                  شما قرار می‌دهد. با موبایل، صدا یا حتی حضورتان، نور را مطابق
                  سلیقه و نیاز خود تنظیم کنید و تا ۶۰٪ در مصرف برق صرفه‌جویی
                  کنید.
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
                  label="HSF لایت"
                  hint="عکس محصول به‌زودی اضافه می‌شود"
                  variant="cyan"
                  height="h-80 sm:h-96"
                />
                {/* Floating stat cards */}
                <div className="absolute -top-4 -right-4 glass rounded-2xl px-4 py-3 border-glow animate-float">
                  <div className="text-2xl font-extrabold text-gradient-cyan">
                    ۶۰٪
                  </div>
                  <div className="text-xs text-text-muted">کاهش مصرف</div>
                </div>
                <div
                  className="absolute -bottom-4 -left-4 glass rounded-2xl px-4 py-3 border-glow animate-float"
                  style={{ animationDelay: "1s" }}
                >
                  <div className="text-2xl font-extrabold text-gradient-cyan">
                    ۱۶ میلیون
                  </div>
                  <div className="text-xs text-text-muted">رنگ قابل‌تنظیم</div>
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
              { icon: <TrendingDown className="w-5 h-5" />, value: "۶۰٪", label: "صرفه‌جویی انرژی" },
              { icon: <Palette className="w-5 h-5" />, value: "۱۶ میلیون", label: "رنگ قابل‌تنظیم" },
              { icon: <Timer className="w-5 h-5" />, value: "۲۴ ماه", label: "گارانتی" },
              { icon: <Wifi className="w-5 h-5" />, value: "Wi-Fi", label: "اتصال بی‌سیم" },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="glass rounded-2xl p-5 text-center border-glow">
                  <div className="w-10 h-10 mx-auto rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 flex items-center justify-center mb-3">
                    {s.icon}
                  </div>
                  <div className="text-2xl font-extrabold text-white mb-1">
                    {s.value}
                  </div>
                  <div className="text-xs text-text-muted">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <div className="text-center mb-14">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
                ویژگی‌های کلیدی
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                همه چیز در یک{" "}
                <span className="text-gradient-cyan">سیستم هوشمند</span>
              </h2>
              <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto">
                HSF لایت تمام قابلیت‌های لازم برای یک روشنایی مدرن و کارآمد
                را در خود جای داده است.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <Smartphone className="w-6 h-6" />,
                title: "کنترل از راه دور",
                desc: "تمام چراغ‌ها را از هر کجای دنیا از طریق اپلیکیشن موبایل HSF کنترل کنید.",
              },
              {
                icon: <Mic className="w-6 h-6" />,
                title: "دستیار صوتی",
                desc: "با صدای خود چراغ‌ها را روشن، خاموش یا تنظیم کنید. پشتیبانی از دستیاران صوتی رایج.",
              },
              {
                icon: <Activity className="w-6 h-6" />,
                title: "سنسور حرکت",
                desc: "چراغ‌ها به‌طور خودکار با ورود شما روشن و با خروج شما خاموش می‌شوند.",
              },
              {
                icon: <Palette className="w-6 h-6" />,
                title: "۱۶ میلیون رنگ",
                desc: "هر رنگی که بخواهید را انتخاب کنید. نور آفتابی، گرم، سرد یا هر رنگ دلخواه.",
              },
              {
                icon: <Sun className="w-6 h-6" />,
                title: "تنظیم شدت نور",
                desc: "شدت نور را از ۱ تا ۱۰۰ درصد تنظیم کنید. مناسب هر فضا و هر زمان.",
              },
              {
                icon: <Timer className="w-6 h-6" />,
                title: "زمان‌بندی هوشمند",
                desc: "برای چراغ‌ها زمان‌بندی تعیین کنید. شب‌ها خاموش، صبح‌ها روشن، تمام خودکار.",
              },
              {
                icon: <Settings2 className="w-6 h-6" />,
                title: "سناریوهای سفارشی",
                desc: "سناریوهایی مثل «تماشای فیلم»، «مهمانی» یا «خواب» را با یک لمس فعال کنید.",
              },
              {
                icon: <TrendingDown className="w-6 h-6" />,
                title: "صرفه‌جویی هوشمند",
                desc: "با تشخیص حضور و تنظیم خودکار نور، مصرف انرژی شما تا ۶۰٪ کاهش می‌یابد.",
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: "امنیت شبکه",
                desc: "اتصال رمزنگاری‌شده و امنیت بالا. داده‌های شما کاملاً محافظت می‌شوند.",
              },
            ].map((f, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="group h-full p-7 rounded-2xl glass border-glow transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/5">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110">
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
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
                نحوه کارکرد
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                سه گام تا{" "}
                <span className="text-gradient-cyan">روشنایی هوشمند</span>
              </h2>
              <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto">
                نصب و راه‌اندازی HSF لایت بسیار ساده است. در کمتر از یک روز،
                خانه یا محل کار شما کاملاً هوشمند می‌شود.
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-3 gap-6 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-12 right-[16%] left-[16%] h-px bg-gradient-to-l from-cyan-400/0 via-cyan-400/40 to-cyan-400/0" />

            {[
              {
                num: "۰۱",
                title: "نصب و راه‌اندازی",
                desc: "کارشناسان ما تجهیزات را در خانه یا محل کار شما نصب می‌کنند. بدون نیاز به سیم‌کشی جدید و در کوتاه‌ترین زمان.",
                icon: <Settings2 className="w-6 h-6" />,
              },
              {
                num: "۰۲",
                title: "اتصال به شبکه",
                desc: "سیستم به وای‌فای شما متصل می‌شود و اپلیکیشن HSF را روی موبایل خود نصب می‌کنید. تنظیمات اولیه در چند دقیقه انجام می‌شود.",
                icon: <Wifi className="w-6 h-6" />,
              },
              {
                num: "۰۳",
                title: "کنترل کامل",
                desc: "حالا می‌توانید تمام چراغ‌ها را از موبایل کنترل کنید، سناریوها بسازید و از روشنایی هوشمند لذت ببرید.",
                icon: <Smartphone className="w-6 h-6" />,
              },
            ].map((s, i) => (
              <Reveal key={i} delay={i * 0.15}>
                <div className="relative p-7 rounded-2xl glass border-glow h-full text-center">
                  <div className="relative inline-flex items-center justify-center mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400/30 to-blue-500/30 border border-cyan-400/40 flex items-center justify-center">
                      {s.icon}
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-cyan-500 text-[#060818] text-xs font-extrabold flex items-center justify-center">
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
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
                مشخصات فنی
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                جزئیات{" "}
                <span className="text-gradient-cyan">فنی محصول</span>
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="overflow-hidden rounded-2xl glass border-glow">
              <table className="w-full text-sm">
                <tbody>
                {[
                  ["توان مصرفی هر ماژول", "۸ تا ۱۲ وات"],
                  ["ولتاژ کاری", "۲۲۰ ولت AC"],
                  ["پروتکل ارتباطی", "Wi-Fi 2.4GHz / Zigbee"],
                  ["برد مؤثر", "تا ۵۰ متر در فضای باز"],
                  ["تعداد رنگ", "۱۶ میلیون رنگ (RGB)"],
                  ["شدت نور قابل تنظیم", "۱٪ تا ۱۰۰٪ (Dimming)"],
                  ["دمای کاری", "۲۰- تا ۵۵+ درجه سانتی‌گراد"],
                  ["نوع اتصال", "بی‌سیم، بدون نیاز به سیم‌کشی جدید"],
                  ["پشتیبانی از دستیار صوتی", "بله (Google Assistant, Alexa)"],
                  ["اپلیکیشن موبایل", "iOS 12+ و Android 7+"],
                  ["گارانتی", "۲۴ ماه"],
                  ["استانداردها", "CE, RoHS, IP44"],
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
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
                کاربردها
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
                مناسب{" "}
                <span className="text-gradient-cyan">هر فضا و نیاز</span>
              </h2>
              <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto">
                از آپارتمان‌های کوچک تا مجتمع‌های بزرگ تجاری، HSF لایت راهکار
                هوشمندی برای شما دارد.
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <Home className="w-6 h-6" />, title: "خانه‌های مسکونی", desc: "روشنایی هوشمند برای اتاق‌های خواب، آشپزخانه، هال و پارکینگ." },
              { icon: <Building2 className="w-6 h-6" />, title: "ادارات و سازمان‌ها", desc: "کاهش مصرف انرژی و افزایش بهره‌وری با نور هوشمند." },
              { icon: <Store className="w-6 h-6" />, title: "فروشگاه‌ها و ویترین", desc: "نورپردازی حرفه‌ای برای جلب توجه مشتری و نمایش بهتر محصولات." },
              { icon: <Factory className="w-6 h-6" />, title: "کارخانجات و انبارها", desc: "روشنایی صنعتی هوشمند با تمرکز بر ایمنی و صرفه‌جویی." },
            ].map((u, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="group h-full p-7 rounded-2xl glass border-glow text-center transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/5">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110">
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

      {/* Day & Night section */}
      <section className="relative py-20 sm:py-24 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] glass-strong border-glow p-8 sm:p-12">
              <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
              <div className="relative grid sm:grid-cols-2 gap-8">
                <div className="rounded-2xl bg-gradient-to-br from-[#0a1a35] to-[#0c0a30] p-7 border border-cyan-400/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Sun className="w-7 h-7 text-yellow-300" />
                    <h3 className="text-lg font-bold text-white">حالت روز</h3>
                  </div>
                  <p className="text-sm text-text-soft leading-7">
                    نور سفید و روشن با شدت بالا برای هوشیاری و تمرکز. ایده‌آل برای
                    ساعات کاری، مطالعه و فعالیت‌های روزانه.
                  </p>
                </div>
                <div className="rounded-2xl bg-gradient-to-br from-[#1a0a35] to-[#0c0a30] p-7 border border-purple-400/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Moon className="w-7 h-7 text-purple-300" />
                    <h3 className="text-lg font-bold text-white">حالت شب</h3>
                  </div>
                  <p className="text-sm text-text-soft leading-7">
                    نور گرم و کم‌شدت برای آرامش و آماده‌شدن برای خواب. مناسب
                    ساعات عصر و شب.
                  </p>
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
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
                سوالات متداول
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                پرسش‌های{" "}
                <span className="text-gradient-cyan">رایج شما</span>
              </h2>
            </div>
          </Reveal>

          <div className="space-y-4">
            {[
              {
                q: "آیا نصب این سیستم نیاز به سیم‌کشی جدید دارد؟",
                a: "خیر. HSF لایت با استفاده از پروتکل‌های بی‌سیم (Wi-Fi و Zigbee) کار می‌کند و در اکثر موارد نیازی به تغییر در سیم‌کشی فعلی شما نیست. نصب در کمتر از یک روز انجام می‌شود.",
              },
              {
                q: "آیا این سیستم با لامپ‌های فعلی من کار می‌کند؟",
                a: "بله، در اکثر موارد می‌توان از لامپ‌های موجود استفاده کرد. کارشناسان ما در زمان مشاوره، وضعیت لامپ‌های شما را بررسی و بهترین راهکار را پیشنهاد می‌دهند.",
              },
              {
                q: "چقدر در مصرف برق صرفه‌جویی می‌شود؟",
                a: "بسته به نوع استفاده و تنظیمات، می‌توانید بین ۴۰٪ تا ۶۰٪ در مصرف برق روشنایی صرفه‌جویی کنید. سنسورهای حرکت و تنظیم خودکار نور، نقش اصلی در این صرفه‌جویی دارند.",
              },
              {
                q: "اگر اینترنت قطع شود چه اتفاقی می‌افتد؟",
                a: "چراغ‌ها همچنان با کلیدهای دیواری به‌طور معمول کار می‌کنند. تنها کنترل از راه دور موقتاً غیرفعال می‌شود و پس از وصل مجدد اینترنت، همه چیز به حالت عادی برمی‌گردد.",
              },
              {
                q: "آیا گارانتی و خدمات پس از فروش دارد؟",
                a: "بله، HSF لایت با ۲۴ ماه گارانتی کامل و ۱۰ سال خدمات پس از فروش ارائه می‌شود. در صورت بروز هرگونه مشکل، تیم پشتیبانی ما در کوتاه‌ترین زمان به شما کمک می‌کند.",
              },
            ].map((item, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <details className="group rounded-2xl glass border-glow overflow-hidden">
                  <summary className="flex items-center justify-between gap-4 p-5 sm:p-6 cursor-pointer list-none">
                    <h3 className="text-base font-bold text-white flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0" />
                      {item.q}
                    </h3>
                    <span className="w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center text-cyan-300 transition-transform duration-300 group-open:rotate-45 shrink-0">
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
        title="آماده روشنایی هوشمند هستید؟"
        description="همین حالا با کارشناسان هوشمند سازه فراسیم تماس بگیرید تا مشاوره رایگان و دمو حضوری دریافت کنید."
        primaryLabel="درخواست دمو و مشاوره"
        secondaryLabel="مشاهده محصول دیگر"
        secondaryHref="/coin-detector"
      />
    </>
  );
}
