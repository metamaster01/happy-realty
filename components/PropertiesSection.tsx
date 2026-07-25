// "use client";

// import { useRef, useLayoutEffect } from "react";
// import Image from "next/image";
// import Link from "next/link";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import { ArrowUpRight, MapPin } from "lucide-react";

// gsap.registerPlugin(ScrollTrigger);

// /* -----------------------------------------------------------------------
//  * DATA — swap images / prices / details with your real content.
//  * ----------------------------------------------------------------------- */
// const ACTIVE_PROPERTIES = [
//   {
//     id: 1,
//     name: "Maa Smriti",
//     tagline: "Modern Residential Living",
//     location: "South Mumbai",
//     features: [
//       "Sea-facing premium homes",
//       "World-class amenities",
//       "Prime connectivity",
//       "Starting from ₹X Cr*",
//     ],
//     price: "₹X CR",
//     image: "/images/prop-maa-smriti.png",
//   },
//   {
//     id: 2,
//     name: "Sharadha",
//     tagline: "Elegant Urban Homes",
//     location: "Bandra West",
//     features: [
//       "Spacious 2, 3 & 4 BHK residences",
//       "Premium lifestyle amenities",
//       "High appreciation potential",
//       "Starting from ₹X Cr*",
//     ],
//     price: "₹X CR",
//     image: "/images/prop-sharadha.png",
//   },
//   {
//     id: 3,
//     name: "Dadar Island Two",
//     tagline: "Luxury Living Surrounded by Nature",
//     location: "Thane",
//     features: [
//       "Strategic growth corridor",
//       "Excellent rental demand",
//       "Future-ready infrastructure",
//       "Starting from ₹X Cr*",
//     ],
//     price: "₹X CR",
//     image: "/images/prop-dadar-island.png",
//   },
// ];

// const SOLD_PROPERTIES = [
//   {
//     id: 1,
//     name: "Moraj Waterfall Gateway",
//     tagline: "SOLD OUT",
//     location: "South Mumbai",
//     features: [
//       "Sea-facing premium homes",
//       "World-class amenities",
//       "Prime connectivity",
//       "Starting from ₹X Cr*",
//     ],
//     price: "₹X CR",
//     image: "/images/prop-maa-smriti.png",
//   },
// ];

// /* -----------------------------------------------------------------------
//  * Sub-components
//  * ----------------------------------------------------------------------- */

// function PropertyCard({
//   prop,
//   index,
//   sold = false,
// }: {
//   prop: (typeof ACTIVE_PROPERTIES)[0];
//   index: number;
//   sold?: boolean;
// }) {
//   return (
//     <div
//       data-prop-card
//       className="relative flex flex-col rounded-2xl bg-orange-700 p-6 sm:flex-row sm:items-stretch sm:gap-0 sm:p-8 lg:p-10"
//     >
//       {/* Left column */}
//       <div className="flex flex-1 flex-col justify-between">
//         {/* Number badge */}
//         <div>
//           <span className="font-sans inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-xs font-medium text-white/80">
//             {prop.id}
//           </span>

//           <ul className="mt-5 space-y-1.5">
//             {prop.features.map((f) => (
//               <li
//                 key={f}
//                 className="font-sans flex items-start gap-2 text-sm text-white/85"
//               >
//                 <span className="mt-[6px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
//                 {f}
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div>
//           {sold && (
//             <p className="font-sans mb-1 text-xs font-semibold tracking-[0.15em] text-white/70 uppercase">
//               Sold Out
//             </p>
//           )}
//           <h3 className="font-display text-3xl leading-[0.9] tracking-wide text-white sm:text-4xl lg:text-5xl">
//             {prop.name.toUpperCase()}
//           </h3>
//           <p className="font-display mt-2 text-sm tracking-widest text-white/80">
//             {prop.tagline.toUpperCase()}
//           </p>

//           <div className="mt-5 border-t border-white/20 pt-5">
//             <Link
//               href="/contact"
//               className="font-sans group flex items-center justify-between text-xs text-white/70 transition-colors hover:text-white"
//             >
//               <span>Book a call now</span>
//               <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//             </Link>
//           </div>
//         </div>
//       </div>

//       {/* Right column: image card */}
//       <div className="mt-6 shrink-0 sm:ml-8 sm:mt-0 sm:w-64 lg:w-80">
//         <div className="relative h-60 w-full overflow-hidden rounded-xl sm:h-full sm:min-h-[280px]">
//           <Image
//             src={prop.image}
//             alt={prop.name}
//             fill
//             sizes="(min-width: 1024px) 320px, (min-width: 640px) 256px, 100vw"
//             className="object-cover transition-transform duration-700 ease-out hover:scale-105"
//           />

//           {/* Location + name pill row */}
//           <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
//             <span className="font-sans flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
//               <MapPin className="h-3 w-3" />
//               {prop.location}
//             </span>
//             <span className="font-sans rounded-full bg-neutral-950/80 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-sm">
//               {prop.name}
//             </span>
//           </div>

//           {/* Price badge overlaid at the bottom */}
//           <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-black/20 to-transparent p-4">
//             <span className="font-display text-2xl text-white">{prop.price}</span>
//             <span className="font-sans text-[10px] text-white/80">Value of Built Strategy</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* -----------------------------------------------------------------------
//  * Main section
//  * ----------------------------------------------------------------------- */
// export default function PropertiesSection() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const soldRef = useRef<HTMLElement>(null);

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {

//       // Headline mask reveals
//       gsap.from("[data-prop-headline] span", {
//         yPercent: 115,
//         duration: 1,
//         ease: "power4.out",
//         stagger: 0.06,
//         scrollTrigger: { trigger: "[data-prop-headline]", start: "top 80%" },
//       });
//       gsap.from("[data-sold-headline] span", {
//         yPercent: 115,
//         duration: 1,
//         ease: "power4.out",
//         stagger: 0.06,
//         scrollTrigger: { trigger: "[data-sold-headline]", start: "top 80%" },
//       });

//       // Cards: each stacks up from below as it enters the viewport
//       gsap.utils.toArray<HTMLElement>("[data-prop-card]").forEach((card) => {
//         gsap.fromTo(
//           card,
//           { y: 60, opacity: 0, scale: 0.98 },
//           {
//             y: 0,
//             opacity: 1,
//             scale: 1,
//             duration: 0.9,
//             ease: "power3.out",
//             scrollTrigger: {
//               trigger: card,
//               start: "top 88%",
//               toggleActions: "play none none reverse",
//             },
//           }
//         );
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <article ref={sectionRef} className="w-full bg-white">

//       {/* ── Active listings ─────────────────────────────────────────────── */}
//       <section className="mx-auto max-w-5xl px-4 pb-20 pt-16 sm:px-8 lg:px-6 lg:pt-24">
//         <div className="mb-10">
//           <h2
//             data-prop-headline
//             className="font-display text-5xl leading-[0.9] text-emerald-950 sm:text-6xl lg:text-7xl"
//           >
//             <span className="block overflow-hidden">
//               <span className="block">EXPLORE OUR</span>
//             </span>
//             <span className="block overflow-hidden">
//               <span className="block">LATEST PROPERTIES</span>
//             </span>
//           </h2>
//         </div>

//         <div className="flex flex-col gap-5">
//           {ACTIVE_PROPERTIES.map((prop, i) => (
//             <PropertyCard key={prop.id} prop={prop} index={i} />
//           ))}
//         </div>
//       </section>

//       {/* Divider */}
//       <div className="mx-auto max-w-5xl px-4 sm:px-8 lg:px-6">
//         <div className="h-px w-full bg-neutral-100" />
//       </div>

//       {/* ── Sold properties ─────────────────────────────────────────────── */}
//       <section
//         ref={soldRef}
//         className="mx-auto max-w-5xl px-4 pb-24 pt-16 sm:px-8 lg:px-6"
//       >
//         <div className="mb-10">
//           <h2
//             data-sold-headline
//             className="font-display text-5xl leading-[0.9] text-emerald-950 sm:text-6xl lg:text-7xl"
//           >
//             <span className="block overflow-hidden">
//               <span className="block">SOLD PROPERTIES</span>
//             </span>
//           </h2>
//         </div>

//         <div className="flex flex-col gap-5">
//           {SOLD_PROPERTIES.map((prop, i) => (
//             <PropertyCard key={prop.id} prop={prop} index={i} sold />
//           ))}
//         </div>
//       </section>
//     </article>
//   );
// }



// "use client";

// import { useRef, useLayoutEffect, useState, type FormEvent } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   ArrowUpRight,
//   MapPin,
//   X,
//   Phone,
//   User,
//   Clock,
//   CheckCircle2,
//   Loader2,
//   ShieldCheck,
// } from "lucide-react";

// gsap.registerPlugin(ScrollTrigger);

// /* -----------------------------------------------------------------------
//  * DATA
//  * ----------------------------------------------------------------------- */
// const ACTIVE_PROPERTIES = [
//   {
//     id: 1,
//     name: "Maa Smriti",
//     tagline: "Modern Residential Living",
//     location: "South Mumbai",
//     features: [
//       "Sea-facing premium homes",
//       "World-class amenities",
//       "Prime connectivity",
//       "Starting from ₹X Cr*",
//     ],
//     price: "₹X CR",
//     image: "/images/prop-maa-smriti.png",
//   },
//   {
//     id: 2,
//     name: "Sharadha",
//     tagline: "Elegant Urban Homes",
//     location: "Bandra West",
//     features: [
//       "Spacious 2, 3 & 4 BHK residences",
//       "Premium lifestyle amenities",
//       "High appreciation potential",
//       "Starting from ₹X Cr*",
//     ],
//     price: "₹X CR",
//     image: "/images/prop-sharadha.png",
//   },
//   {
//     id: 3,
//     name: "Dadar Island Two",
//     tagline: "Luxury Living Surrounded by Nature",
//     location: "Thane",
//     features: [
//       "Strategic growth corridor",
//       "Excellent rental demand",
//       "Future-ready infrastructure",
//       "Starting from ₹X Cr*",
//     ],
//     price: "₹X CR",
//     image: "/images/prop-dadar-island.png",
//   },
// ];

// const SOLD_PROPERTIES = [
//   {
//     id: 1,
//     name: "Moraj Waterfall Gateway",
//     tagline: "SOLD OUT",
//     location: "South Mumbai",
//     features: [
//       "Sea-facing premium homes",
//       "World-class amenities",
//       "Prime connectivity",
//       "Starting from ₹X Cr*",
//     ],
//     price: "₹X CR",
//     image: "/images/prop-maa-smriti.png",
//   },
// ];

// type Property = (typeof ACTIVE_PROPERTIES)[0];
// type DialogStatus = "idle" | "loading" | "success" | "error";

// /* -----------------------------------------------------------------------
//  * Booking Dialog
//  * ----------------------------------------------------------------------- */
// function BookingDialog({
//   property,
//   onClose,
// }: {
//   property: Property;
//   onClose: () => void;
// }) {
//   const [status, setStatus] = useState<DialogStatus>("idle");
//   const [errMsg, setErrMsg] = useState("");

//   async function handleSubmit(e: FormEvent<HTMLFormElement>) {
//     e.preventDefault();
//     const form = e.currentTarget;
//     const name = (form.elements.namedItem("name") as HTMLInputElement).value.trim();
//     const phone = (form.elements.namedItem("phone") as HTMLInputElement).value.trim();

//     setStatus("loading");
//     setErrMsg("");

//     try {
//       const res = await fetch("/api/contact", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           name,
//           phone,
//           propertyName: property.name,
//           propertyLocation: property.location,
//           propertyTagline: property.tagline,
//           type: "booking",
//         }),
//       });
//       const json = await res.json();
//       if (!res.ok) throw new Error(json?.error ?? "Something went wrong.");
//       setStatus("success");
//     } catch (err) {
//       setStatus("error");
//       setErrMsg(err instanceof Error ? err.message : "Something went wrong.");
//     }
//   }

//   return (
//     <AnimatePresence>
//       {/* Backdrop */}
//       <motion.div
//         key="backdrop"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         transition={{ duration: 0.25 }}
//         className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center"
//         onClick={onClose}
//       >
//         {/* Sheet / modal */}
//         <motion.div
//           key="sheet"
//           initial={{ y: 60, opacity: 0, scale: 0.97 }}
//           animate={{ y: 0, opacity: 1, scale: 1 }}
//           exit={{ y: 40, opacity: 0, scale: 0.97 }}
//           transition={{ type: "spring", stiffness: 340, damping: 30 }}
//           onClick={(e) => e.stopPropagation()}
//           className="relative w-full max-w-md overflow-hidden rounded-t-3xl bg-white sm:rounded-3xl"
//         >
//           {/* Decorative header band */}
//           <div className="relative h-24 w-full overflow-hidden bg-orange-700">
//             {/* subtle grain texture via SVG */}
//             <svg className="absolute inset-0 h-full w-full opacity-10" xmlns="http://www.w3.org/2000/svg">
//               <filter id="noise">
//                 <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
//                 <feColorMatrix type="saturate" values="0" />
//               </filter>
//               <rect width="100%" height="100%" filter="url(#noise)" />
//             </svg>
//             <div className="absolute inset-0 flex flex-col justify-end p-5">
//               <p className="font-sans text-[10px] font-semibold tracking-[0.18em] text-white/60 uppercase">
//                 Property Interest
//               </p>
//               <p className="font-display text-xl tracking-wide text-white">
//                 {property.name.toUpperCase()}
//               </p>
//             </div>
//           </div>

//           {/* Close button */}
//           <button
//             onClick={onClose}
//             className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/30"
//           >
//             <X className="h-4 w-4" />
//           </button>

//           <div className="px-6 pb-8 pt-6">
//             {status === "success" ? (
//               <motion.div
//                 initial={{ opacity: 0, y: 12 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 className="flex flex-col items-center py-6 text-center"
//               >
//                 <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100">
//                   <CheckCircle2 className="h-7 w-7 text-emerald-600" />
//                 </div>
//                 <h3 className="font-display mt-4 text-2xl text-neutral-900">
//                   YOU&apos;RE ALL SET
//                 </h3>
//                 <p className="font-sans mt-2 text-sm text-neutral-500">
//                   Our advisor will call you within{" "}
//                   <span className="font-semibold text-neutral-700">24 hours</span>. Keep
//                   your phone handy!
//                 </p>
//                 <button
//                   onClick={onClose}
//                   className="font-sans mt-6 rounded-full bg-orange-600 px-8 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
//                 >
//                   Done
//                 </button>
//               </motion.div>
//             ) : (
//               <>
//                 <h3 className="font-display text-2xl text-neutral-900">
//                   BOOK A CALL
//                 </h3>
//                 <p className="font-sans mt-1 text-sm text-neutral-500">
//                   Leave your details — we&apos;ll reach out within{" "}
//                   <span className="font-medium text-neutral-700">24 hrs</span>.
//                 </p>

//                 <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
//                   {/* Name */}
//                   <div className="relative">
//                     <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
//                     <input
//                       name="name"
//                       type="text"
//                       required
//                       placeholder="Your Name"
//                       className="font-sans w-full rounded-xl border border-neutral-200 bg-neutral-50 py-4 pl-11 pr-4 text-sm text-neutral-800 placeholder:text-neutral-400 outline-none transition-colors focus:border-orange-500 focus:bg-white"
//                     />
//                   </div>

//                   {/* Phone */}
//                   <div className="relative">
//                     <Phone className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
//                     <input
//                       name="phone"
//                       type="tel"
//                       required
//                       placeholder="Phone Number"
//                       className="font-sans w-full rounded-xl border border-neutral-200 bg-neutral-50 py-4 pl-11 pr-4 text-sm text-neutral-800 placeholder:text-neutral-400 outline-none transition-colors focus:border-orange-500 focus:bg-white"
//                     />
//                   </div>

//                   {/* Info chips */}
//                   <div className="flex flex-wrap gap-2 pt-1">
//                     {[
//                       { icon: Clock, text: "Mon–Sat, 9AM–8PM IST" },
//                       { icon: ShieldCheck, text: "No spam, ever" },
//                     ].map(({ icon: Icon, text }) => (
//                       <div
//                         key={text}
//                         className="flex items-center gap-1.5 rounded-full border border-neutral-100 bg-neutral-50 px-3 py-1.5"
//                       >
//                         <Icon className="h-3 w-3 text-orange-500" strokeWidth={2} />
//                         <span className="font-sans text-[11px] text-neutral-500">{text}</span>
//                       </div>
//                     ))}
//                   </div>

//                   {status === "error" && (
//                     <p className="font-sans text-xs text-red-500">{errMsg}</p>
//                   )}

//                   <button
//                     type="submit"
//                     disabled={status === "loading"}
//                     className="font-sans group mt-1 flex w-full items-center justify-between rounded-full bg-orange-600 py-4 pl-6 pr-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     <span>{status === "loading" ? "Sending…" : "Book Now"}</span>
//                     <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:translate-x-0.5">
//                       {status === "loading" ? (
//                         <Loader2 className="h-4 w-4 animate-spin" />
//                       ) : (
//                         <ArrowUpRight className="h-4 w-4" />
//                       )}
//                     </span>
//                   </button>
//                 </form>
//               </>
//             )}
//           </div>
//         </motion.div>
//       </motion.div>
//     </AnimatePresence>
//   );
// }

// /* -----------------------------------------------------------------------
//  * Property Card
//  * ----------------------------------------------------------------------- */
// function PropertyCard({
//   prop,
//   sold = false,
//   onBook,
// }: {
//   prop: Property;
//   sold?: boolean;
//   onBook: () => void;
// }) {
//   return (
//     <div
//       data-prop-card
//       className="relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl bg-orange-700 p-5 sm:min-h-[360px] sm:flex-row sm:items-stretch sm:p-7 lg:min-h-[400px] lg:p-9"
//     >
//       {/* Left column */}
//       <div className="flex flex-1 flex-col sm:pr-6">

//         {/* TOP: number badge + features */}
//         <div>
//           <span className="font-sans inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-xs font-medium text-white/80">
//             {prop.id}
//           </span>

//           <ul className="mt-4 space-y-2">
//             {prop.features.map((f) => (
//               <li key={f} className="font-sans flex items-start gap-2 text-sm text-white/85">
//                 <span className="mt-[6px] inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-white/60" />
//                 {f}
//               </li>
//             ))}
//           </ul>
//         </div>

//         {/* SPACER — pushes name block to the bottom */}
//         <div className="flex-1" />

//         {/* BOTTOM: project name + CTA */}
//         <div>
//           {sold && (
//             <p className="font-sans mb-1.5 text-[10px] font-semibold tracking-[0.2em] text-white/60 uppercase">
//               Sold Out
//             </p>
//           )}
//           <h3 className="font-display text-4xl leading-[0.88] tracking-wide text-white sm:text-5xl lg:text-6xl">
//             {prop.name.toUpperCase()}
//           </h3>
//           <p className="font-display mt-2 text-xs tracking-[0.2em] text-white/75">
//             {prop.tagline.toUpperCase()}
//           </p>

//           <div className="mt-5 border-t border-white/20 pt-4">
//             <button
//               onClick={onBook}
//               className="font-sans group flex w-full items-center justify-between text-xs text-white/70 transition-colors hover:text-white"
//             >
//               <span className="tracking-wide">Book a call now</span>
//               <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 transition-all group-hover:border-white/60 group-hover:bg-white/10">
//                 <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
//               </span>
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Right: image card */}
//       <div className="mt-5 shrink-0 sm:mt-0 sm:w-64 lg:w-80 xl:w-96">
//         <div className="relative h-56 w-full overflow-hidden rounded-xl sm:h-full">
//           <Image
//             src={prop.image}
//             alt={prop.name}
//             fill
//             sizes="(min-width: 1280px) 384px, (min-width: 1024px) 320px, (min-width: 640px) 256px, 100vw"
//             className="object-cover transition-transform duration-700 ease-out hover:scale-105"
//           />

//           {/* Pills */}
//           <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
//             <span className="font-sans flex items-center gap-1 rounded-full bg-black/30 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md">
//               <MapPin className="h-3 w-3" />
//               {prop.location}
//             </span>
//             <span className="font-sans rounded-full bg-neutral-950/80 px-2.5 py-1 text-[10px] font-medium text-white">
//               {prop.name}
//             </span>
//           </div>

//           {/* Price overlay */}
//           <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-black/25 to-transparent p-4">
//             <span className="font-display text-3xl text-white">{prop.price}</span>
//             <span className="font-sans text-[10px] text-white/75">Value of Built Strategy</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// /* -----------------------------------------------------------------------
//  * Main section
//  * ----------------------------------------------------------------------- */
// export default function PropertiesSection() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const [activeDialog, setActiveDialog] = useState<Property | null>(null);

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       gsap.from("[data-prop-headline] span", {
//         yPercent: 115,
//         duration: 1,
//         ease: "power4.out",
//         stagger: 0.06,
//         scrollTrigger: { trigger: "[data-prop-headline]", start: "top 80%" },
//       });
//       gsap.from("[data-sold-headline] span", {
//         yPercent: 115,
//         duration: 1,
//         ease: "power4.out",
//         stagger: 0.06,
//         scrollTrigger: { trigger: "[data-sold-headline]", start: "top 80%" },
//       });

//       gsap.utils.toArray<HTMLElement>("[data-prop-card]").forEach((card) => {
//         gsap.fromTo(
//           card,
//           { y: 56, opacity: 0, scale: 0.98 },
//           {
//             y: 0,
//             opacity: 1,
//             scale: 1,
//             duration: 0.9,
//             ease: "power3.out",
//             scrollTrigger: {
//               trigger: card,
//               start: "top 88%",
//               toggleActions: "play none none reverse",
//             },
//           }
//         );
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <>
//       <article ref={sectionRef} id="properties" className="w-full bg-white">
//         {/* Active listings */}
//         <section className="mx-auto max-w-5xl px-4 pb-14 pt-12 sm:px-6 lg:pt-16">
//           <div className="mb-8">
//             <h2
//               data-prop-headline
//               className="font-display text-5xl leading-[0.9] text-emerald-950 sm:text-6xl lg:text-7xl"
//             >
//               <span className="block overflow-hidden"><span className="block">EXPLORE OUR</span></span>
//               <span className="block overflow-hidden"><span className="block">LATEST PROPERTIES</span></span>
//             </h2>
//           </div>

//           <div className="flex flex-col gap-4">
//             {ACTIVE_PROPERTIES.map((prop) => (
//               <PropertyCard
//                 key={prop.id}
//                 prop={prop}
//                 onBook={() => setActiveDialog(prop)}
//               />
//             ))}
//           </div>
//         </section>

//         {/* Divider */}
//         <div className="mx-auto max-w-5xl px-4 sm:px-6">
//           <div className="h-px w-full bg-neutral-100" />
//         </div>

//         {/* Sold properties */}
//         <section className="mx-auto max-w-5xl px-4 pb-20 pt-12 sm:px-6 lg:pb-28">
//           <div className="mb-8">
//             <h2
//               data-sold-headline
//               className="font-display text-5xl leading-[0.9] text-emerald-950 sm:text-6xl lg:text-7xl"
//             >
//               <span className="block overflow-hidden"><span className="block">SOLD PROPERTIES</span></span>
//             </h2>
//           </div>

//           <div className="flex flex-col gap-4">
//             {SOLD_PROPERTIES.map((prop) => (
//               <PropertyCard
//                 key={prop.id}
//                 prop={prop}
//                 sold
//                 onBook={() => setActiveDialog(prop)}
//               />
//             ))}
//           </div>
//         </section>
//       </article>

//       {/* Dialog portal */}
//       {activeDialog && (
//         <BookingDialog
//           property={activeDialog}
//           onClose={() => setActiveDialog(null)}
//         />
//       )}
//     </>
//   );
// }













"use client";

import { useRef, useLayoutEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { ArrowUpRight, MapPin } from "lucide-react";
import { ACTIVE_PROPERTIES, SOLD_PROPERTIES, type Property } from "@/lib/properties-data";

gsap.registerPlugin(ScrollTrigger);

/* -----------------------------------------------------------------------
 * Active property card
 * — 2-up grid on desktop, image fills the card, on hover the area
 *   surrounding the image (name/CTA strip) tints blue.
 * ----------------------------------------------------------------------- */
function ActivePropertyCard({ prop }: { prop: Property }) {
  return (
    <Link
      href={`/property/${prop.slug}`}
      data-prop-card
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={prop.images[0]}
          alt={prop.name}
          fill
          sizes="(min-width: 1024px) 480px, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Pills */}
        <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <span className="font-sans flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md">
            <MapPin className="h-3 w-3" />
            {prop.location}
          </span>
          <span className="font-sans rounded-full bg-neutral-950/85 px-2.5 py-1 text-[10px] font-medium text-white">
            {prop.developer}
          </span>
        </div>

        {/* Price overlay */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/75 via-black/20 to-transparent p-4">
          <span className="font-display text-3xl text-white">{prop.price} Onwards</span>
          <span className="font-sans text-[10px] text-white/75">Value of Built Strategy</span>
        </div>
      </div>

      {/* Info strip — tints blue on hover of the whole card */}
      <div className="relative flex flex-col gap-3 p-5 transition-colors duration-300 group-hover:bg-blue-600">
        <div>
          <h3 className="font-display text-xl text-neutral-900 transition-colors duration-300 group-hover:text-white sm:text-2xl">
            {prop.name}
          </h3>
          <p className="font-sans mt-1 text-xs tracking-wide text-neutral-500 transition-colors duration-300 group-hover:text-white/80">
            {prop.tagline}
          </p>
        </div>

        <div className="mt-1 flex items-center justify-between border-t border-neutral-100 pt-3 transition-colors duration-300 group-hover:border-white/20">
          <span className="font-sans text-xs font-medium text-blue-700 transition-colors duration-300 group-hover:text-white">
            Book a call now
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition-all duration-300 group-hover:border-white/60 group-hover:bg-white/10 group-hover:text-white">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}

/* -----------------------------------------------------------------------
 * Sold property card
 * — single column, grayscale image, "SOLD OUT" sticker centered.
 *   No link — there is no detail page for sold-out inventory.
 * ----------------------------------------------------------------------- */
function SoldPropertyCard({ prop }: { prop: Property }) {
  return (
    <div
      data-prop-card
      className="relative flex w-full flex-col overflow-hidden rounded-2xl border border-neutral-100 bg-white"
    >
      <div className="relative aspect-[21/9] w-full overflow-hidden">
        <Image
          src={prop.images[0]}
          alt={prop.name}
          fill
          sizes="100vw"
          className="object-cover grayscale"
        />

        {/* darken slightly so the sticker reads clearly */}
        <div className="absolute inset-0 bg-black/25" />

        {/* location pill */}
        <div className="absolute left-3 top-3">
          <span className="font-sans flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md">
            <MapPin className="h-3 w-3" />
            {prop.location}
          </span>
        </div>

        {/* SOLD OUT sticker, centered */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display -rotate-6 rounded-md border-4 border-white px-6 py-2 text-2xl tracking-[0.2em] text-white sm:text-3xl">
            SOLD OUT
          </span>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display text-xl text-neutral-900 sm:text-2xl">{prop.name}</h3>
        <p className="font-sans mt-1 text-xs tracking-wide text-neutral-400">{prop.location}</p>
      </div>
    </div>
  );
}

/* -----------------------------------------------------------------------
 * Main section
 * ----------------------------------------------------------------------- */
export default function PropertiesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from("[data-prop-headline] span", {
        yPercent: 115,
        duration: 1,
        ease: "power4.out",
        stagger: 0.06,
        scrollTrigger: { trigger: "[data-prop-headline]", start: "top 80%" },
      });
      gsap.from("[data-sold-headline] span", {
        yPercent: 115,
        duration: 1,
        ease: "power4.out",
        stagger: 0.06,
        scrollTrigger: { trigger: "[data-sold-headline]", start: "top 80%" },
      });

      gsap.utils.toArray<HTMLElement>("[data-prop-card]").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 56, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <article ref={sectionRef} id="properties" className="w-full bg-white">
      {/* Active listings */}
      <section className="mx-auto max-w-6xl px-4 pb-14 pt-12 sm:px-6 lg:pt-16">
        <div className="mb-8">
          <h2
            data-prop-headline
            className="font-display text-5xl leading-[0.9] text-neutral-950 sm:text-6xl lg:text-7xl"
          >
            <span className="block overflow-hidden"><span className="block">EXPLORE OUR</span></span>
            <span className="block overflow-hidden"><span className="block">LATEST PROPERTIES</span></span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {ACTIVE_PROPERTIES.map((prop) => (
            <ActivePropertyCard key={prop.id} prop={prop} />
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="h-px w-full bg-neutral-100" />
      </div>

      {/* Sold properties */}
      <section className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 lg:pb-28">
        <div className="mb-8">
          <h2
            data-sold-headline
            className="font-display text-5xl leading-[0.9] text-neutral-950 sm:text-6xl lg:text-7xl"
          >
            <span className="block overflow-hidden"><span className="block">SOLD PROPERTIES</span></span>
          </h2>
        </div>

        <div className="flex flex-col gap-6">
          {SOLD_PROPERTIES.map((prop) => (
            <SoldPropertyCard key={prop.id} prop={prop} />
          ))}
        </div>
      </section>
    </article>
  );
}