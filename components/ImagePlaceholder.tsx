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
      ? "from-[#0a1a35] via-[#0a1530] to-[#0c0a30]"
      : variant === "purple"
      ? "from-[#1a0a35] via-[#1a0a30] to-[#0c0a30]"
      : "from-[#0a1a35] via-[#0c0a30] to-[#1a0a35]";

  const orb =
    variant === "cyan"
      ? "bg-cyan-500"
      : variant === "purple"
      ? "bg-purple-500"
      : "bg-gradient-to-r from-cyan-500 to-purple-500";

  const text =
    variant === "cyan"
      ? "text-cyan-300/70"
      : variant === "purple"
      ? "text-purple-300/70"
      : "text-cyan-300/70";

  return (
    <div
      className={`relative ${height} ${rounded} overflow-hidden bg-gradient-to-br ${bg} border border-[#25305e] ${className}`}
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
        <p className="text-sm font-bold text-white mb-1">{label}</p>
        <p className={`text-xs ${text}`}>{hint}</p>
      </div>
    </div>
  );
}
