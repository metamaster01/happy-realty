"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import useMediaQuery from "@/lib/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────────────────────────────────────
 * HERO SECTION
 *
 * Desktop animation (GSAP ScrollTrigger, scrub):
 *   The section pins for ~150vh of scroll travel.
 *   A GSAP timeline simultaneously:
 *     1. Expands the media frame from ~42% width → 100% width (and height)
 *     2. Slides the top headline upward out of view
 *     3. Slides the bottom headline downward out of view
 *   This replicates the x-axis.framer.website reference exactly.
 *   No sticky feeling — it's purely scrub-driven, so it follows the finger/wheel.
 *
 * Mobile (≤767px):
 *   Simple stacked layout — top text / autoplay video / bottom text.
 *   No scroll animation (pinning on touch is janky).
 * ─────────────────────────────────────────────────────────────────────────────*/

export default function HeroSection() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  return isMobile ? <HeroMobile /> : <HeroDesktop />;
}

/* ─── Desktop ──────────────────────────────────────────────────────────────── */
function HeroDesktop() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const botRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: "+=140%",           // scroll distance that drives the animation
          scrub: 1.4,              // lag = buttery, not instant
          pin: true,
          anticipatePin: 1,
        },
      });

      // Phase 1: Expand the media frame to full bleed
      tl.to(
        mediaRef.current,
        {
          width: "100%",
          height: "100%",
          borderRadius: 0,
          duration: 1,
          ease: "power2.inOut",
        },
        0
      );

      // Phase 2 (simultaneous): push headlines out of frame
      tl.to(
        topRef.current,
        { yPercent: -120, opacity: 0, duration: 0.85, ease: "power2.in" },
        0
      );
      tl.to(
        botRef.current,
        { yPercent: 120, opacity: 0, duration: 0.85, ease: "power2.in" },
        0
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    /* Outer wrapper: sets the background and acts as the pin target */
    <div ref={wrapRef} className="relative h-screen w-full overflow-hidden bg-[#7A1500]">

      {/* ── Top headline ─────────────────────────────────────────────── */}
      <div
        ref={topRef}
        className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-end justify-center pb-2"
        style={{ height: "46%" }}
      >
        <h1 className="font-display w-full text-center text-[13.5vw] leading-[0.88] tracking-tight text-[#F2E4C8]">
          LUXURY LIVING.
        </h1>
      </div>

      {/* ── Media frame — starts centred, ~42% wide, expands to full ── */}
      <div
        ref={mediaRef}
        className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
        style={{
          width: "42%",
          height: "46%",
          borderRadius: "16px",
        }}
      >
        {/* Swap the <Image> for a <video> if you have a clip — see comment below */}
        <Image
          src="/images/hero-property.png"
          alt="A sleek contemporary residential property"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/*
         * VIDEO VERSION — drop in instead of the Image above:
         * <video
         *   autoPlay muted loop playsInline
         *   className="h-full w-full object-cover"
         * >
         *   <source src="/videos/hero.mp4" type="video/mp4" />
         * </video>
         */}
      </div>

      {/* ── Bottom headline ──────────────────────────────────────────── */}
      <div
        ref={botRef}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-start justify-center pt-2"
        style={{ height: "46%" }}
      >
        <h1 className="font-display w-full text-center text-[13.5vw] leading-[0.88] tracking-tight text-[#F2E4C8]">
          SMART INVESTMENTS.
        </h1>
      </div>

      {/* Subtle vignette so text pops over the expanded image at scroll end */}
      <div className="pointer-events-none absolute inset-0 z-[15] bg-gradient-to-b from-[#7A1500]/30 via-transparent to-[#7A1500]/30 opacity-0" id="hero-vignette" />
    </div>
  );
}

/* ─── Mobile ───────────────────────────────────────────────────────────────── */
function HeroMobile() {
  return (
    <section className="flex min-h-screen w-full flex-col bg-[#7A1500] pt-16">

      {/* Top headline */}
      <div className="flex flex-1 items-end justify-center px-4 pb-3">
        <h1 className="font-display text-center text-[16vw] leading-[0.88] tracking-tight text-[#F2E4C8]">
          LUXURY<br />LIVING.
        </h1>
      </div>

      {/* Media — autoplay, no animation */}
      <div className="mx-4 overflow-hidden rounded-2xl">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src="/images/hero-property.jpg"
            alt="A sleek contemporary residential property"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/*
           * VIDEO VERSION:
           * <video autoPlay muted loop playsInline className="h-full w-full object-cover">
           *   <source src="/videos/hero.mp4" type="video/mp4" />
           * </video>
           */}
        </div>
      </div>

      {/* Bottom headline */}
      <div className="flex flex-1 items-start justify-center px-4 pt-3">
        <h1 className="font-display text-center text-[14vw] leading-[0.88] tracking-tight text-[#F2E4C8]">
          SMART<br />INVESTMENTS.
        </h1>
      </div>

      {/* Small scroll hint */}
      <div className="pb-8 text-center">
        <span className="font-sans text-[11px] tracking-[0.2em] text-[#F2E4C8]/50 uppercase">
          Scroll to explore
        </span>
      </div>
    </section>
  );
}