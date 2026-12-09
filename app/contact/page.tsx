"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Clock,
  Sparkles,
  CheckCircle2,
  Lightbulb,
  Coins,
  User,
  MessageSquare,
} from "lucide-react";
import Reveal from "@/components/Reveal";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    product: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission - replace with real API call
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", phone: "", email: "", product: "", message: "" });
    }, 5000);
  };

  const update = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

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
              تماس با ما
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.15] mb-6">
              <span className="text-gradient">منتظر شنیدن</span>
              <br />
              صدای شما هستیم
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto">
              سوالی دارید؟ می‌خواهید دمو ببینید؟ نیاز به مشاوره دارید؟ فرم زیر
              را پر کنید یا از راه‌های ارتباطی مستقیم استفاده کنید. کارشناسان ما
              در کوتاه‌ترین زمان پاسخگوی شما خواهند بود.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="relative py-8 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              icon: <Phone className="w-5 h-5" />,
              title: "تلفن تماس",
              value: "۰۲۱-۲۲۸۷۷۹۷۰",
              note: "شنبه تا پنجشنبه، ۹ تا ۱۸",
              color: "cyan",
            },
            {
              icon: <Mail className="w-5 h-5" />,
              title: "ایمیل",
              value: "info@hsf-co.ir",
              note: "پاسخ در کمتر از ۲۴ ساعت",
              color: "purple",
            },
            {
              icon: <MapPin className="w-5 h-5" />,
              title: "آدرس",
              value: "تهران، خیابان شریعتی",
              note: "بالاتر از سیدخندان، خواجه عبدالله انصاری، پلاک ۱۷۴، بلوک ۲، واحد ۱۴",
              color: "cyan",
            },
            {
              icon: <Clock className="w-5 h-5" />,
              title: "ساعات کاری",
              value: "۹ صبح تا ۶ عصر",
              note: "شنبه تا پنجشنبه",
              color: "purple",
            },
          ].map((c, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className="glass rounded-2xl p-6 border-glow h-full">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${
                    c.color === "cyan"
                      ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30"
                      : "bg-purple-500/15 text-purple-300 border border-purple-400/30"
                  }`}
                >
                  {c.icon}
                </div>
                <h3 className="text-sm font-bold text-white mb-1">{c.title}</h3>
                <p
                  className="text-sm font-semibold mb-1"
                  dir={c.title === "ایمیل" || c.title === "تلفن تماس" ? "ltr" : "rtl"}
                >
                  <span
                    className={
                      c.color === "cyan" ? "text-cyan-200" : "text-purple-200"
                    }
                  >
                    {c.value}
                  </span>
                </p>
                <p className="text-xs text-text-muted">{c.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form + sidebar */}
      <section className="relative py-16 sm:py-20 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8">
            {/* Form */}
            <Reveal className="lg:col-span-3">
              <div className="rounded-3xl glass-strong border-glow p-7 sm:p-9">
                <h2 className="text-2xl font-extrabold text-white mb-2">
                  فرم تماس
                </h2>
                <p className="text-sm text-text-soft mb-7">
                  فیلدهای زیر را تکمیل کنید و ما در کوتاه‌ترین زمان با شما تماس
                  می‌گیریم.
                </p>

                {submitted ? (
                  <div className="rounded-2xl bg-green-500/10 border border-green-400/30 p-8 text-center">
                    <div className="w-16 h-16 mx-auto rounded-2xl bg-green-500/15 border border-green-400/40 flex items-center justify-center mb-4">
                      <CheckCircle2 className="w-8 h-8 text-green-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      پیام شما با موفقیت ارسال شد!
                    </h3>
                    <p className="text-sm text-text-soft leading-7">
                      کارشناسان ما در اولین فرصت با شما تماس خواهند گرفت. از
                      صبر شما سپاسگزاریم.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-semibold text-text-soft mb-2">
                        نام و نام خانوادگی <span className="text-pink-400">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => update("name", e.target.value)}
                          placeholder="مثلاً: علی رضایی"
                          className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#0c1124] border border-[#25305e] text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 transition"
                        />
                      </div>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm font-semibold text-text-soft mb-2">
                        شماره تماس <span className="text-pink-400">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                          type="tel"
                          required
                          dir="ltr"
                          value={form.phone}
                          onChange={(e) => update("phone", e.target.value)}
                          placeholder="09123456789"
                          className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#0c1124] border border-[#25305e] text-sm text-white placeholder:text-text-muted text-right focus:outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 transition"
                        />
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold text-text-soft mb-2">
                        ایمیل (اختیاری)
                      </label>
                      <div className="relative">
                        <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                        <input
                          type="email"
                          dir="ltr"
                          value={form.email}
                          onChange={(e) => update("email", e.target.value)}
                          placeholder="your@email.com"
                          className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#0c1124] border border-[#25305e] text-sm text-white placeholder:text-text-muted text-right focus:outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 transition"
                        />
                      </div>
                    </div>

                    {/* Product of interest */}
                    <div>
                      <label className="block text-sm font-semibold text-text-soft mb-2">
                        محصول مورد علاقه
                      </label>
                      <div className="grid sm:grid-cols-2 gap-3">
                        <label
                          className={`relative cursor-pointer rounded-xl border p-4 transition-all ${
                            form.product === "light"
                              ? "bg-cyan-500/15 border-cyan-400/50"
                              : "bg-[#0c1124] border-[#25305e] hover:border-cyan-400/30"
                          }`}
                        >
                          <input
                            type="radio"
                            name="product"
                            value="light"
                            checked={form.product === "light"}
                            onChange={(e) => update("product", e.target.value)}
                            className="sr-only"
                          />
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 flex items-center justify-center">
                              <Lightbulb className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-white">
                                HSF لایت
                              </div>
                              <div className="text-[11px] text-text-muted">
                                روشنایی هوشمند
                              </div>
                            </div>
                          </div>
                        </label>
                        <label
                          className={`relative cursor-pointer rounded-xl border p-4 transition-all ${
                            form.product === "coin"
                              ? "bg-purple-500/15 border-purple-400/50"
                              : "bg-[#0c1124] border-[#25305e] hover:border-purple-400/30"
                          }`}
                        >
                          <input
                            type="radio"
                            name="product"
                            value="coin"
                            checked={form.product === "coin"}
                            onChange={(e) => update("product", e.target.value)}
                            className="sr-only"
                          />
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-300 border border-purple-400/30 flex items-center justify-center">
                              <Coins className="w-5 h-5" />
                            </div>
                            <div>
                              <div className="text-sm font-bold text-white">
                                HSF کوین‌چک
                              </div>
                              <div className="text-[11px] text-text-muted">
                                تشخیص سکه تقلبی
                              </div>
                            </div>
                          </div>
                        </label>
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-sm font-semibold text-text-soft mb-2">
                        پیام شما <span className="text-pink-400">*</span>
                      </label>
                      <div className="relative">
                        <MessageSquare className="absolute right-3 top-4 w-4 h-4 text-text-muted" />
                        <textarea
                          required
                          rows={5}
                          value={form.message}
                          onChange={(e) => update("message", e.target.value)}
                          placeholder="درخواست، سوال یا توضیحات خود را اینجا بنویسید..."
                          className="w-full pr-10 pl-4 py-3 rounded-xl bg-[#0c1124] border border-[#25305e] text-sm text-white placeholder:text-text-muted focus:outline-none focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 transition resize-none"
                        />
                      </div>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      className="btn-glow w-full inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white"
                    >
                      <Send className="w-4 h-4" />
                      ارسال پیام
                    </button>

                    <p className="text-xs text-text-muted text-center leading-6">
                      با ارسال این فرم، موافقت می‌کنید که کارشناسان هوشمند سازه فراسیم برای
                      پاسخگویی با شما تماس بگیرند. اطلاعات شما نزد ما محفوظ
                      می‌ماند.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-6">
              <Reveal delay={0.1}>
                <div className="rounded-3xl glass border-glow p-7">
                  <h3 className="text-lg font-bold text-white mb-4">
                    راه‌های ارتباطی سریع
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="tel:+982122877970"
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-[#25305e] hover:border-cyan-400/40 hover:bg-cyan-500/5 transition"
                    >
                      <span className="w-10 h-10 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-400/30 flex items-center justify-center">
                        <Phone className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-xs text-text-muted">تماس تلفنی</div>
                        <div dir="ltr" className="text-sm font-semibold text-white text-right">
                          ۰۲۱-۲۲۸۷۷۹۷۰
                        </div>
                      </div>
                    </a>
                    <a
                      href="mailto:info@hsf-co.ir"
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-[#25305e] hover:border-purple-400/40 hover:bg-purple-500/5 transition"
                    >
                      <span className="w-10 h-10 rounded-lg bg-purple-500/15 text-purple-300 border border-purple-400/30 flex items-center justify-center">
                        <Mail className="w-4 h-4" />
                      </span>
                      <div>
                        <div className="text-xs text-text-muted">ایمیل</div>
                        <div dir="ltr" className="text-sm font-semibold text-white text-right">
                          info@hsf-co.ir
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="rounded-3xl glass border-glow p-7">
                  <h3 className="text-lg font-bold text-white mb-4">
                    ساعات کاری
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {[
                      { day: "شنبه تا چهارشنبه", time: "۹:۰۰ - ۱۸:۰۰" },
                      { day: "پنجشنبه", time: "۹:۰۰ - ۱۳:۰۰" },
                      { day: "جمعه", time: "تعطیل" },
                    ].map((s, i) => (
                      <li
                        key={i}
                        className="flex items-center justify-between gap-3 pb-2.5 border-b border-[#25305e] last:border-0 last:pb-0"
                      >
                        <span className="text-text-soft">{s.day}</span>
                        <span
                          className={`font-semibold ${
                            s.time === "تعطیل"
                              ? "text-pink-400"
                              : "text-cyan-300"
                          }`}
                        >
                          {s.time}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.3}>
                <div className="rounded-3xl glass-strong border-glow p-7">
                  <div className="flex items-center gap-3 mb-3">
                    <Sparkles className="w-5 h-5 text-cyan-300" />
                    <h3 className="text-lg font-bold text-white">
                      مشاوره رایگان
                    </h3>
                  </div>
                  <p className="text-sm text-text-soft leading-7">
                    اولین جلسه مشاوره با کارشناسان ما کاملاً رایگان است. کافی
                    است فرم را پر کنید یا با ما تماس بگیرید تا بهترین راهکار را
                    برای شما پیشنهاد دهیم.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
