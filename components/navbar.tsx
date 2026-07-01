"use client";

import { useRef, useLayoutEffect, useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Properties", href: "/#properties" },
  { label: "Services", href: "/#services" },
  { label: "Contact Us", href: "/#contact" },
  { label: "About us", href: "/#about-us" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-black/60 backdrop-blur-xl border-b border-white/40"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[70px] sm:px-8 lg:px-10">

          {/* Desktop nav links — left */}
          <nav className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="font-sans text-[13px] font-medium text-white/80 transition-colors hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Logo — centre */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 select-none hidden lg:flex"
          >
            <span className="font-display text-xl tracking-wider text-white sm:text-2xl">
              <span className="font-display font-bold">HAPPY</span>
              <span className="font-display opacity-80">REALTY</span>
            </span>
          </Link>

          {/* Mobile logo — left when hamburger is present */}
          <Link href="/" className="lg:hidden">
            <span className="font-display text-lg tracking-wider text-white">
              <span className="font-bold">HAPPY</span>
              <span className="opacity-80">REALTY</span>
            </span>
          </Link>

          {/* CTA — right (desktop) */}
          <div className="hidden items-center gap-2 lg:flex">
            <Link
              href="/#contact"
              className="font-sans flex items-center gap-0 rounded-full bg-white pl-5 pr-1.5 py-1.5 text-sm font-semibold text-neutral-900 transition-transform hover:scale-[1.03]"
            >
              Book a Call
              <span className="ml-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-white">
                <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
              </span>
            </Link>
          </div>

          {/* Hamburger — mobile */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-neutral-950"
          >
            {/* Header row */}
            <div className="flex items-center justify-between px-5 py-5">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                <span className="font-display text-xl tracking-wider text-white">
                  <span className="font-bold">HAPPY</span>
                  <span className="opacity-75">REALTY</span>
                </span>
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Nav links */}
            <nav className="flex flex-1 flex-col justify-center px-5 pb-12">
              {NAV_LINKS.map((l, i) => (
                <motion.div
                  key={l.label}
                  initial={{ x: -24, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.05 * i, duration: 0.35, ease: "easeOut" }}
                  className="border-b border-white/10"
                >
                  <Link
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="font-display block py-5 text-4xl text-white/90 transition-colors hover:text-orange-400"
                  >
                    {l.label.toUpperCase()}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ y: 12, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.25, duration: 0.35 }}
                className="mt-10"
              >
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="font-sans inline-flex items-center gap-3 rounded-full bg-orange-500 px-8 py-4 text-base font-semibold text-white"
                >
                  Book a Call
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}