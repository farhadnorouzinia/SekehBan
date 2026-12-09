import Link from "next/link";
import {
  Lightbulb,
  Coins,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Cpu,
  Smartphone,
  Zap,
  TrendingDown,
  Eye,
  Award,
  Users,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 sm:pt-44 sm:pb-28 px-5 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />
        {/* Floating orbs */}
        <div className="absolute top-32 right-[8%] w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-beam pointer-events-none" />
        <div
          className="absolute bottom-10 left-[10%] w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-beam pointer-events-none"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 left-1/2 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-beam pointer-events-none"
          style={{ animationDelay: "1s" }}
        />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Text */}
            <div className="text-center lg:text-right">
              <Reveal>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/30 mb-6">
                  <Sparkles className="w-3.5 h-3.5" />
                  فناوری هوشمند برای زندگی مدرن
                </span>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6">
                  دنیای خود را
                  <br />
                  <span className="text-gradient">هوشمندتر و امن‌تر</span>
                  <br />
                  کنید
                </h1>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-base sm:text-lg text-text-soft leading-8 max-w-xl mx-auto lg:mx-0 mb-8">
                  هوشمند سازه فراسیم، ارائه‌دهنده دو فناوری پیشرفته:{" "}
                  <span className="text-cyan-300 font-semibold">
                    سیستم روشنایی هوشمند
                  </span>{" "}
                  برای کنترل کامل نور و صرفه‌جویی در مصرف برق، و{" "}
                  <span className="text-purple-300 font-semibold">
                    دستگاه تشخیص سکه تقلبی
                  </span>{" "}
                  با دقت ۹۹٫۹٪ برای صرافی‌ها و کلکسیونرها.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                  <Link
                    href="/contact"
                    className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white w-full sm:w-auto justify-center"
                  >
                    <Sparkles className="w-4 h-4" />
                    درخواست مشاوره رایگان
                  </Link>
                  <Link
                    href="#products"
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white glass border-glow hover:bg-white/5 transition w-full sm:w-auto justify-center"
                  >
                    معرفی محصولات
                    <ArrowLeft className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>

              {/* Stats */}
              <Reveal delay={0.4}>
                <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-[#25305e]">
                  {[
                    { value: "۹۹٫۹٪", label: "دقت تشخیص" },
                    { value: "۶۰٪", label: "کاهش مصرف برق" },
                    { value: "+۵۰۰", label: "مشتری فعال" },
                  ].map((s, i) => (
                    <div key={i} className="text-center lg:text-right">
                      <div className="text-2xl sm:text-3xl font-extrabold text-gradient-cyan mb-1">
                        {s.value}
                      </div>
                      <div className="text-xs text-text-muted">{s.label}</div>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Visual */}
            <Reveal delay={0.3} y={40}>
              <div className="relative">
                <div className="relative aspect-square max-w-md mx-auto">
                  {/* Outer ring */}
                  <div className="absolute inset-0 rounded-full border border-cyan-400/20 animate-spin-slow" />
                  <div
                    className="absolute inset-6 rounded-full border border-purple-400/20 animate-spin-slow"
                    style={{ animationDirection: "reverse" }}
                  />
                  <div className="absolute inset-12 rounded-full border border-pink-400/20 animate-spin-slow" />

                  {/* Center glass card with both products */}
                  <div className="absolute inset-16 rounded-3xl glass-strong border-glow flex flex-col items-center justify-center p-6 text-center">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-400/30 to-blue-500/30 border border-cyan-400/40 flex items-center justify-center animate-float">
                        <Lightbulb className="w-7 h-7 text-cyan-300" />
                      </div>
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-400/30 to-pink-500/30 border border-purple-400/40 flex items-center justify-center animate-float-slow">
                        <Coins className="w-7 h-7 text-purple-300" />
                      </div>
                    </div>
                    <p className="text-xs text-cyan-300/70 tracking-widest mb-1">
                      HSF
                    </p>
                    <p className="text-lg font-extrabold text-white">
                      دو راهکار، یک پلتفرم
                    </p>
                    <p className="text-xs text-text-soft mt-2 leading-6">
                      نور هوشمند و امنیت مالی در یک جا
                    </p>
                  </div>

                  {/* Floating badges */}
                  <div className="absolute top-4 -right-2 glass rounded-2xl px-4 py-3 border-glow animate-float">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-cyan-300" />
                      <span className="text-xs font-bold text-white">
                        کنترل از موبایل
                      </span>
                    </div>
                  </div>
                  <div
                    className="absolute bottom-8 -left-2 glass rounded-2xl px-4 py-3 border-glow animate-float"
                    style={{ animationDelay: "1s" }}
                  >
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-purple-300" />
                      <span className="text-xs font-bold text-white">
                        ضمانت کیفیت
                      </span>
                    </div>
                  </div>
                  <div
                    className="absolute top-1/2 -translate-y-1/2 -left-4 glass rounded-2xl px-4 py-3 border-glow animate-float"
                    style={{ animationDelay: "2s" }}
                  >
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-cyan-300" />
                      <span className="text-xs font-bold text-white">
                        هوش مصنوعی
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Trust bar / Marquee */}
      <section className="relative py-6 border-y border-[#25305e] bg-[#070a1c]/60 overflow-hidden">
        <div className="flex items-center gap-12 animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex items-center gap-12 px-6">
              {[
                "نصب و راه‌اندازی حرفه‌ای",
                "گارانتی ۲۴ ماهه",
                "پشتیبانی ۲۴/۷",
                "مشاوره رایگان",
                "ارسال به سراسر کشور",
                "تکنولوژی روز دنیا",
                "صرفه‌جویی تا ۶۰٪ انرژی",
                "دقت ۹۹٫۹٪ در تشخیص",
              ].map((t, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  <span className="text-sm text-text-soft font-medium">
                    {t}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Products showcase */}
      <section id="products" className="relative py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              eyebrow="محصولات ما"
              title="دو راهکار هوشمند برای زندگی بهتر"
              description="هر محصول هوشمند سازه فراسیم با تمرکز بر یک نیاز واقعی طراحی شده است. یکی برای کنترل و صرفه‌جویی، دیگری برای امنیت و اطمینان."
              link={{ href: "/products", label: "مشاهده همه محصولات" }}
            />
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8 mt-14">
            <Reveal delay={0.1}>
              <ProductCard
                href="/smart-lighting"
                badge="سیستم روشنایی هوشمند"
                badgeColor="cyan"
                icon={<Lightbulb className="w-10 h-10 text-cyan-300" />}
                title="HSF لایت"
                subtitle="HSF Smart Lighting"
                description="سیستم یکپارچه روشنایی هوشمند با کنترل از راه دور، سنسور حرکت، تنظیم شدت و رنگ نور و سناریوهای شخصی‌سازی‌شده. مصرف برق را تا ۶۰٪ کاهش دهید."
                features={[
                  "کنترل از طریق موبایل و دستیار صوتی",
                  "صرفه‌جویی تا ۶۰٪ در مصرف برق",
                  "سناریوهای هوشمند و زمان‌بندی",
                  "نصب آسان و بدون نیاز به سیم‌کشی جدید",
                ]}
                imagePlaceholder="PRODUCT IMAGE"
                imageHint="عکس محصول به‌زودی اضافه می‌شود"
              />
            </Reveal>
            <Reveal delay={0.2}>
              <ProductCard
                href="/coin-detector"
                badge="دستگاه تشخیص سکه تقلبی"
                badgeColor="purple"
                icon={<Coins className="w-10 h-10 text-purple-300" />}
                title="HSF کوین‌چک"
                subtitle="HSF CoinCheck"
                description="دستگاه پیشرفته تشخیص سکه‌های تقلبی از اصل با استفاده از سنسورهای اپتیکی، مغناطیسی و آنالیز آلیاژ. مناسب صرافی‌ها، طلافروشی‌ها و کلکسیونرها."
                features={[
                  "دقت تشخیص ۹۹٫۹٪",
                  "سرعت بررسی کمتر از ۱ ثانیه",
                  "آنالیز چندگانه: وزن، آلیاژ، مغناطیس",
                  "پایگاه داده به‌روزرسانی‌شده سکه‌ها"
                ]}
                imagePlaceholder="PRODUCT IMAGE"
                imageHint="عکس محصول به‌زودی اضافه می‌شود"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="relative py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              eyebrow="چرا هوشمند سازه فراسیم؟"
              title="مزایایی که ما را متمایز می‌کند"
              description="ما فقط محصول نمی‌فروشیم، بلکه راهکار کاملی ارائه می‌دهیم که شامل مشاوره، نصب، آموزش و پشتیبانی است."
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {[
              {
                icon: <Award className="w-6 h-6" />,
                title: "کیفیت تضمین‌شده",
                desc: "تمام محصولات با استانداردهای روز دنیا و گارانتی ۲۴ ماهه ارائه می‌شوند.",
                color: "cyan",
              },
              {
                icon: <Users className="w-6 h-6" />,
                title: "تیم متخصص",
                desc: "کارشناسان ما با تجربه فراوان، بهترین راهکار را متناسب با نیاز شما پیشنهاد می‌دهند.",
                color: "purple",
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: "پشتیبانی ۲۴/۷",
                desc: "در هر ساعت از شبانه‌روز، تیم پشتیبانی ما در کنار شماست و پاسخگوی سوالات شماست.",
                color: "cyan",
              },
              {
                icon: <TrendingDown className="w-6 h-6" />,
                title: "صرفه‌جویی واقعی",
                desc: "با محصولات هوشمند فراسیم، مصرف انرژی و هزینه‌های عملیاتی شما به‌طور قابل‌توجهی کاهش می‌یابد.",
                color: "purple",
              },
              {
                icon: <Eye className="w-6 h-6" />,
                title: "نوآوری مداوم",
                desc: "همواره در حال توسعه و به‌روزرسانی محصولات بر اساس آخرین فناوری‌های روز دنیا هستیم.",
                color: "cyan",
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: "امنیت و اعتماد",
                desc: "بیش از ۵۰۰ مشتری فعال به هوشمند سازه فراسیم اعتماد کرده‌اند و این بزرگ‌ترین سرمایه ماست.",
                color: "purple",
              },
            ].map((f, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="group h-full p-7 rounded-2xl glass border-glow transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/5">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110 ${
                      f.color === "cyan"
                        ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30"
                        : "bg-purple-500/15 text-purple-300 border border-purple-400/30"
                    }`}
                  >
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

      {/* Use cases */}
      <section className="relative py-20 sm:py-28 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Reveal>
            <SectionHeading
              eyebrow="کاربردها"
              title="هر جا که نیاز به هوشمندی است"
              description="محصولات هوشمند سازه فراسیم در طیف گسترده‌ای از محیط‌ها قابل استفاده هستند - از خانه‌های شخصی تا بزرگ‌ترین صرافی‌ها."
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-14">
            {[
              { icon: <Smartphone className="w-5 h-5" />, label: "خانه‌های هوشمند", color: "cyan" },
              { icon: <Cpu className="w-5 h-5" />, label: "ادارات و سازمان‌ها", color: "purple" },
              { icon: <Coins className="w-5 h-5" />, label: "صرافی‌ها و طلافروشی‌ها", color: "purple" },
              { icon: <Award className="w-5 h-5" />, label: "موزه‌ها و کلکسیونرها", color: "cyan" },
            ].map((u, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="p-6 rounded-2xl glass border-glow text-center transition-all duration-500 hover:-translate-y-1.5 hover:bg-white/5">
                  <div
                    className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 ${
                      u.color === "cyan"
                        ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30"
                        : "bg-purple-500/15 text-purple-300 border border-purple-400/30"
                    }`}
                  >
                    {u.icon}
                  </div>
                  <p className="text-sm font-semibold text-white">{u.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection
        secondaryLabel="مشاهده محصولات"
        secondaryHref="/products"
      />
    </>
  );
}
