"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import gsap from "gsap";

const LABEL = "LUXURY GRAND RESIDENCE. ";

export default function LuxuryBanner() {
  const trackRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!trackRef.current) return;

    // Track is rendered twice back-to-back; looping -50% on the X axis
    // creates a seamless infinite marquee with no visible reset/jump.
    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 18,
      ease: "none",
      repeat: -1,
    });

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) tween.pause();

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <section className="relative isolate h-[80vh] min-h-[480px] w-full overflow-hidden">
      {/* Static background image — no scroll/zoom animation on this */}
      <Image
        src="/images/skyline-mumbai-2.jpg"
        alt="Aerial view of a luxury grand residence at dusk"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Bottom gradient so the white marquee text stays legible */}
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

      {/* Auto-scrolling headline, deliberately cropped by the section edge */}
      <div className="absolute inset-x-0 bottom-[-0.18em] overflow-hidden">
        <div ref={trackRef} className="flex w-max whitespace-nowrap will-change-transform">
          {[0, 1].map((copy) => (
            <span
              key={copy}
              aria-hidden={copy === 1}
              className="font-display block pr-12 text-[16vw] leading-none text-white/90 sm:text-[12vw] lg:text-[9vw]"
            >
              {LABEL}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}