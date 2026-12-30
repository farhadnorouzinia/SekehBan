import Link from "next/link";
import {
  Lightbulb,
  Coins,
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Cpu,
  Smartphone,
  TrendingDown,
  Eye,
  Award,
  Users,
  Clock,
  CheckCircle2,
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
        {/* Background glow orbs */}
        <div className="absolute top-32 right-[12%] w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-beam pointer-events-none" />
        <div
          className="absolute bottom-10 left-[12%] w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-beam pointer-events-none"
          style={{ animationDelay: "2s" }}
        />

        <div className="relative max-w-4xl mx-auto text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-cyan-700 bg-cyan-500/10 border border-cyan-500/40 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              فناوری هوشمند برای زندگی مدرن
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] mb-6">
              دنیای خود را
              <br />
              <span className="text-gradient">هوشمندتر و امن‌تر</span>
              <br />
              کنید
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto mb-8">
              هوشمند سازه فراسیم، ارائه‌دهنده دو فناوری پیشرفته:{" "}
              <span className="text-cyan-700 font-semibold">
                سیستم روشنایی هوشمند
              </span>{" "}
              برای کنترل کامل نور و صرفه‌جویی در مصرف برق، و{" "}
              <span className="text-purple-700 font-semibold">
                دستگاه تشخیص سکه اصل سکه بان
              </span>{" "}
              با دقت بالا و روش غیرتماسی برای صرافی‌ها، طلافروشی‌ها و
              کلکسیونرها.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link
                href="#products"
                className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white w-full sm:w-auto justify-center"
              >
                معرفی محصولات
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Trust bar / Marquee */}
      <section className="relative py-6 border-y border-slate-200 bg-white/50 overflow-hidden">
        <div className="flex items-center gap-12 animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, k) => (
            <div key={k} className="flex items-center gap-12 px-6">
              {[
                "نصب و راه‌اندازی حرفه‌ای",
                "گارانتی ۱۲ ماهه",
                "۱۰ سال خدمات پس از فروش",
                "ارسال به سراسر کشور",
                "تکنولوژی روز دنیا",
                "صرفه‌جویی در مصرف انرژی",
                "دقت بالا در تشخیص",
                "روش غیرتماسی، بدون آسیب به سکه",
              ].map((t, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-cyan-600" />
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
              description="هر محصول هوشمند سازه فراسیم با تمرکز بر یک نیاز واقعی طراحی شده است. یکی برای کنترل و صرفه‌جویی، دیگری برای اطمینان از اصالت."
              link={{ href: "/products", label: "مشاهده همه محصولات" }}
            />
          </Reveal>

          <div className="grid md:grid-cols-2 gap-8 mt-14">
            <Reveal delay={0.1}>
              <ProductCard
                href="/smart-lighting"
                badge="سیستم روشنایی هوشمند"
                badgeColor="cyan"
                icon={<Lightbulb className="w-10 h-10 text-cyan-700" />}
                title="HSF لایت"
                subtitle="HSF Smart Lighting"
                description="سیستم یکپارچه روشنایی هوشمند با کنترل از راه دور، سنسور حرکت، تنظیم شدت و رنگ نور و سناریوهای شخصی‌سازی‌شده. مصرف برق را هوشمندانه کاهش دهید."
                features={[
                  "کنترل از طریق موبایل و دستیار صوتی",
                  "صرفه‌جویی در مصرف برق",
                  "سناریوهای هوشمند و زمان‌بندی",
                  "نصب آسان و بدون نیاز به سیم‌کشی جدید",
                ]}
                imagePlaceholder="PRODUCT IMAGE"
                imageHint="عکس محصول به‌زودی اضافه می‌شود"
                imageBaseSrc="/images/smart-lighting"
              />
            </Reveal>
            <Reveal delay={0.2}>
              <ProductCard
                href="/coin-detector"
                badge="دستگاه تشخیص سکه اصل"
                badgeColor="purple"
                icon={<Coins className="w-10 h-10 text-purple-700" />}
                title="سکه بان"
                description="دستگاه پیشرفته تشخیص سکه‌های اصل با روش غیرتماسی، بدون کوچک‌ترین صدمه به سکه‌ها؛ حتی سکه‌های داخل کاور. مناسب صرافی‌ها، طلافروشی‌ها، کلکسیونرها و همه کسانی که به نحوی با سکه‌های طلا سروکار دارند."
                features={[
                  "دقت بالا در تشخیص اصالت",
                  "سرعت تشخیص کمتر از ۵ ثانیه",
                  "آنالیز چندگانه مغناطیسی",
                  "بدون نیاز به خارج‌کردن سکه از کاور",
                ]}
                imagePlaceholder="PRODUCT IMAGE"
                imageHint="عکس محصول به‌زودی اضافه می‌شود"
                imageBaseSrc="/images/coin-detector"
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
              description="ما فقط محصول نمی‌فروشیم، بلکه راهکار کاملی ارائه می‌دهیم که شامل مشاوره فنی، نصب، آموزش و خدمات پس از فروش است."
            />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
            {[
              {
                icon: <Award className="w-6 h-6" />,
                title: "کیفیت تضمین‌شده",
                desc: "تمام محصولات با استانداردهای روز دنیا و گارانتی ۱۲ ماهه ارائه می‌شوند.",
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
                title: "۱۰ سال خدمات پس از فروش",
                desc: "تیم خدمات پس از فروش ما در طول ۱۰ سال، پاسخگوی سوالات شما و پشتیبان محصولات شماست.",
                color: "cyan",
              },
              {
                icon: <TrendingDown className="w-6 h-6" />,
                title: "صرفه‌جویی واقعی",
                desc: "با محصولات هوشمند فراسیم، مصرف انرژی و هزینه‌های عملیاتی شما به‌طور قابل توجهی کاهش می‌یابد.",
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
                desc: "رضایت مشتریان ما، بزرگ‌ترین سرمایه‌ی هوشمند سازه فراسیم است.",
                color: "purple",
              },
            ].map((f, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="group h-full p-7 rounded-2xl glass border-glow transition-all duration-500 hover:-translate-y-1.5 hover:bg-slate-50">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110 ${
                      f.color === "cyan"
                        ? "bg-cyan-500/15 text-cyan-700 border border-cyan-500/40"
                        : "bg-purple-500/15 text-purple-700 border border-purple-500/40"
                    }`}
                  >
                    {f.icon}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2.5">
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
                <div className="p-6 rounded-2xl glass border-glow text-center transition-all duration-500 hover:-translate-y-1.5 hover:bg-slate-50">
                  <div
                    className={`w-12 h-12 mx-auto rounded-xl flex items-center justify-center mb-4 ${
                      u.color === "cyan"
                        ? "bg-cyan-500/15 text-cyan-700 border border-cyan-500/40"
                        : "bg-purple-500/15 text-purple-700 border border-purple-500/40"
                    }`}
                  >
                    {u.icon}
                  </div>
                  <p className="text-sm font-semibold text-slate-900">{u.label}</p>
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
