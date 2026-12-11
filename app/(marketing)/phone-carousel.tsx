"use client";

import { useEffect, useState } from "react";

const screens = [
  { src: "/marketing/ios-2011.webp", alt: "Protato on iPhone: adding a device, text or shape from the timeline." },
  { src: "/marketing/ios-2016.webp", alt: "Protato on iPhone: a headline on a 3D device with its layer timeline." },
  { src: "/marketing/ios-2025.webp", alt: "Protato on iPhone: a warm mesh gradient background behind the device." },
  { src: "/marketing/ios-2031.webp", alt: "Protato on iPhone: setting an entrance transition for a layer." },
];

export function PhoneCarousel({ interval = 3500 }: { interval?: number }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % screens.length), interval);
    return () => clearInterval(t);
  }, [interval]);

  return (
    <div className="relative mx-auto mt-8 aspect-[1080/1920] w-[min(100%,calc(78vh*1080/1920),472px)] drop-shadow-[0_40px_60px_rgba(0,0,0,0.6)] md:mt-14">
      <div className="absolute inset-x-[11.4%] inset-y-[2.8%] overflow-hidden rounded-[12%/5.5%] bg-black">
        {screens.map((s, n) => (
          <img
            key={s.src}
            src={s.src}
            alt={n === i ? s.alt : ""}
            aria-hidden={n !== i}
            width={720}
            height={1565}
            loading={n === 0 ? "eager" : "lazy"}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      <img
        src="/marketing/iphone-frame.webp"
        alt=""
        aria-hidden="true"
        width={1080}
        height={1920}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />
      <div className="absolute -bottom-8 left-1/2 flex -translate-x-1/2 gap-2" aria-hidden="true">
        {screens.map((s, n) => (
          <span key={s.src} className={`h-1.5 rounded-full transition-all ${n === i ? "w-5 bg-[#a78bfa]" : "w-1.5 bg-white/25"}`} />
        ))}
      </div>
    </div>
  );
}
