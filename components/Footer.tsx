"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const USEFUL_LINKS = [
  { label: "About Us", href: "/#about" },
  { label: "Projects", href: "/#properties" },
  { label: "Services", href: "/#services" },
  { label: "Contact Us", href: "/#contact" },
];

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/happyrealty.in?igsh=MW9tZHA0c2VlajRxbw==" },
  { label: "Whattsapp", href: "https://wa.me/918591653737" },
  { label: "Facebook", href: "https://www.facebook.com/p/Happy-Realty-61591467687536/?hr=1&wtsid=rdr_0LIpkbdeW7FOsMpMe" },
  { label: "X", href: "https://x.com" },
];

const STRIP_IMAGES = [
  "/images/parinee-west-3.jpg",
  "/images/shraddha-2.avif",
  "/images/footer-4.png",
  "/images/prop-sharadha.png",
  "/images/shraddha.jpg",
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-footer-fade]", {
        y: 18,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.06,
        scrollTrigger: { trigger: footerRef.current, start: "top 85%" },
      });

      // Each strip panel reveals with a clip-path wipe, staggered left to right
      gsap.fromTo(
        "[data-strip-panel]",
        { clipPath: "inset(0% 0% 100% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.9,
          ease: "power3.inOut",
          stagger: 0.08,
          scrollTrigger: { trigger: "[data-strip]", start: "top 85%" },
        }
      );

      // Big wordmark scales/fades in once it's in view
      gsap.fromTo(
        "[data-wordmark]",
        { opacity: 0, scale: 0.94 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-wordmark]", start: "top 95%" },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="w-full overflow-hidden bg-emerald-950">
      {/* Top: contact + link columns */}
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 py-12 sm:flex-row sm:justify-between sm:px-12 sm:py-16">
        <div data-footer-fade>
          <p className="font-sans text-sm text-white/60">Business Inquires</p>
          <a
            href="mailto:sales.happyproptech@gmail.com"
            className="font-display mt-3 block text-xl tracking-wide text-white transition-colors hover:text-orange-400 sm:text-2xl"
          >
            sales.happyproptech@gmail.com
          </a>
          <a
            href="tel:+918591653737"
            className="font-display mt-1 block text-lg tracking-wide text-white/90 transition-colors hover:text-orange-400"
          >
            (+91) 85 916 53737
          </a>
        </div>

        <div className="flex gap-16 sm:gap-20">
          <div data-footer-fade>
            <p className="font-sans text-base text-white/60">Useful Links</p>
            <ul className="mt-4 space-y-2.5">
              {USEFUL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-display text-base tracking-wider text-white/90 transition-colors hover:text-orange-400"
                  >
                    {link.label.toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div data-footer-fade>
            <p className="font-sans  text-base text-white/60">Social</p>
            <ul className="mt-4 space-y-2.5">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-base tracking-wider text-white/90 transition-colors hover:text-orange-400"
                  >
                    {link.label.toUpperCase()}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Skewed image strip */}
      <div
        data-strip
        className="flex h-[200px] w-full sm:h-[280px] lg:h-[320px]"
      >
        {STRIP_IMAGES.map((src, i) => (
          <div
            key={src}
            data-strip-panel
            className="relative flex-1 overflow-hidden"
            style={{
              clipPath:
                i % 2 === 0
                  ? "polygon(15% 0, 100% 0, 85% 100%, 0 100%)"
                  : "polygon(0 0, 85% 0, 100% 100%, 15% 100%)",
              marginLeft: i === 0 ? 0 : "-4%",
            }}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(min-width: 1024px) 20vw, 30vw"
              className="object-cover transition-transform duration-700 ease-out hover:scale-110"
            />
          </div>
        ))}
      </div>

      {/* Oversized outlined wordmark */}
      <div
        data-wordmark
        className="select-none overflow-hidden px-2 pb-2 pt-4 text-center sm:pb-4"
      >
        <span className="font-display block text-[16vw] leading-[0.82] tracking-tight sm:text-[15vw] lg:text-[12vw]">
          <span className="outline-text-orange">HAPPY</span>{" "}
          <span className="outline-text-cream">REALTY</span>
        </span>
      </div>

      <hr />
      <div className="mx-auto max-w-7xl px-6 py-4 text-center text-sm text-white/50 sm:px-12">
        &copy; {new Date().getFullYear()} <a href="https://metamaster.in" className="font-semibold">MetaMaster</a> | All rights reserved.
      </div>

      {/* Outline-text utility — fill transparent, stroke colored. Move to globals.css if preferred. */}
      <style jsx>{`
        .outline-text-orange {
          color: transparent;
          -webkit-text-stroke: 1.5px #f97316;
        }
        .outline-text-cream {
          color: transparent;
          -webkit-text-stroke: 1.5px #f5f0e8;
        }
      `}</style>
    </footer>
  );
}