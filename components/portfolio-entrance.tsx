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
  const activeProject = Math.min(projects.length - 1, Math.floor((progress / 100) * projects.length));
  const project = projects[activeProject];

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
                <div className="absolute inset-0 z-10 flex items-center justify-center px-6 pb-12 pt-16 sm:px-12">
                  <div className="w-full max-w-3xl">
                    <div className="relative mx-auto aspect-[16/9] w-full max-h-[58vh] overflow-hidden rounded-lg border border-white/15 bg-[#151515] shadow-[0_24px_90px_rgba(0,0,0,0.65)]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={project.src}
                          className="absolute inset-0"
                          initial={{ opacity: 0, scale: 1.045, x: 28 }}
                          animate={{ opacity: 1, scale: 1, x: 0 }}
                          exit={{ opacity: 0, scale: 0.97, x: -24 }}
                          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <Image src={project.src} alt={project.alt} fill sizes="(max-width: 768px) 90vw, 760px" className="object-cover" priority />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10" />
                          <div className="absolute bottom-5 left-5 text-left sm:bottom-8 sm:left-8">
                            <p className="text-[9px] uppercase tracking-[0.3em] text-white/60 sm:text-[10px]">{project.category}</p>
                            <h2 className="mt-1 font-heading text-2xl text-white sm:text-4xl">{project.name}</h2>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="mx-auto mt-7 flex w-full max-w-xl items-center gap-4 sm:mt-9">
                      <div className="h-[2px] flex-1 overflow-hidden bg-white/15">
                        <motion.div className="h-full bg-[#c8b895]" style={{ width: `${progress}%` }} />
                      </div>
                      <span className="w-12 text-right font-mono text-sm tabular-nums text-[#c8b895] sm:text-base">
                        {Math.round(progress)}%
                      </span>
                    </div>
                    <p className="mt-3 text-center text-[9px] uppercase tracking-[0.32em] text-white/45 sm:text-[10px]">
                      A glimpse of what I create
                    </p>
                  </div>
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
