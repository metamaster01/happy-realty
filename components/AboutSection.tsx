"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Home, BadgePercent, MapPinned, Gem, UserCheck } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    icon: Home,
    title: "Experienced agents",
    copy: "Discover the best properties to match your budget.",
  },
  {
    icon: BadgePercent,
    title: "Clear legality",
    copy: "Find the perfect properties that suit your budget.",
  },
];

const STATS = [
  { icon: MapPinned, value: "15K+", label: "Wide Property Listings" },
  { icon: Gem, value: "98%", label: "Client Satisfaction" },
  { icon: UserCheck, value: "10K+", label: "Professional Agents" },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // --- Clip-path wipe reveal on the two stacked images ---
      // Each image sits under a mask that's fully covering it
      // (inset clip from the bottom) and wipes open on scroll-in.
      gsap.utils.toArray<HTMLElement>("[data-reveal-image]").forEach((img, i) => {
        gsap.fromTo(
          img,
          { clipPath: "inset(0% 0% 100% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.2,
            ease: "power4.inOut",
            delay: i * 0.15,
            scrollTrigger: {
              trigger: img,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // --- Copy + eyebrow + headline stagger ---
      gsap.from("[data-fade-up]", {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
      });

      // --- Stat numbers: quick punch-in stagger ---
      gsap.from("[data-stat]", {
        y: 16,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.6)",
        stagger: 0.1,
        scrollTrigger: {
          trigger: "[data-stats-row]",
          start: "top 90%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
    id="about-us"
      ref={sectionRef}

      className="bg-white px-6 py-20 md:px-12 lg:px-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Eyebrow + headline */}
        <p
          data-fade-up
          className="font-sans text-xs font-semibold tracking-[0.18em] text-emerald-900/70 uppercase"
        >
          About Us
        </p>
        <h2
          data-fade-up
          className="font-display mt-3 text-[2.75rem] leading-[0.95] text-emerald-950 sm:text-6xl lg:text-[5.5rem]"
        >
          More than property.
          <br />
          Strategic real estate advisory
        </h2>

        {/* Images + copy grid */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
          {/* Image cluster */}
          <div className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="relative mt-12 aspect-[3/4] overflow-hidden rounded-2xl sm:mt-16">
              <div data-reveal-image className="absolute inset-0">
                <Image
                  src="/images/about-handover.png"
                  alt="Agent handing over house keys to a new owner"
                  fill
                  sizes="(min-width: 1024px) 28vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <div data-reveal-image className="absolute inset-0">
                <Image
                  src="/images/about-building.png"
                  alt="Modern multi-level residential building"
                  fill
                  sizes="(min-width: 1024px) 28vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Copy + features */}
          <div className="flex flex-col justify-center">
            <p
              data-fade-up
              className="font-sans text-base font-medium leading-relaxed text-neutral-600 lg:text-lg"
            >
              At Happy Realty, we help clients make confident property and
              investment decisions through expert guidance, market
              intelligence, and exclusive access to Mumbai&apos;s finest
              developments.
            </p>

            <div data-fade-up className="my-8 h-px w-full bg-neutral-200" />

            <div className="grid grid-cols-2 gap-8">
              {FEATURES.map(({ icon: Icon, title, copy }) => (
                <div data-fade-up key={title}>
                  <Icon
                    className="h-7 w-7 text-emerald-900"
                    strokeWidth={1.5}
                  />
                  <h3 className="font-sans mt-3 text-base font-semibold text-neutral-900">
                    {title}
                  </h3>
                  <p className="font-sans mt-1 text-sm leading-snug text-neutral-500">
                    {copy}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats row */}
        {/* <div
          data-stats-row
          className="mt-16 grid grid-cols-3 gap-6 border-t border-neutral-200 pt-10 sm:gap-10"
        >
          {STATS.map(({ icon: Icon, value, label }) => (
            <div data-stat key={label}>
              <span className="font-display block text-4xl text-neutral-900 sm:text-5xl">
                {value}
              </span>
              <div className="mt-2 flex items-center gap-1.5">
                <Icon className="h-4 w-4 text-orange-500" strokeWidth={2} />
                <span className="font-sans text-xs font-medium text-neutral-500 sm:text-sm">
                  {label}
                </span>
              </div>
            </div>
          ))}
        </div> */}
      </div>
    </section>
  );
}