"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import Reveal from "./Reveal";

export default function Testimonials() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const t = testimonials[i];
  const go = (d: number) => setI((v) => (v + d + testimonials.length) % testimonials.length);

  return (
    <section id="stories" className="bg-cream-deep py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
            What investors and farmers say about Zou
          </h2>
        </Reveal>

        <Reveal className="mt-12">
          <div className="relative overflow-hidden rounded-3xl bg-forest p-8 text-cream sm:p-12">
            <Quote className="absolute right-8 top-8 h-16 w-16 text-sprout/30" aria-hidden="true" />
            <div aria-live="polite" className="min-h-[14rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.figure
                  key={t.name}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduce ? undefined : { opacity: 0, x: -24 }}
                  transition={{ duration: 0.35 }}
                >
                  <blockquote className="max-w-3xl font-display text-2xl leading-snug sm:text-3xl">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-sprout font-display text-base font-semibold text-forest"
                    >
                      {t.initials}
                    </span>
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      <span className="block text-sm text-cream/70">{t.role}</span>
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
            <div className="mt-8 flex items-center justify-between">
              <div className="flex gap-2" role="tablist" aria-label="Choose a story">
                {testimonials.map((x, idx) => (
                  <button
                    key={x.name}
                    type="button"
                    role="tab"
                    aria-selected={idx === i}
                    aria-label={`Story ${idx + 1}: ${x.name}`}
                    onClick={() => setI(idx)}
                    className={`h-2.5 rounded-full transition-all ${idx === i ? "w-8 bg-sprout" : "w-2.5 bg-cream/40 hover:bg-cream/70"}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => go(-1)} aria-label="Previous story" className="rounded-full border border-cream/30 p-2.5 transition-colors hover:bg-cream/10">
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <button type="button" onClick={() => go(1)} aria-label="Next story" className="rounded-full border border-cream/30 p-2.5 transition-colors hover:bg-cream/10">
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
