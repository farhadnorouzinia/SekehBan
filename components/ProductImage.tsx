"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

// پسوندهایی که به ترتیب امتحان می‌شوند
const EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

interface ProductImageProps {
  // مسیر پایه عکس بدون پسوند، مثل "/images/smart-lighting"
  baseSrc: string;
  alt: string;
  // چیزی که در نبود عکس نمایش داده می‌شود (جانگهدار)
  fallback: ReactNode;
  // کلاس کادر عکس (ارتفاع، گردی گوشه‌ها و ...)
  containerClassName?: string;
}

export default function ProductImage({
  baseSrc,
  alt,
  fallback,
  containerClassName = "relative h-64 sm:h-72 overflow-hidden",
}: ProductImageProps) {
  const [index, setIndex] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);

  // اگر فایل وجود نداشته باشد، سراغ پسوند بعدی می‌رویم
  const fail = () => setIndex((i) => i + 1);

  // حالتی که خطا قبل از اجرای جاوااسکریپت رخ داده باشد
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      fail();
    }
  });

  if (index >= EXTENSIONS.length) {
    return <>{fallback}</>;
  }

  return (
    <div className={containerClassName}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={`${baseSrc}.${EXTENSIONS[index]}`}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        onError={fail}
      />
    </div>
  );
}
