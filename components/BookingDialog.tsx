"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Phone,
  User,
  Clock,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";
import type { Property } from "@/lib/properties-data";

type DialogStatus = "idle" | "loading" | "success" | "error";

export default function BookingDialog({
  property,
  onClose,
}: {
  property: Property;
  onClose: () => void;
}) {
  const [status, setStatus] = useState<DialogStatus>("idle");
  const [errMsg, setErrMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
    const phone = (form.elements.namedItem("phone") as HTMLInputElement).value.trim();

    setStatus("loading");
    setErrMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          propertyName: property.name,
          propertyLocation: property.location,
          propertySlug: property.slug,
          type: "booking",
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error ?? "Something went wrong.");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setErrMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center"
        onClick={onClose}
      >
        <motion.div
          key="sheet"
          initial={{ y: 60, opacity: 0, scale: 0.97 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 40, opacity: 0, scale: 0.97 }}
          transition={{ type: "spring", stiffness: 340, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-md overflow-hidden rounded-t-3xl bg-white sm:rounded-3xl"
        >
          <div className="relative h-24 w-full overflow-hidden bg-blue-700">
            <svg className="absolute inset-0 h-full w-full opacity-10" xmlns="http://www.w3.org/2000/svg">
              <filter id="noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect width="100%" height="100%" filter="url(#noise)" />
            </svg>
            <div className="absolute inset-0 flex flex-col justify-end p-5">
              <p className="font-sans text-[10px] font-semibold tracking-[0.18em] text-white/60 uppercase">
                Property Interest
              </p>
              <p className="font-display text-xl tracking-wide text-white">
                {property.name.toUpperCase()}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="px-6 pb-8 pt-6">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center py-6 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
                  <CheckCircle2 className="h-7 w-7 text-emerald-600" />
                </div>
                <h3 className="font-display mt-4 text-2xl text-neutral-900">
                  YOU&apos;RE ALL SET
                </h3>
                <p className="font-sans mt-2 text-sm text-neutral-500">
                  Our advisor will call you within{" "}
                  <span className="font-semibold text-neutral-700">24 hours</span>. Keep
                  your phone handy!
                </p>
                <button
                  onClick={onClose}
                  className="font-sans mt-6 rounded-full bg-blue-600 px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                >
                  Done
                </button>
              </motion.div>
            ) : (
              <>
                <h3 className="font-display text-2xl text-neutral-900">BOOK A CALL</h3>
                <p className="font-sans mt-1 text-sm text-neutral-500">
                  Leave your details — we&apos;ll reach out within{" "}
                  <span className="font-medium text-neutral-700">24 hrs</span>.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Your Name"
                      className="font-sans w-full rounded-xl border border-neutral-200 bg-neutral-50 py-4 pl-11 pr-4 text-sm text-neutral-800 placeholder:text-neutral-400 outline-none transition-colors focus:border-blue-500 focus:bg-white"
                    />
                  </div>

                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                    <input
                      name="phone"
                      type="tel"
                      required
                      placeholder="Phone Number"
                      className="font-sans w-full rounded-xl border border-neutral-200 bg-neutral-50 py-4 pl-11 pr-4 text-sm text-neutral-800 placeholder:text-neutral-400 outline-none transition-colors focus:border-blue-500 focus:bg-white"
                    />
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {[
                      { icon: Clock, text: "Mon–Sat, 9AM–8PM IST" },
                      { icon: ShieldCheck, text: "No spam, ever" },
                    ].map(({ icon: Icon, text }) => (
                      <div
                        key={text}
                        className="flex items-center gap-1.5 rounded-full border border-neutral-100 bg-neutral-50 px-3 py-1.5"
                      >
                        <Icon className="h-3 w-3 text-blue-500" strokeWidth={2} />
                        <span className="font-sans text-[11px] text-neutral-500">{text}</span>
                      </div>
                    ))}
                  </div>

                  {status === "error" && (
                    <p className="font-sans text-xs text-red-500">{errMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="font-sans group mt-1 flex w-full items-center justify-between rounded-full bg-blue-600 py-4 pl-6 pr-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <span>{status === "loading" ? "Sending…" : "Book Now"}</span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:translate-x-0.5">
                      {status === "loading" ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" />
                      )}
                    </span>
                  </button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}