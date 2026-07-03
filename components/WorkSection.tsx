// "use client";

// import { useRef, useLayoutEffect, useState } from "react";
// import Image from "next/image";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
// import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
// import useMediaQuery from "@/lib/useMediaQuery";

// gsap.registerPlugin(ScrollTrigger);

// const WORK_CARDS = [
//   {
//     title: "Exterior Design",
//     copy: "A selection of architectural works defined by clarity, context, and thoughtful spatial composition across diverse environments.",
//   },
//   {
//     title: "Estate Development",
//     copy: "Each project reflects a careful balance between concept, function, and material expression guided by architectural intent.",
//   },
//   {
//     title: "Construction Building",
//     copy: "From initial concept to final execution, our work evolves through structured design thinking and technical precision.",
//   },
// ];

// export default function WorkSection() {
//   const isMobile = useMediaQuery("(max-width: 767px)");
//   return (
//     <section id="services" className="relative w-full bg-neutral-950">
//       {isMobile ? <WorkMobile /> : <WorkDesktop />}
//     </section>
//   );
// }

// /* ----------------------------- Desktop: pinned scroll reveal ----------------------------- */

// function WorkDesktop() {
//   const sectionRef = useRef<HTMLDivElement>(null);
//   const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

//   useLayoutEffect(() => {
//     const ctx = gsap.context(() => {
//       const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
//       gsap.set(cards, {
//         y: 90,
//         opacity: 0,
//       });

//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: "top top",
//           end: "+=180%",
//           scrub: 1,
//           pin: true,
//           anticipatePin: 1,
//         },
//       });

//       cards.forEach((card, i) => {
//         tl.to(
//           card,
//           { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
//           i === 0 ? 0 : "+=0.15"
//         );
//       });
//     }, sectionRef);

//     return () => ctx.revert();
//   }, []);

//   return (
//     <div ref={sectionRef} className="relative h-screen w-full overflow-hidden">
//       <Image
//         src="/images/work-house.png"
//         alt="Modern hillside residence at dusk"
//         fill
//         priority
//         sizes="100vw"
//         className="object-cover"
//       />
//       <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40" />

//       <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center px-6 pt-16 text-center">
//         <p className="font-sans text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
//           Our Work Design
//         </p>
//         <h2 className="font-display mt-3 max-w-3xl text-4xl leading-[0.95] text-white sm:text-5xl lg:text-6xl">
//           We develop quality real estate projects
//         </h2>

//         {/* Stacked, offset cards revealed one-by-one as the section is pinned */}
//         <div className="relative mt-10 w-full max-w-md flex-1">
//           {WORK_CARDS.map((card, i) => (
//             <div
//               key={card.title}
//               ref={(el) => {
//                 cardRefs.current[i] = el;
//               }}
//               className="absolute left-1/2 w-full max-w-sm rounded-2xl bg-white p-6 text-left shadow-2xl shadow-black/30"
//               style={{
//                 top: `${i * 130}px`,
//                 zIndex: i,
//                 transform: `translateX(-50%) rotate(${i % 2 === 0 ? -10 : 10}deg)`,
//               }}
//             >
//               <h3 className="font-display text-lg tracking-wide text-neutral-900">
//                 {card.title.toUpperCase()}
//               </h3>
//               <p className="font-sans mt-3 text-sm leading-relaxed text-neutral-600">
//                 {card.copy}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }

// /* ----------------------------- Mobile: draggable flip stack ----------------------------- */

// function WorkMobile() {
//   const [order, setOrder] = useState([0, 1, 2]);

//   const handleDragEnd = (i: number, info: PanInfo) => {
//     const threshold = 90;
//     if (Math.abs(info.offset.x) > threshold || Math.abs(info.velocity.x) > 500) {
//       // Send the swiped card to the back of the stack
//       setOrder((prev) => [...prev.filter((idx) => idx !== i), i]);
//     }
//   };

//   return (
//     <div className="relative w-full overflow-hidden px-6 pb-20 pt-16">
//       <Image
//         src="/images/work-house.png"
//         alt="Modern hillside residence at dusk"
//         fill
//         sizes="100vw"
//         className="object-cover"
//       />
//       <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50" />

//       <div className="relative z-10 text-center">
//         <p className="font-sans text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
//           Our Work Design
//         </p>
//         <h2 className="font-display mt-3 text-4xl leading-[0.95] text-white">
//           We develop quality real estate projects
//         </h2>
//         <p className="font-sans mt-4 text-xs text-white/70">
//           Drag a card to flip through the projects
//         </p>
//       </div>

//       <div className="relative mx-auto mt-10 h-72 w-full max-w-sm">
//         {order.map((cardIndex, stackPos) => (
//           <FlipCard
//             key={cardIndex}
//             card={WORK_CARDS[cardIndex]}
//             stackPos={stackPos}
//             onDragEnd={(info) => handleDragEnd(cardIndex, info)}
//             draggable={stackPos === order.length }

//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// function FlipCard({
//   card,
//   stackPos,
//   onDragEnd,
//   draggable,
// }: {
//   card: { title: string; copy: string };
//   stackPos: number;
//   onDragEnd: (info: PanInfo) => void;
//   draggable: boolean;
// }) {
//   const baseRotate = stackPos % 2 === 0 ? -10 : 10;
//   const x = useMotionValue(0);
//   const rotate = useTransform(x, [-200, 200], [baseRotate - 8, baseRotate + 8]);
//   // Cards behind the top one sit slightly smaller/offset, like a real stack
//   const depthFromTop = stackPos === 2 ? 0 : stackPos === 1 ? 1 : 2;

//   return (
//     <motion.div
//       className="absolute inset-0 cursor-grab rounded-2xl bg-white p-6 text-left shadow-2xl shadow-black/40 active:cursor-grabbing"
//       style={{
//         x: draggable ? x : 0,
//         rotate: draggable ? rotate : 0,
//         zIndex: stackPos,
//       }}
//       animate={{
//         scale: 1 - depthFromTop * 0.05,
//         y: depthFromTop * 14,
//       }}
//       transition={{ type: "spring", stiffness: 300, damping: 26 }}
//       drag={draggable ? "x" : false}
//       dragElastic={0.6}
//       onDragEnd={(_, info) => onDragEnd(info)}
//     >
//       <h3 className="font-display text-lg tracking-wide text-neutral-900">
//         {card.title.toUpperCase()}
//       </h3>
//       <p className="font-sans mt-3 text-sm leading-relaxed text-neutral-600">
//         {card.copy}
//       </p>
//     </motion.div>
//   );
// }






"use client";

import { useRef, useLayoutEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { motion, useMotionValue, useTransform, type PanInfo } from "framer-motion";
import useMediaQuery from "@/lib/useMediaQuery";

gsap.registerPlugin(ScrollTrigger);

const WORK_CARDS = [
  {
    title: "Exterior Design",
    copy: "A selection of architectural works defined by clarity, context, and thoughtful spatial composition across diverse environments.",
  },
  {
    title: "Estate Development",
    copy: "Each project reflects a careful balance between concept, function, and material expression guided by architectural intent.",
  },
  {
    title: "Construction Building",
    copy: "From initial concept to final execution, our work evolves through structured design thinking and technical precision.",
  },
];

export default function WorkSection() {
  const isMobile = useMediaQuery("(max-width: 767px)");
  return (
    <section id="services" className="relative w-full bg-neutral-950">
      {isMobile ? <WorkMobile /> : <WorkDesktop />}
    </section>
  );
}

/* ─── Desktop: pinned scroll reveal ──────────────────────────────────────── */
function WorkDesktop() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      gsap.set(cards, { y: 90, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=180%",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      cards.forEach((card, i) => {
        tl.to(
          card,
          { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" },
          i === 0 ? 0 : "+=0.15"
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="relative h-screen w-full overflow-hidden">
      <Image
        src="/images/work-house.png"
        alt="Modern hillside residence at dusk"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40" />

      <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col items-center px-6 pt-16 text-center">
        <p className="font-sans text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
          Our Work Design
        </p>
        <h2 className="font-display mt-3 max-w-3xl text-4xl leading-[0.95] text-white sm:text-5xl lg:text-6xl">
          We develop quality real estate projects
        </h2>

        <div className="relative mt-10 w-full max-w-md flex-1">
          {WORK_CARDS.map((card, i) => (
            <div
              key={card.title}
              ref={(el) => { cardRefs.current[i] = el; }}
              className="absolute left-1/2 w-full max-w-sm rounded-2xl bg-white p-6 text-left shadow-2xl shadow-black/30"
              style={{
                top: `${i * 130}px`,
                zIndex: i,
                transform: `translateX(-50%) rotate(${i % 2 === 0 ? -10 : 10}deg)`,
              }}
            >
              <h3 className="font-display text-lg tracking-wide text-neutral-900">
                {card.title.toUpperCase()}
              </h3>
              <p className="font-sans mt-3 text-sm leading-relaxed text-neutral-600">
                {card.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Mobile: draggable flip stack ───────────────────────────────────────── */
function WorkMobile() {
  // `order` holds card indices from BACK → FRONT. Last element = top card.
  const [order, setOrder] = useState([0, 1, 2]);

  const handleDragEnd = (cardIndex: number, info: PanInfo) => {
    const threshold = 80;
    if (Math.abs(info.offset.x) > threshold || Math.abs(info.velocity.x) > 500) {
      // Move this card to the back of the stack
      setOrder((prev) => {
        const next = prev.filter((idx) => idx !== cardIndex);
        return [cardIndex, ...next];          // push to back (index 0)
      });
    }
  };

  return (
    <div className="relative w-full overflow-hidden px-6 pb-20 pt-16">
      <Image
        src="/images/work-house.png"
        alt="Modern hillside residence at dusk"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/50" />

      <div className="relative z-10 text-center">
        <p className="font-sans text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
          Our Work Design
        </p>
        <h2 className="font-display mt-3 text-4xl leading-[0.95] text-white">
          We develop quality real estate projects
        </h2>
        <p className="font-sans mt-3 text-xs text-white/60">
          Swipe a card left or right ↔
        </p>
      </div>

      <div className="relative mx-auto mt-10 h-64 w-full max-w-sm">
        {order.map((cardIndex, stackPos) => {
          // stackPos 0 = back of stack, last index = front (top) card
          const isTop = stackPos === order.length - 1;   // ← THE FIX
          const depthFromTop = order.length - 1 - stackPos; // 0 = top, 1 = mid, 2 = back
          return (
            <FlipCard
              key={cardIndex}
              card={WORK_CARDS[cardIndex]}
              depthFromTop={depthFromTop}
              isTop={isTop}
              onDragEnd={(info) => handleDragEnd(cardIndex, info)}
            />
          );
        })}
      </div>
    </div>
  );
}

function FlipCard({
  card,
  depthFromTop,
  isTop,
  onDragEnd,
}: {
  card: { title: string; copy: string };
  depthFromTop: number;     // 0 = top card, 1 = middle, 2 = back
  isTop: boolean;
  onDragEnd: (info: PanInfo) => void;
}) {
  const x = useMotionValue(0);
  // Natural tilt per depth: top = slight left, middle = right, back = left
  const baseTilt = depthFromTop === 0 ? -3 : depthFromTop === 1 ? 4 : -6;
  // While dragging the top card, exaggerate the tilt with drag distance
  const dragRotate = useTransform(x, [-220, 220], [-18, 18]);

  return (
    <motion.div
      className="absolute inset-0 cursor-grab rounded-2xl bg-white p-6 text-left shadow-2xl shadow-black/40 active:cursor-grabbing"
      style={{
        x: isTop ? x : 0,
        rotate: isTop ? dragRotate : baseTilt,
        zIndex: 10 - depthFromTop,   // top card always highest z
      }}
      animate={{
        scale: 1 - depthFromTop * 0.045,
        y: depthFromTop * 13,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      drag={isTop ? "x" : false}          // ← only the TOP card drags
      dragElastic={0.55}
      dragConstraints={{ left: 0, right: 0 }}
      onDragEnd={(_, info) => onDragEnd(info)}
      whileDrag={{ cursor: "grabbing" }}
    >
      <h3 className="font-display text-xl tracking-wide text-neutral-900">
        {card.title.toUpperCase()}
      </h3>
      <p className="font-sans mt-3 text-sm leading-relaxed text-neutral-600">
        {card.copy}
      </p>

      {/* Subtle swipe hint on the top card */}
      {depthFromTop === 0 && (
        <div className="mt-4 flex items-center gap-1.5">
          <span className="font-sans text-[11px] text-neutral-400">swipe to next</span>
          <span className="text-[11px] text-neutral-300">→</span>
        </div>
      )}
    </motion.div>
  );
}