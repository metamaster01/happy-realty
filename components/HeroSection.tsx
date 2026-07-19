// "use client";

// import { useRef, useLayoutEffect } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import useMediaQuery from "@/lib/useMediaQuery";

// gsap.registerPlugin(ScrollTrigger);

// /* ─────────────────────────────────────────────────────────────────────────────
//  * HERO SECTION
//  *
//  * Desktop animation (GSAP ScrollTrigger, scrub):
//  *   The section pins for ~150vh of scroll travel.
//  *   A GSAP timeline simultaneously:
//  *     1. Expands the media frame from ~42% width → 100% width (and height)
//  *     2. Slides the top headline upward out of view
//  *     3. Slides the bottom headline downward out of view
//  *   This replicates the x-axis.framer.website reference exactly.
//  *   No sticky feeling — it's purely scrub-driven, so it follows the finger/wheel.
//  *
//  * Mobile (≤767px):
//  *   Simple stacked layout — top text / autoplay video / bottom text.
//  *   No scroll animation (pinning on touch is janky).
//  * ─────────────────────────────────────────────────────────────────────────────*/

// export default function HeroSection() {
//   const isMobile = useMediaQuery("(max-width: 767px)");
//   return isMobile ? <HeroMobile /> : <HeroDesktop />;
// }

// /* ─── Desktop ──────────────────────────────────────────────────────────────── */
// function HeroDesktop() {
//   const wrapRef = useRef<HTMLDivElement>(null);
//   const topRef = useRef<HTMLDivElement>(null);
//   const botRef = useRef<HTMLDivElement>(null);
//   const mediaRef = useRef<HTMLDivElement>(null);

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: wrapRef.current,
//           start: "top top",
//           end: "+=140%",           // scroll distance that drives the animation
//           scrub: 1.4,              // lag = buttery, not instant
//           pin: true,
//           anticipatePin: 1,
//         },
//       });

//       // Phase 1: Expand the media frame to full bleed
//       tl.to(
//         mediaRef.current,
//         {
//           width: "100%",
//           height: "100%",
//           borderRadius: 0,
//           duration: 1,
//           ease: "power2.inOut",
//         },
//         0
//       );

//       // Phase 2 (simultaneous): push headlines out of frame
//       tl.to(
//         topRef.current,
//         { yPercent: -120, opacity: 0, duration: 0.85, ease: "power2.in" },
//         0
//       );
//       tl.to(
//         botRef.current,
//         { yPercent: 120, opacity: 0, duration: 0.85, ease: "power2.in" },
//         0
//       );
//     }, wrapRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     /* Outer wrapper: sets the background and acts as the pin target */
//     <div ref={wrapRef} className="relative h-screen w-full overflow-hidden bg-[#132f51]">

//       {/* ── Top headline ─────────────────────────────────────────────── */}
//       <div
//         ref={topRef}
//         className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-end justify-center pb-2"
//         style={{ height: "46%" }}
//       >
//         <h1 className="font-display w-full text-center text-[13.5vw] leading-[0.88] tracking-tight text-[#F2E4C8]">
//           LUXURY LIVING.
//         </h1>
//       </div>

//       {/* ── Media frame — starts centred, ~42% wide, expands to full ── */}
//       <div
//         ref={mediaRef}
//         className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 overflow-hidden"
//         style={{
//           width: "42%",
//           height: "46%",
//           borderRadius: "16px",
//         }}
//       >
//         {/* Swap the <Image> for a <video> if you have a clip — see comment below */}
//         <Image
//           src="/images/footer-4.png"
//           alt="A sleek contemporary residential property"
//           fill
//           priority
//           sizes="100vw"
//           className="object-cover"
//         />
//         {/*
//          * VIDEO VERSION — drop in instead of the Image above:
//          * <video
//          *   autoPlay muted loop playsInline
//          *   className="h-full w-full object-cover"
//          * >
//          *   <source src="/videos/hero.mp4" type="video/mp4" />
//          * </video>
//          */}
//       </div>

//       {/* ── Bottom headline ──────────────────────────────────────────── */}
//       <div
//         ref={botRef}
//         className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-start justify-center pt-2"
//         style={{ height: "46%" }}
//       >
//         <h1 className="font-display w-full text-center text-[13.5vw] leading-[0.88] tracking-tight text-[#F2E4C8]">
//           SMART INVESTMENTS.
//         </h1>
//       </div>

//       {/* Subtle vignette so text pops over the expanded image at scroll end */}
//       <div className="pointer-events-none absolute inset-0 z-[15] bg-gradient-to-b from-[#7A1500]/30 via-transparent to-[#7A1500]/30 opacity-0" id="hero-vignette" />
//     </div>
//   );
// }

// /* ─── Mobile ───────────────────────────────────────────────────────────────── */
// function HeroMobile() {
//   return (
//     <section className="flex min-h-screen w-full flex-col bg-[#7A1500] pt-16">

//       {/* Top headline */}
//       <div className="flex flex-1 items-end justify-center px-4 pb-3">
//         <h1 className="font-display text-center text-[16vw] leading-[0.88] tracking-tight text-[#F2E4C8]">
//           LUXURY<br />LIVING.
//         </h1>
//       </div>

//       {/* Media — autoplay, no animation */}
//       <div className="mx-4 overflow-hidden rounded-2xl">
//         <div className="relative aspect-[4/3] w-full">
//           <Image
//             src="/images/hero-property.png"
//             alt="A sleek contemporary residential property"
//             fill
//             priority
//             sizes="100vw"
//             className="object-cover"
//           />
//           {/*
//            * VIDEO VERSION:
//            * <video autoPlay muted loop playsInline className="h-full w-full object-cover">
//            *   <source src="/videos/hero.mp4" type="video/mp4" />
//            * </video>
//            */}
//         </div>
//       </div>

//       {/* Bottom headline */}
//       <div className="flex flex-1 items-start justify-center px-4 pt-3">
//         <h1 className="font-display text-center text-[14vw] leading-[0.88] tracking-tight text-[#F2E4C8]">
//           SMART<br />INVESTMENTS.
//         </h1>
//       </div>

//       {/* Small scroll hint */}
//       <div className="pb-8 text-center">
//         <span className="font-sans text-[11px] tracking-[0.2em] text-[#F2E4C8]/50 uppercase">
//           Scroll to explore
//         </span>
//       </div>
//     </section>
//   );
// }






"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { ArrowUpRight, Sparkle } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/* -----------------------------------------------------------------------
 * HeroSection
 * -----------------------------------------------------------------------
 * Layout notes:
 * - Full-bleed width: the inner container caps at 1680px instead of the
 *   old 6xl (1152px), with padding that scales up at each breakpoint, so
 *   this reads as a proper wide hero rather than a boxed-in content block.
 * - `NAVBAR_OFFSET` reserves clearance under a fixed/sticky navbar. If
 *   your <Navbar /> is a fixed element, set its real height here (or
 *   better: expose it as a CSS var like `--navbar-h` on <body> and swap
 *   the class below for `pt-[calc(var(--navbar-h)+2rem)]`) — 96px is a
 *   reasonable default for a typical fixed header but adjust to match.
 * - Nothing uses a viewport-locked height (no h-screen/100vh), so the
 *   supporting copy at the bottom always has room and never gets clipped.
 * - Headline: framer-motion drives the word-mask reveal (staggered,
 *   premium ease-out with a slight blur-in). GSAP + ScrollTrigger drives
 *   a subtle parallax drift on the image as the section scrolls — the two
 *   libraries are kept doing what each is best at rather than fighting
 *   over the same elements.
 * ----------------------------------------------------------------------- */

const NAVBAR_OFFSET = "pt-16 sm:pt-22 lg:pt-24"; // ← tune to your navbar's real height

const headlineContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const headlineLine: Variants = {
  hidden: { y: "115%", opacity: 0, filter: "blur(6px)" },
  visible: {
    y: "0%",
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
  },
};

const fadeUp: Variants = {
  hidden: { y: 18, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useLayoutEffect(() => {
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Slow parallax drift on the hero image as the page scrolls — the
      // photo inside moves ~12% slower than the page, giving depth
      // without any layout shift (the outer frame stays put).
      gsap.fromTo(
        "[data-hero-parallax]",
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      ref={sectionRef}
      className={`w-full overflow-hidden bg-white ${NAVBAR_OFFSET}`}
    >
      <div className="mx-auto w-full max-w-[1680px] px-5 pb-20 sm:px-8 lg:px-14 lg:pb-28 xl:px-20">
        {/* Eyebrow */}
        {/* <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-5 flex items-center gap-2.5 sm:mb-7"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blue-600 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-700" />
          </span>
          <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.28em] text-blue-800 sm:text-xs">
            Premium Real Estate Investments
          </span>
        </motion.div> */}

        {/* Headline */}
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={headlineContainer}
          className="font-display leading-[0.92] tracking-tight text-neutral-950 text-5xl sm:text-7xl lg:text-8xl xl:text-[7rem] sm:leading-[0.88]"
        >
          <span className="block overflow-hidden pb-1">
            <motion.span variants={headlineLine} className="block">
              LUXURY LIVING SMART
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1">
            <motion.span variants={headlineLine} className="block">
              INVEST<span className="text-blue-800">MENTS.</span>
            </motion.span>
          </span>
        </motion.h1>

        {/* Image + floating CTA — extra bottom margin reserves room for the
            button's overflow so it never collides with the copy below. */}
        <div
          ref={imageWrapRef}
          className="relative mb-12 mt-8 sm:mb-16 sm:mt-14 lg:mt-16"
        >
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[16/12] w-full overflow-hidden rounded-[22px] shadow-2xl shadow-neutral-900/10 sm:aspect-[16/7.5] lg:rounded-[36px]"
          >
            {/* Parallax buffer is vertical-only (top/bottom), not
                horizontal — a symmetric inset on all sides scales the
                photo up on every axis and reads as "zoomed in". This way
                the crop matches the source image exactly at rest, and
                only has slack to drift up/down on scroll. */}
            <div
              data-hero-parallax
              className="absolute inset-x-0 -inset-y-[6%] will-change-transform"
            >
              <Image
                src="/images/hero-property-4.png"
                alt="Modern luxury residential and commercial development at dusk"
                fill
                priority
                sizes="(min-width: 1024px) 1680px, 100vw"
                className="object-cover"
              />
            </div>
            {/* subtle depth gradient for legibility + polish */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.7, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              delay: 1.2,
              duration: 0.7,
              ease: [0.34, 1.56, 0.64, 1],
            }}
            className="absolute bottom-12 right-6 translate-y-1/2 sm:right-8 lg:right-16"
          >
            <Link
              href="#properties"
              className="group flex items-center gap-2 rounded-full bg-blue-950 py-3 pl-5 pr-3 shadow-xl shadow-blue-950/25 transition-transform duration-300 hover:scale-[1.04] active:scale-[0.98] sm:gap-4 sm:py-4 sm:pl-8 sm:pr-4 lg:py-5 lg:pl-10 lg:pr-5"
            >
              <span className="font-sans text-sm font-semibold text-white sm:text-lg lg:text-xl">
                Book a call
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-blue-950 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-11 sm:w-11 lg:h-12 lg:w-12">
                <ArrowUpRight className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
              </span>
            </Link>
          </motion.div>

          {/* small prestige mark, top-left over the image */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 backdrop-blur-md sm:left-7 sm:top-7 sm:px-3 sm:py-1.5"
          >
            <Sparkle className="h-3 w-3 text-blue-800 sm:h-3.5 sm:w-3.5" fill="currentColor" />
            <span className="font-sans text-[10px] font-semibold tracking-wide text-neutral-800 sm:text-[11px]">
              Curated Developments
            </span>
          </motion.div>
        </div>

        {/* Supporting copy */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.12 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-10 lg:max-w-5xl"
        >
          <motion.p
            variants={fadeUp}
            className="font-sans text-xl font-semibold leading-snug text-neutral-950 sm:text-2xl lg:text-[1.75rem]"
          >
            Designed for modern families seeking elegance, comfort, and
            lasting value.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="font-sans text-sm leading-relaxed text-neutral-500 sm:pt-1 sm:text-[15px] lg:text-base"
          >
            Experience thoughtfully planned communities featuring
            world-class amenities, lush landscapes, premium construction,
            and excellent connectivity. Invest in a lifestyle that grows
            with your future.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}