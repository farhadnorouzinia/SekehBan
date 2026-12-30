import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TelegramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-slate-200 bg-white/70 backdrop-blur-xl">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/logo.png"
                  alt="لوگوی هوشمند سازه فراسیم"
                  className="w-full h-full object-contain p-1.5"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-base font-extrabold text-slate-900">هوشمند سازه فراسیم</span>
                <span className="text-[10px] text-cyan-700 tracking-widest font-medium">
                  HOOSHMAND SAZEH FARASIM
                </span>
              </div>
            </Link>
            <p className="text-sm text-text-soft leading-7">
              هوشمند سازه فراسیم با تمرکز بر فناوری‌های نوین، راهکارهای هوشمند برای خانه،
              کسب‌وکار و نهادهای مالی ارائه می‌دهد. کیفیت، نوآوری و رضایت
              مشتری، رسالت ماست.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-slate-900 font-bold mb-5 text-base">دسترسی سریع</h4>
            <ul className="space-y-3 text-sm">
              {[
                { href: "/", label: "خانه" },
                { href: "/products", label: "محصولات" },
                { href: "/smart-lighting", label: "سیستم روشنایی هوشمند" },
                { href: "/coin-detector", label: "دستگاه تشخیص سکه اصل" },
                { href: "/contact", label: "تماس با ما" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-text-soft hover:text-cyan-700 transition-colors duration-300"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-slate-900 font-bold mb-5 text-base">تماس با ما</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 text-text-soft">
                <span className="w-9 h-9 shrink-0 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
                  <Phone className="w-4 h-4 text-cyan-700" />
                </span>
                <div className="flex flex-col">
                  <span className="text-text-muted text-xs">تلفن تماس</span>
                  <span dir="ltr" className="text-text-soft">
                    ۰۲۱-۲۲۸۷۷۹۷۰
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3 text-text-soft">
                <span className="w-9 h-9 shrink-0 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
                  <Mail className="w-4 h-4 text-purple-700" />
                </span>
                <div className="flex flex-col">
                  <span className="text-text-muted text-xs">ایمیل</span>
                  <span dir="ltr" className="text-text-soft">
                    info@hsf-co.ir
                  </span>
                </div>
              </li>
              <li className="flex items-start gap-3 text-text-soft">
                <span className="w-9 h-9 shrink-0 rounded-lg bg-pink-500/10 border border-pink-400/20 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-pink-700" />
                </span>
                <div className="flex flex-col">
                  <span className="text-text-muted text-xs">آدرس</span>
                  <span className="text-text-soft leading-6">
                    تهران، خیابان شریعتی، بالاتر از سیدخندان، خیابان خواجه عبدالله انصاری، پلاک ۱۷۴، بلوک ۲، واحد ۱۴
                  </span>
                </div>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-slate-900 font-bold mb-5 text-base">هوشمند سازه فراسیم</h4>
            <p className="text-sm text-text-soft mb-5 leading-7">
              برای دریافت آخرین اخبار محصولات و اطلاعات بیشتر، با ما در تماس
              باشید یا از شبکه‌های اجتماعی ما دیدن کنید.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-text-soft hover:text-cyan-700 hover:border-cyan-500/50 transition"
                aria-label="اینستاگرام"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-text-soft hover:text-cyan-700 hover:border-cyan-500/50 transition"
                aria-label="لینکدین"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl glass flex items-center justify-center text-text-soft hover:text-cyan-700 hover:border-cyan-500/50 transition"
                aria-label="تلگرام"
              >
                <TelegramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-text-muted">
          <p>
            © ۱۴۰۴ تمامی حقوق برای شرکت هوشمند سازه فراسیم محفوظ است.
          </p>
          <p className="flex items-center gap-2">
            طراحی و توسعه با
            <span className="text-pink-600">♥</span>
            توسط تیم هوشمند سازه فراسیم
          </p>
        </div>
      </div>
    </footer>
  );
}
