import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
} from "lucide-react";
import Reveal from "@/components/Reveal";

export const metadata = {
  title: "تماس با ما | هوشمند سازه فراسیم",
  description:
    "راه‌های ارتباطی با هوشمند سازه فراسیم: تلفن، ایمیل و آدرس دفتر شرکت در تهران.",
};

export default function ContactPage() {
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
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold text-cyan-700 bg-cyan-500/10 border border-cyan-500/40 mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              تماس با ما
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 leading-[1.15] mb-6">
              <span className="text-gradient">منتظر شنیدن</span>
              <br />
              صدای شما هستیم
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto">
              برای دریافت اطلاعات درباره محصولات، پاسخ به سوالات یا همکاری، از
              راه‌های ارتباطی زیر با ما در تماس باشید. کارشناسان ما در ساعات
              کاری پاسخگوی شما هستند.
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
                      ? "bg-cyan-500/15 text-cyan-700 border border-cyan-500/40"
                      : "bg-purple-500/15 text-purple-700 border border-purple-500/40"
                  }`}
                >
                  {c.icon}
                </div>
                <h3 className="text-sm font-bold text-slate-900 mb-1">{c.title}</h3>
                <p
                  className="text-sm font-semibold mb-1"
                  dir={c.title === "ایمیل" || c.title === "تلفن تماس" ? "ltr" : "rtl"}
                >
                  <span
                    className={
                      c.color === "cyan" ? "text-cyan-600" : "text-purple-600"
                    }
                  >
                    {c.value}
                  </span>
                </p>
                <p className="text-xs text-text-muted leading-5">{c.note}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Quick contact + working hours */}
      <section className="relative py-16 px-5 sm:px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          <Reveal>
            <div className="rounded-3xl glass border-glow p-7 h-full">
              <h3 className="text-lg font-bold text-slate-900 mb-5">
                راه‌های ارتباطی سریع
              </h3>
              <div className="space-y-3">
                <a
                  href="tel:+982122877970"
                  className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition"
                >
                  <span className="w-10 h-10 rounded-lg bg-cyan-500/15 text-cyan-700 border border-cyan-500/40 flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs text-text-muted">تماس تلفنی</div>
                    <div dir="ltr" className="text-sm font-semibold text-slate-900 text-right">
                      ۰۲۱-۲۲۸۷۷۹۷۰
                    </div>
                  </div>
                </a>
                <a
                  href="mailto:info@hsf-co.ir"
                  className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-purple-500/50 hover:bg-purple-500/5 transition"
                >
                  <span className="w-10 h-10 rounded-lg bg-purple-500/15 text-purple-700 border border-purple-500/40 flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs text-text-muted">ایمیل</div>
                    <div dir="ltr" className="text-sm font-semibold text-slate-900 text-right">
                      info@hsf-co.ir
                    </div>
                  </div>
                </a>
                <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <span className="w-10 h-10 shrink-0 rounded-lg bg-pink-500/15 text-pink-700 border border-pink-400/30 flex items-center justify-center">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <div className="text-xs text-text-muted mb-1">آدرس دفتر</div>
                    <div className="text-sm font-semibold text-slate-900 leading-6">
                      تهران، خیابان شریعتی، بالاتر از سیدخندان، خیابان خواجه
                      عبدالله انصاری، پلاک ۱۷۴، بلوک ۲، واحد ۱۴
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl glass border-glow p-7 h-full">
              <h3 className="text-lg font-bold text-slate-900 mb-4">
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
                    className="flex items-center justify-between gap-3 pb-2.5 border-b border-slate-200 last:border-0 last:pb-0"
                  >
                    <span className="text-text-soft">{s.day}</span>
                    <span
                      className={`font-semibold ${
                        s.time === "تعطیل"
                          ? "text-pink-600"
                          : "text-cyan-700"
                      }`}
                    >
                      {s.time}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 rounded-xl bg-cyan-500/5 border border-cyan-500/30">
                <p className="text-xs text-text-soft leading-6">
                  برای دریافت اطلاعات درباره محصولات HSF لایت و سکه بان، در
                  ساعات کاری با ما تماس بگیرید یا از صفحه محصولات دیدن کنید.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
