"use client";

import { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { Building2, Home, Layers, Landmark, Store, Hexagon, type LucideIcon } from "lucide-react";
import useMediaQuery from "@/lib/useMediaQuery";

/* -----------------------------------------------------------------------
 * Replace the icon + name pairs below with your actual partner logos.
 * Each item needs: an icon (lucide or swap for <Image>) and a display name.
 * ----------------------------------------------------------------------- */
type Logo = {
  Icon: string | LucideIcon;
  name: string;
};

const LOGOS: Logo[] = [
  { Icon: "/images/parinee-logo.webp", name: "PARINEE PROPERTIES" },
  { Icon: "/images/platinum-logo.png", name: "PLATINUM CORP." },
  { Icon: "/images/icc-logo.png", name: "Island City Centre" },
  { Icon: "/images/shraddha-logo.jpg", name: "SHRADDHA DEVELOPERS" },
  { Icon: "/images/bombay-dyeing-logo.jpg", name: "BOMBAY DYEING" },
  { Icon: "/images/moraj-logo.png", name: "MORAJ GROUP" },
];

export default function LogoMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery("(max-width: 639px)");

  useLayoutEffect(() => {
    if (isMobile || !trackRef.current) return;

    // Duplicate renders 2× so we loop -50% → seamless.
    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 22,
      ease: "none",
      repeat: -1,
    });

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) tween.pause();

    // Pause on hover
    const el = trackRef.current.parentElement!;
    const pause = () => tween.pause();
    const play = () => tween.play();
    el.addEventListener("mouseenter", pause);
    el.addEventListener("mouseleave", play);

    return () => {
      tween.kill();
      el.removeEventListener("mouseenter", pause);
      el.removeEventListener("mouseleave", play);
    };
  }, [isMobile]);

  const LogoItem = ({ Icon, name }: Logo) => (
    <div className="flex shrink-0 items-center gap-3 px-10 sm:px-12">
      {typeof Icon === "string" ? (
        <img src={Icon} alt={`${name} logo`} className="h-14 w-14 object-contain" />
      ) : (
        <Icon className="h-10 w-10 text-neutral-400" strokeWidth={1.2} />
      )}
      <span className="font-display text-base tracking-widest text-neutral-500 sm:text-lg">
        {name}
      </span>
    </div>
  );

  return (
    <section className="w-full overflow-hidden border-y border-neutral-100 bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-6 sm:px-12">
        {/* Mobile: vertical stacked list */}
        {isMobile ? (
          <div className="flex flex-col gap-6">
            <p className="font-sans text-sm leading-snug text-neutral-500">
              Trusted by the world&apos;s fastest growing company
            </p>
            <div className="flex flex-col divide-y divide-neutral-100">
              {LOGOS.map(({ Icon, name }) => (
                <div key={name} className="flex items-center gap-3 py-4">
                  {typeof Icon === "string" ? (
                    <img src={Icon} alt={`${name} logo`} className="h-14 w-14 object-contain" />
                  ) : (
                    <Icon className="h-14 w-14 text-neutral-400" strokeWidth={1.2} />
                  )}
                  <span className="font-display text-base tracking-widest text-neutral-500">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Desktop: infinite horizontal marquee */
          <div className="flex items-center gap-10">
            {/* Left descriptor — stays fixed */}
            <p className="font-sans w-44 shrink-0 text-sm leading-snug text-neutral-500">
              Trusted by the world&apos;s fastest growing company
            </p>

            {/* Divider */}
            <div className="h-10 w-px shrink-0 bg-neutral-200" />

            {/* Scrolling track */}
            <div className="relative flex-1 overflow-hidden">
              {/* Fade edges */}
              <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent" />
              <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent" />

              <div ref={trackRef} className="flex w-max will-change-transform">
                {[0, 1].map((copy) =>
                  LOGOS.map(({ Icon, name }) => (
                    <LogoItem key={`${copy}-${name}`} Icon={Icon} name={name} />
                  ))
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}