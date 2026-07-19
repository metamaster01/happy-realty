"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Star } from "lucide-react";
import useMediaQuery from "@/lib/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  {
    name: "Aniket S. Patil",
    role: "Customer",
    avatar: "/images/avatar-1.png",
    quote:
      "I was nervous about selling my property, but Happpy realty handled everything — from staging advice to negotiations — with such confidence and expertise.",
  },
  {
    name: "Neha Shah",
    role: "Property Owner",
    avatar: "/images/avatar-2.png",
    quote:
      "Selling my property was intimidating at first, but Happpy realty's confidence and expertise — covering everything from staging tips to negotiations — put me at ease.",
  },
  {
    name: "Rohit Deshmukh",
    role: "Customer",
    avatar: "/images/avatar-5.png",
    quote:
      "I was apprehensive about the property sale process, but Happpy realty took charge with skilled advice on staging and masterful negotiation techniques.",
  },
  {
    name: "Priya Nair",
    role: "Customer",
    avatar: "/images/avatar-4.png",
    quote:
      "What I thought would be a stressful property sale turned seamless thanks to Happpy realty, who guided me expertly through staging and negotiations.",
  },
];

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isMobile = useMediaQuery("(max-width: 767px)");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-review-head]", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      // Desktop: cards rise from below. Mobile: cards slide in from the left.
      gsap.from("[data-review-card]", isMobile
        ? {
            x: -48,
            opacity: 0,
            duration: 0.7,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: { trigger: "[data-review-grid]", start: "top 85%" },
          }
        : {
            y: 64,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: { trigger: "[data-review-grid]", start: "top 85%" },
          }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [isMobile]);

  return (
    <section ref={sectionRef} className="bg-neutral-950 px-6 py-24 md:px-12 lg:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <p data-review-head className="font-sans text-xs font-semibold tracking-[0.2em] text-neutral-400 uppercase">
          Trusted by thousands of people
        </p>
        <div data-review-head className="mt-2 flex items-center justify-center gap-1.5">
          <span className="font-sans text-sm font-medium text-neutral-300">4.05</span>
          <Star className="h-3.5 w-3.5 fill-orange-400 text-orange-400" />
          <span className="font-sans text-xs text-neutral-500">
            Trustpilot — Based on 1,928 reviews
          </span>
        </div>
        <h2 data-review-head className="font-display mt-4 text-5xl tracking-wide text-neutral-200 sm:text-6xl lg:text-7xl">
          Clients Reviews
        </h2>

        <div
          data-review-grid
          className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6"
        >
          {REVIEWS.map((review, i) => (
            <article
              data-review-card
              key={review.name}
              className={`rounded-2xl bg-neutral-900/80 p-6 text-left ring-1 ring-white/5 ${
                i % 2 === 1 ? "sm:mt-10" : ""
              }`}
            >
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-orange-400 text-orange-400" />
                ))}
              </div>
              <p className="font-sans mt-3 text-xs font-semibold tracking-[0.15em] text-neutral-500 uppercase">
                Reviews
              </p>
              <p className="font-sans mt-3 text-sm leading-relaxed text-neutral-300">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="mt-5 flex items-center gap-3">
                <div className="relative h-9 w-9 overflow-hidden rounded-full">
                  <Image src={review.avatar} alt={review.name} fill sizes="36px" className="object-cover" />
                </div>
                <div>
                  <p className="font-sans text-sm font-semibold text-white">{review.name}</p>
                  <p className="font-sans text-xs text-neutral-500">{review.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}