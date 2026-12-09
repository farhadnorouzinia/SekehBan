import Link from "next/link";
import { ArrowLeft, PhoneCall } from "lucide-react";

interface CTASectionProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTASection({
  title = "آماده‌اید دنیای هوشمند را تجربه کنید؟",
  description = "همین حالا با کارشناسان هوشمند سازه فراسیم تماس بگیرید و مشاوره رایگان دریافت کنید. ما بهترین راهکار را برای نیاز شما پیشنهاد می‌دهیم.",
  primaryLabel = "درخواست مشاوره رایگان",
  primaryHref = "/contact",
  secondaryLabel = "مشاهده محصولات",
  secondaryHref = "/#products",
}: CTASectionProps) {
  return (
    <section className="relative py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] glass-strong border-glow px-6 sm:px-12 py-14 sm:py-20 text-center">
          <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />
          <div className="absolute -top-24 right-1/4 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl animate-beam" />
          <div
            className="absolute -bottom-24 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-beam"
            style={{ animationDelay: "2s" }}
          />

          <div className="relative">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-400/20 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
              منتظر تماس شما هستیم
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-5">
              {title}
            </h2>
            <p className="text-base sm:text-lg text-text-soft leading-8 max-w-2xl mx-auto mb-9">
              {description}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={primaryHref}
                className="btn-glow inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white w-full sm:w-auto justify-center"
              >
                <PhoneCall className="w-4 h-4" />
                {primaryLabel}
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold text-white glass border-glow hover:bg-white/5 transition w-full sm:w-auto justify-center"
              >
                {secondaryLabel}
                <ArrowLeft className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
