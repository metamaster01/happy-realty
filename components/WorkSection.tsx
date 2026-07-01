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

/* ----------------------------- Desktop: pinned scroll reveal ----------------------------- */

function WorkDesktop() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean) as HTMLDivElement[];
      gsap.set(cards, {
        y: 90,
        opacity: 0,
      });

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

        {/* Stacked, offset cards revealed one-by-one as the section is pinned */}
        <div className="relative mt-10 w-full max-w-md flex-1">
          {WORK_CARDS.map((card, i) => (
            <div
              key={card.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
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

/* ----------------------------- Mobile: draggable flip stack ----------------------------- */

function WorkMobile() {
  const [order, setOrder] = useState([0, 1, 2]);

  const handleDragEnd = (i: number, info: PanInfo) => {
    const threshold = 90;
    if (Math.abs(info.offset.x) > threshold || Math.abs(info.velocity.x) > 500) {
      // Send the swiped card to the back of the stack
      setOrder((prev) => [...prev.filter((idx) => idx !== i), i]);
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
        <p className="font-sans mt-4 text-xs text-white/70">
          Drag a card to flip through the projects
        </p>
      </div>

      <div className="relative mx-auto mt-10 h-72 w-full max-w-sm">
        {order.map((cardIndex, stackPos) => (
          <FlipCard
            key={cardIndex}
            card={WORK_CARDS[cardIndex]}
            stackPos={stackPos}
            onDragEnd={(info) => handleDragEnd(cardIndex, info)}
            draggable={stackPos === order.length - 1}

          />
        ))}
      </div>
    </div>
  );
}

function FlipCard({
  card,
  stackPos,
  onDragEnd,
  draggable,
}: {
  card: { title: string; copy: string };
  stackPos: number;
  onDragEnd: (info: PanInfo) => void;
  draggable: boolean;
}) {
  const baseRotate = stackPos % 2 === 0 ? -10 : 10;
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [baseRotate - 8, baseRotate + 8]);
  // Cards behind the top one sit slightly smaller/offset, like a real stack
  const depthFromTop = stackPos === 2 ? 0 : stackPos === 1 ? 1 : 2;

  return (
    <motion.div
      className="absolute inset-0 cursor-grab rounded-2xl bg-white p-6 text-left shadow-2xl shadow-black/40 active:cursor-grabbing"
      style={{
        x: draggable ? x : 0,
        rotate: draggable ? rotate : 0,
        zIndex: stackPos,
      }}
      animate={{
        scale: 1 - depthFromTop * 0.05,
        y: depthFromTop * 14,
      }}
      transition={{ type: "spring", stiffness: 300, damping: 26 }}
      drag={draggable ? "x" : false}
      dragElastic={0.6}
      onDragEnd={(_, info) => onDragEnd(info)}
    >
      <h3 className="font-display text-lg tracking-wide text-neutral-900">
        {card.title.toUpperCase()}
      </h3>
      <p className="font-sans mt-3 text-sm leading-relaxed text-neutral-600">
        {card.copy}
      </p>
    </motion.div>
  );
}