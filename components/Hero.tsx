"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import FieldScene from "./FieldScene";

export default function Hero() {
  const reduce = useReducedMotion();
  const item = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay },
  });

  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-20 h-full bg-gradient-to-b from-cream via-[#f1ead4] to-[#eadfbf]" />
      <div
        aria-hidden="true"
        className="absolute -z-10 hidden h-56 w-56 rounded-full sm:block bg-[radial-gradient(circle_at_50%_50%,#ffd98a_0%,#f3c25a_60%,#e7b24b_100%)] shadow-[0_0_0_40px_rgba(243,194,90,0.14)] right-[8%] top-[42%] sm:h-64 sm:w-64 lg:right-[12%] lg:top-[30%]"
      />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[150px] sm:h-[220px] lg:h-[300px]">
        <FieldScene className="h-full w-full" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-[180px] pt-12 sm:px-8 sm:pb-[250px] sm:pt-16 lg:pb-[300px] lg:pt-16">
        <div className="max-w-3xl">
          <motion.p {...item(0)} className="mb-5 inline-flex items-center gap-2 rounded-full border border-forest/15 bg-cream px-3.5 py-1.5 text-sm font-medium text-pine">
            <span className="h-2 w-2 rounded-full bg-moss" aria-hidden="true" />
            Season 2026 farm shares are open
          </motion.p>
          <motion.h1
            {...item(0.08)}
            className="font-display text-[2.9rem] font-medium leading-[1.02] tracking-[-0.02em] text-forest sm:text-6xl lg:text-7xl"
          >
            A new way to invest in agriculture
          </motion.h1>
          <motion.p {...item(0.18)} className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            Zou gives farmers, ranchers, private foresters and agricultural producers
            working capital, and gives you a real stake in the harvest. Pick a farm,
            reserve a share, follow the season.
          </motion.p>
          <motion.div {...item(0.28)} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#farm-shares"
              className="rounded-full bg-forest px-6 py-3.5 text-base font-semibold text-cream shadow-[0_10px_30px_-12px_rgba(23,51,36,0.6)] transition-colors hover:bg-pine"
            >
              Browse farm shares
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-cream/70 px-6 py-3.5 text-base font-semibold text-forest transition-colors hover:bg-cream"
            >
              See how it works
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
          <motion.dl {...item(0.4)} className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-forest/15 pt-6">
            {[
              ["$25", "minimum share"],
              ["4–60", "month seasons"],
              ["10–22%", "target return"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-2xl font-medium text-forest sm:text-3xl">{v}</dd>
                <dd className="mt-0.5 text-sm text-ink-soft">{l}</dd>
              </div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
