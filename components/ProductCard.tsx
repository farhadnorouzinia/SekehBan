import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ReactNode } from "react";
import ProductImage from "./ProductImage";

interface ProductCardProps {
  href: string;
  badge: string;
  badgeColor: "cyan" | "purple";
  icon: ReactNode;
  title: string;
  subtitle?: string;
  description: string;
  features: string[];
  imagePlaceholder: string;
  imageHint: string;
  // مسیر پایه عکس واقعی محصول، مثل "/images/smart-lighting" (اختیاری)
  imageBaseSrc?: string;
}

export default function ProductCard({
  href,
  badge,
  badgeColor,
  icon,
  title,
  subtitle,
  description,
  features,
  imagePlaceholder,
  imageHint,
  imageBaseSrc,
}: ProductCardProps) {
  const isCyan = badgeColor === "cyan";
  return (
    <Link
      href={href}
      className="group relative block overflow-hidden rounded-3xl glass border-glow transition-all duration-500 hover:-translate-y-2"
    >
      {/* Image placeholder area */}
      <div
        className={`relative aspect-[4/3] overflow-hidden ${
          isCyan
            ? "bg-gradient-to-br from-[#0a1a35] via-[#0a1530] to-[#0c0a30]"
            : "bg-gradient-to-br from-[#1a0a35] via-[#1a0a30] to-[#0c0a30]"
        }`}
      >
        <div className="absolute inset-0 grid-bg opacity-30" />
        {/* Animated glow orbs */}
        <div
          className={`absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-50 animate-beam ${
            isCyan ? "bg-cyan-500" : "bg-purple-500"
          }`}
        />
        <div
          className={`absolute -bottom-12 -left-12 w-48 h-48 rounded-full blur-3xl opacity-30 animate-beam ${
            isCyan ? "bg-blue-500" : "bg-pink-500"
          }`}
          style={{ animationDelay: "1.5s" }}
        />

        {/* Image placeholder text */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <div
            className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${
              isCyan
                ? "bg-gradient-to-br from-cyan-400/30 to-blue-500/30 border border-cyan-400/40 shadow-[0_0_40px_-8px_rgba(0,229,255,0.6)]"
                : "bg-gradient-to-br from-purple-400/30 to-pink-500/30 border border-purple-400/40 shadow-[0_0_40px_-8px_rgba(168,85,247,0.6)]"
            }`}
          >
            {icon}
          </div>
          <p className="text-xs text-text-muted tracking-widest">
            {imagePlaceholder}
          </p>
          <p
            className={`text-sm mt-1 font-medium ${
              isCyan ? "text-cyan-300/70" : "text-purple-300/70"
            }`}
          >
            {imageHint}
          </p>
        </div>

        {/* عکس واقعی محصول: اگر در پوشه images باشد، روی جانگهدار نمایش داده می‌شود */}
        {imageBaseSrc && (
          <ProductImage
            baseSrc={imageBaseSrc}
            alt={title}
            fallback={null}
            containerClassName="absolute inset-0"
          />
        )}
      </div>

      {/* Content */}
      <div className="p-7">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold mb-3 ${
            isCyan
              ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30"
              : "bg-purple-500/15 text-purple-300 border border-purple-400/30"
          }`}
        >
          {badge}
        </span>
        <h3 className="text-2xl font-extrabold text-white mb-1">{title}</h3>
        {subtitle && (
          <p
            className={`text-sm font-medium mb-3 ${
              isCyan ? "text-cyan-300/80" : "text-purple-300/80"
            }`}
          >
            {subtitle}
          </p>
        )}
        <p className="text-sm text-text-soft leading-7 mb-5">{description}</p>

        <ul className="space-y-2 mb-6">
          {features.map((f, i) => (
            <li key={i} className="flex items-center gap-2.5 text-sm text-text-soft">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isCyan ? "bg-cyan-400" : "bg-purple-400"
                }`}
              />
              {f}
            </li>
          ))}
        </ul>

        <div
          className={`inline-flex items-center gap-2 text-sm font-bold transition-all group-hover:gap-3 ${
            isCyan ? "text-cyan-300" : "text-purple-300"
          }`}
        >
          مشاهده جزئیات محصول
          <ArrowLeft className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}
