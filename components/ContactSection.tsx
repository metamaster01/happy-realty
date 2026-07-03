"use client";

import { useRef, useLayoutEffect, useState, type FormEvent } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowRight, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

type Status = "idle" | "loading" | "success" | "error";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-contact-mask] span", {
        yPercent: 110,
        duration: 0.9,
        ease: "power4.out",
        stagger: 0.08,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from("[data-contact-fade]", {
        y: 20,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.2,
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
      });

      gsap.from("[data-form-field]", {
        y: 24,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: "[data-form]", start: "top 80%" },
      });

      // Slow parallax drift on the skyline strip
      gsap.to("[data-skyline]", {
        yPercent: -8,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json?.error ?? "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <section ref={sectionRef} id="contact" className="relative w-full overflow-hidden bg-neutral-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 pb-0 pt-20 sm:px-12 lg:grid-cols-2 lg:gap-16 lg:pt-28">
        {/* Left: headline + info */}
        <div>
          <h2 className="font-display text-5xl leading-[0.92] text-emerald-950 sm:text-6xl lg:text-[4.2rem]">
            <span data-contact-mask className="block overflow-hidden">
              <span className="block">We&apos;re here to help</span>
            </span>
            <span data-contact-mask className="block overflow-hidden">
              <span className="block">every step of the</span>
            </span>
            <span data-contact-mask className="block overflow-hidden">
              <span className="block">way</span>
            </span>
          </h2>

          <p data-contact-fade className="font-sans mt-6 max-w-md text-sm leading-relaxed text-neutral-500">
            Whether you&apos;re buying your dream home, selling your property,
            or exploring investment opportunities, our team is ready to
            assist you.
          </p>

          <div data-contact-fade className="mt-8">
            <p className="font-sans text-sm text-neutral-500">Business Inquires</p>
            <a
              href="mailto:sales.happyproptech@gmail.com"
              className="font-display mt-2 block text-lg tracking-wide text-emerald-950 hover:text-orange-600"
            >
              sales.happyproptech@gmail.com
            </a>
            <a
              href="tel:+917261133430"
              className="font-display mt-1 block text-base tracking-wide text-emerald-950/80 hover:text-orange-600"
            >
              (+91) 72 611 3343
            </a>
          </div>
        </div>

        {/* Right: form */}
        <form data-form onSubmit={handleSubmit} className="flex flex-col gap-4 self-start">
          <input
            data-form-field
            name="name"
            type="text"
            required
            placeholder="Full Name"
            className="font-sans w-full rounded-xl border border-neutral-200 bg-white px-5 py-4 text-sm text-neutral-800 placeholder:text-neutral-400 outline-none transition-colors focus:border-emerald-900"
          />
          <input
            data-form-field
            name="email"
            type="email"
            required
            placeholder="Email"
            className="font-sans w-full rounded-xl border border-neutral-200 bg-white px-5 py-4 text-sm text-neutral-800 placeholder:text-neutral-400 outline-none transition-colors focus:border-emerald-900"
          />
          <textarea
            data-form-field
            name="message"
            required
            rows={4}
            placeholder="Message"
            className="font-sans w-full resize-none rounded-xl border border-neutral-200 bg-white px-5 py-4 text-sm text-neutral-800 placeholder:text-neutral-400 outline-none transition-colors focus:border-emerald-900"
          />

          <button
            data-form-field
            type="submit"
            disabled={status === "loading"}
            className="font-sans group mt-2 flex w-full items-center justify-between rounded-full bg-amber-200/70 py-4 pl-6 pr-2 text-sm font-semibold tracking-wide text-neutral-800 transition-colors hover:bg-amber-200 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <span>{status === "loading" ? "SENDING..." : "SUBMIT"}</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-white transition-transform group-hover:translate-x-0.5">
              {status === "loading" ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <ArrowRight className="h-4 w-4" />
              )}
            </span>
          </button>

          {status === "success" && (
            <p className="font-sans flex items-center gap-2 text-sm text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Thanks — we&apos;ve received your message and will be in touch shortly.
            </p>
          )}
          {status === "error" && (
            <p className="font-sans flex items-center gap-2 text-sm text-red-600">
              <AlertCircle className="h-4 w-4" />
              {errorMsg}
            </p>
          )}
        </form>
      </div>

      {/* Skyline strip — drop your "contact-layer" asset here */}
      <div data-skyline className="relative -mt-10 h-32 w-full sm:h-44 lg:h-56">
        <Image
          src="/images/contact-layer.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom opacity-90"
        />
      </div>
    </section>
  );
}