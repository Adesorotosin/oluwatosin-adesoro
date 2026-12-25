"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const previews = [
  { src: "/projects/Goalhyke.jpg", alt: "GoalHyke product design", className: "left-[8%] top-[29%] w-[34%] rotate-[-9deg]", delay: 0.9 },
  { src: "/projects/Letsellify.jpg", alt: "Letsellify e-commerce design", className: "right-[8%] top-[24%] w-[35%] rotate-[8deg]", delay: 1.08 },
  { src: "/projects/contrihub-3d-graphic.png", alt: "ContriHub fintech design", className: "left-[34%] top-[48%] w-[32%] rotate-[2deg]", delay: 1.25 },
];

export function PortfolioEntrance() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("portfolio-door-intro-seen") === "1") {
        setVisible(false);
        return;
      }
      window.sessionStorage.setItem("portfolio-door-intro-seen", "1");
    } catch {
      // If storage is unavailable, the intro still plays for this visit.
    }

    const timeout = window.setTimeout(() => setVisible(false), reduceMotion ? 450 : 3450);
    return () => window.clearTimeout(timeout);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[100] overflow-hidden bg-[#080808]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.7, 0, 0.3, 1] } }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-full w-full [perspective:1800px]">
              {!reduceMotion && (
                <div className="absolute inset-0 z-10">
                  {previews.map((preview) => (
                    <motion.div
                      key={preview.src}
                      className={`absolute ${preview.className} aspect-[4/3] overflow-hidden rounded-md border border-white/15 bg-[#151515] shadow-[0_24px_90px_rgba(0,0,0,0.65)]`}
                      initial={{ opacity: 0, y: 70, scale: 0.72, rotate: 0 }}
                      animate={{ opacity: [0, 1, 1], y: [70, 0, -10], scale: [0.72, 1, 1], rotate: preview.className.includes("rotate-[-9") ? -9 : preview.className.includes("rotate-[8") ? 8 : 2 }}
                      transition={{ duration: 1.05, delay: preview.delay, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Image src={preview.src} alt={preview.alt} fill sizes="(max-width: 768px) 38vw, 30vw" className="object-cover" priority />
                    </motion.div>
                  ))}
                </div>
              )}

              <motion.div
                className="absolute inset-y-0 left-0 z-20 w-1/2 origin-left border-r border-white/10 bg-[linear-gradient(115deg,#171717_0%,#0d0d0d_48%,#202020_100%)] shadow-[18px_0_60px_rgba(0,0,0,0.45)]"
                style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                initial={{ rotateY: 0 }}
                animate={{ rotateY: reduceMotion ? 0 : -108 }}
                transition={{ duration: 1.35, delay: reduceMotion ? 0 : 1.05, ease: [0.7, 0, 0.25, 1] }}
              >
                <div className="absolute inset-y-0 right-5 w-px bg-white/10 sm:right-8" />
                <div className="absolute right-5 top-1/2 h-12 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#d7c6a1] to-[#756447] shadow-[0_0_18px_rgba(215,198,161,0.25)] sm:right-8" />
              </motion.div>

              <motion.div
                className="absolute inset-y-0 right-0 z-20 w-1/2 origin-right border-l border-white/10 bg-[linear-gradient(245deg,#171717_0%,#0d0d0d_48%,#202020_100%)] shadow-[-18px_0_60px_rgba(0,0,0,0.45)]"
                style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                initial={{ rotateY: 0 }}
                animate={{ rotateY: reduceMotion ? 0 : 108 }}
                transition={{ duration: 1.35, delay: reduceMotion ? 0 : 1.05, ease: [0.7, 0, 0.25, 1] }}
              >
                <div className="absolute inset-y-0 left-5 w-px bg-white/10 sm:left-8" />
                <div className="absolute left-5 top-1/2 h-12 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#d7c6a1] to-[#756447] shadow-[0_0_18px_rgba(215,198,161,0.25)] sm:left-8" />
              </motion.div>

              <motion.div
                className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center"
                initial={{ opacity: 1 }}
                animate={{ opacity: reduceMotion ? 0 : [1, 1, 0], y: reduceMotion ? -8 : [0, 0, -14] }}
                transition={{ duration: 1.15, delay: reduceMotion ? 0 : 0.65, ease: "easeInOut" }}
              >
                <span className="mb-3 text-[10px] font-medium uppercase tracking-[0.42em] text-[#c8b895] sm:text-xs">Oluwatosin Adesoro</span>
                <span className="font-heading text-3xl tracking-tight text-white sm:text-5xl">A world of ideas.</span>
                <span className="mt-3 text-[9px] uppercase tracking-[0.32em] text-white/45 sm:text-[10px]">Step inside</span>
              </motion.div>

              <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,rgba(195,164,112,0.2)_0%,rgba(8,8,8,0)_52%)]" />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
