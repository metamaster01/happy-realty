"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowRight, PhoneCall } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ContactBanner() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-mask-line] span", {
        yPercent: 110,
        duration: 1,
        ease: "power4.out",
        stagger: 0.1,
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });

      gsap.from("[data-contact-fade]", {
        y: 16,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.3,
        scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex h-[70vh] min-h-[440px] w-full items-center justify-center overflow-hidden"
    >
      <Image
        src="/images/contact-terrace.png"
        alt="Terrace of a modern home overlooking the coast at dusk"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <p data-contact-fade className="font-sans text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
          Contact Happyrealty
        </p>

        <h2 className="font-display mt-3 text-5xl leading-[0.95] text-white sm:text-6xl lg:text-7xl">
          <span data-mask-line className="block overflow-hidden">
            <span className="block">Let&apos;s build</span>
          </span>
          <span data-mask-line className="block overflow-hidden">
            <span className="block">meaningful spaces</span>
          </span>
        </h2>

        <div data-contact-fade className="mt-8 flex items-center gap-3">
          <button className="font-sans flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-transform hover:scale-105">
            <PhoneCall className="h-4 w-4" strokeWidth={2} />
            Book a Call
          </button>
          <button
            aria-label="Get in touch"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-500 text-white transition-transform hover:scale-105"
          >
            <ArrowRight className="h-5 w-5" strokeWidth={2} />
          </button>
        </div>
      </div>
    </section>
  );
}