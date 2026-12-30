import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "right";
  link?: { href: string; label: string };
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  link,
}: SectionHeadingProps) {
  return (
    <div
      className={`flex flex-col gap-4 ${
        align === "center" ? "items-center text-center" : "items-start text-right"
      }`}
    >
      {eyebrow && (
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-cyan-700 bg-cyan-500/10 border border-cyan-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse-glow" />
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight">
        {title}
      </h2>
      {description && (
        <p
          className={`text-base sm:text-lg text-text-soft leading-8 ${
            align === "center" ? "max-w-2xl" : "max-w-2xl"
          }`}
        >
          {description}
        </p>
      )}
      {link && (
        <Link
          href={link.href}
          className="group inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 hover:text-cyan-600 transition"
        >
          {link.label}
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  );
}
