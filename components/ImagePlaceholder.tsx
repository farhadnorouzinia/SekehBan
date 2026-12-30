import { ImageOff } from "lucide-react";

interface ImagePlaceholderProps {
  label: string;
  hint?: string;
  variant?: "cyan" | "purple" | "mixed";
  className?: string;
  rounded?: string;
  height?: string;
}

export default function ImagePlaceholder({
  label,
  hint = "عکس محصول به‌زودی اضافه می‌شود",
  variant = "cyan",
  className = "",
  rounded = "rounded-3xl",
  height = "h-72",
}: ImagePlaceholderProps) {
  const bg =
    variant === "cyan"
      ? "from-cyan-50 via-white to-sky-50"
      : variant === "purple"
      ? "from-purple-50 via-white to-fuchsia-50"
      : "from-cyan-50 via-white to-purple-50";

  const orb =
    variant === "cyan"
      ? "bg-cyan-500"
      : variant === "purple"
      ? "bg-purple-500"
      : "bg-gradient-to-r from-cyan-500 to-purple-500";

  const text =
    variant === "cyan"
      ? "text-cyan-700"
      : variant === "purple"
      ? "text-purple-700"
      : "text-cyan-700";

  return (
    <div
      className={`relative ${height} ${rounded} overflow-hidden bg-gradient-to-br ${bg} border border-slate-200 ${className}`}
    >
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div
        className={`absolute -top-12 -right-12 w-48 h-48 rounded-full blur-3xl opacity-40 ${orb} animate-beam`}
      />
      <div
        className={`absolute -bottom-12 -left-12 w-48 h-48 rounded-full blur-3xl opacity-25 ${orb} animate-beam`}
        style={{ animationDelay: "1.5s" }}
      />
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <div className="w-16 h-16 rounded-2xl glass flex items-center justify-center mb-4">
          <ImageOff className="w-7 h-7 text-text-soft" />
        </div>
        <p className="text-sm font-bold text-slate-900 mb-1">{label}</p>
        <p className={`text-xs ${text}`}>{hint}</p>
      </div>
    </div>
  );
}
