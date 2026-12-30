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
        className={`relative aspect-[5/4] overflow-hidden ${
          isCyan
            ? "bg-gradient-to-br from-cyan-50 via-white to-sky-50"
            : "bg-gradient-to-br from-purple-50 via-white to-fuchsia-50"
        }`}
      >
        <div className="absolute inset-0 grid-bg opacity-30" />
        {/* Animated glow orbs */}
        <div
          className={`absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-25 animate-beam ${
            isCyan ? "bg-cyan-500" : "bg-purple-500"
          }`}
        />
        <div
          className={`absolute -bottom-12 -left-12 w-48 h-48 rounded-full blur-3xl opacity-20 animate-beam ${
            isCyan ? "bg-blue-500" : "bg-pink-500"
          }`}
          style={{ animationDelay: "1.5s" }}
        />

        {/* Image placeholder text */}
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <div
            className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-4 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${
              isCyan
                ? "bg-gradient-to-br from-cyan-400/30 to-blue-500/30 border border-cyan-500/40 shadow-[0_12px_36px_-10px_rgba(8,145,178,0.45)]"
                : "bg-gradient-to-br from-purple-400/30 to-pink-500/30 border border-purple-500/40 shadow-[0_12px_36px_-10px_rgba(124,58,237,0.45)]"
            }`}
          >
            {icon}
          </div>
          <p className="text-xs text-text-muted tracking-widest">
            {imagePlaceholder}
          </p>
          <p
            className={`text-sm mt-1 font-medium ${
              isCyan ? "text-cyan-700" : "text-purple-700"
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
              ? "bg-cyan-500/15 text-cyan-700 border border-cyan-500/40"
              : "bg-purple-500/15 text-purple-700 border border-purple-500/40"
          }`}
        >
          {badge}
        </span>
        <h3 className="text-2xl font-extrabold text-slate-900 mb-1">{title}</h3>
        {subtitle && (
          <p
            className={`text-sm font-medium mb-3 ${
              isCyan ? "text-cyan-700" : "text-purple-700"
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
            isCyan ? "text-cyan-700" : "text-purple-700"
          }`}
        >
          مشاهده جزئیات محصول
          <ArrowLeft className="w-4 h-4" />
        </div>
      </div>
    </Link>
  );
}
