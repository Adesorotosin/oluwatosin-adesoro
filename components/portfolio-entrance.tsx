"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const projects = [
  { src: "/projects/Goalhyke.jpg", alt: "GoalHyke product design", name: "GoalHyke", category: "Product design" },
  { src: "/projects/Letsellify.jpg", alt: "Letsellify e-commerce design", name: "Letsellify", category: "E-commerce experience" },
  { src: "/projects/contrihub-3d-graphic.png", alt: "ContriHub fintech design", name: "ContriHub", category: "Fintech experience" },
];

const DOOR_OPEN_DURATION = 2400;
const DOOR_OPEN_DELAY = 1400;
const SHOWCASE_DURATION = 6600;
const SHOWCASE_START = DOOR_OPEN_DELAY + DOOR_OPEN_DURATION;

export function PortfolioEntrance() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);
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

    if (reduceMotion) {
      const timeout = window.setTimeout(() => setVisible(false), 450);
      return () => window.clearTimeout(timeout);
    }

    let progressInterval: number | undefined;
    const start = window.setTimeout(() => {
      const startedAt = Date.now();
      progressInterval = window.setInterval(() => {
        const nextProgress = Math.min(100, ((Date.now() - startedAt) / SHOWCASE_DURATION) * 100);
        setProgress(nextProgress);
        if (nextProgress >= 100 && progressInterval !== undefined) window.clearInterval(progressInterval);
      }, 40);
    }, SHOWCASE_START);

    const finish = window.setTimeout(
      () => setVisible(false),
      SHOWCASE_START + SHOWCASE_DURATION + 850,
    );

    return () => {
      window.clearTimeout(start);
      window.clearTimeout(finish);
      if (progressInterval !== undefined) window.clearInterval(progressInterval);
    };
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[100] overflow-hidden bg-[#080808]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.85, ease: [0.7, 0, 0.3, 1] } }}
          aria-hidden="true"
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative h-full w-full [perspective:1800px]">
              {!reduceMotion && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-4 pt-12">
                  <div className="relative flex w-full max-w-[560px] items-center justify-center">
                    <div className="relative aspect-square w-[min(88vw,560px)]">
                      <div className="absolute inset-[9%] rounded-full border border-white/[0.08]" />
                      <div className="absolute inset-[22%] rounded-full border border-white/[0.06]" />

                      <motion.div
                        className="absolute inset-0"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 8.4, ease: "linear", repeat: Infinity }}
                      >
                        {projects.map((item, index) => (
                          <div
                            key={item.src}
                            className="absolute left-1/2 top-1/2"
                            style={{
                              transform: `rotate(${index * 120}deg) translateY(-clamp(90px, 23vw, 160px))`,
                            }}
                          >
                            <div
                              className="relative h-[156px] w-[88px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[1.35rem] border border-white/30 bg-[#171717] p-[4px] shadow-[0_18px_55px_rgba(0,0,0,0.55)] sm:h-[228px] sm:w-[128px] sm:rounded-[1.8rem] sm:p-[5px]"
                              style={{ transform: `rotate(-${index * 120}deg)` }}
                            >
                              <div className="relative h-full w-full overflow-hidden rounded-[1rem] bg-[#222] sm:rounded-[1.35rem]">
                                <Image
                                  src={item.src}
                                  alt={item.alt}
                                  fill
                                  sizes="(max-width: 640px) 88px, 128px"
                                  className="object-cover"
                                  priority
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
                                <div className="absolute inset-x-1 bottom-2 text-center sm:bottom-3">
                                  <p className="text-[7px] font-medium uppercase tracking-[0.12em] text-white/65 sm:text-[9px]">{item.category}</p>
                                  <p className="mt-0.5 text-[10px] font-semibold text-white sm:text-sm">{item.name}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </motion.div>

                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <span className="font-heading text-[3.25rem] font-bold leading-none tracking-[-0.075em] text-white sm:text-7xl">
                          {Math.round(progress)}%
                        </span>
                        <span className="mt-2 text-[8px] font-medium uppercase tracking-[0.28em] text-[#c8b895] sm:mt-3 sm:text-[10px]">
                          Selected work
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-1 text-center text-[9px] uppercase tracking-[0.3em] text-white/40 sm:mt-2 sm:text-[10px]">
                    A glimpse of what I create
                  </p>
                </div>
              )}

              <motion.div
                className="absolute inset-y-0 left-0 z-20 w-1/2 origin-left border-r border-white/10 bg-[linear-gradient(115deg,#171717_0%,#0d0d0d_48%,#202020_100%)] shadow-[18px_0_60px_rgba(0,0,0,0.45)]"
                style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                initial={{ rotateY: 0 }}
                animate={{ rotateY: reduceMotion ? 0 : -108 }}
                transition={{ duration: DOOR_OPEN_DURATION / 1000, delay: reduceMotion ? 0 : DOOR_OPEN_DELAY / 1000, ease: [0.7, 0, 0.25, 1] }}
              >
                <div className="absolute inset-y-0 right-5 w-px bg-white/10 sm:right-8" />
                <div className="absolute right-5 top-1/2 h-12 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#d7c6a1] to-[#756447] shadow-[0_0_18px_rgba(215,198,161,0.25)] sm:right-8" />
              </motion.div>

              <motion.div
                className="absolute inset-y-0 right-0 z-20 w-1/2 origin-right border-l border-white/10 bg-[linear-gradient(245deg,#171717_0%,#0d0d0d_48%,#202020_100%)] shadow-[-18px_0_60px_rgba(0,0,0,0.45)]"
                style={{ transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                initial={{ rotateY: 0 }}
                animate={{ rotateY: reduceMotion ? 0 : 108 }}
                transition={{ duration: DOOR_OPEN_DURATION / 1000, delay: reduceMotion ? 0 : DOOR_OPEN_DELAY / 1000, ease: [0.7, 0, 0.25, 1] }}
              >
                <div className="absolute inset-y-0 left-5 w-px bg-white/10 sm:left-8" />
                <div className="absolute left-5 top-1/2 h-12 w-1 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#d7c6a1] to-[#756447] shadow-[0_0_18px_rgba(215,198,161,0.25)] sm:left-8" />
              </motion.div>

              <motion.div
                className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center"
                initial={{ opacity: 1 }}
                animate={{ opacity: reduceMotion ? 0 : [1, 1, 0], y: reduceMotion ? -8 : [0, 0, -14] }}
                transition={{ duration: 1.8, delay: reduceMotion ? 0 : 1, ease: "easeInOut" }}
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
