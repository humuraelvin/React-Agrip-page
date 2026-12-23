"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MapPin, Clock, TrendingUp } from "lucide-react";
import { categories, farmShares, terms, type Category, type Term } from "@/lib/data";
import Reveal from "./Reveal";

const categoryArt: Record<Category, string> = {
  Crops: "from-[#c9d96a] to-[#6f9a47]",
  Livestock: "from-[#e4c27a] to-[#8a5a3a]",
  Forestry: "from-[#5f8b3f] to-[#173324]",
  Horticulture: "from-[#f0a75a] to-[#4f7a3a]",
};

function CategoryGlyph({ category }: { category: Category }) {
  switch (category) {
    case "Crops":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <path d="M32 58V22" stroke="#173324" strokeWidth="3" strokeLinecap="round" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(32 ${44 - i * 10})`}>
              <path d="M0 0c-10-2-16-8-16-16 8 0 14 6 16 16z" fill="#173324" opacity={0.85} />
              <path d="M0 0c10-2 16-8 16-16-8 0-14 6-16 16z" fill="#173324" opacity={0.85} />
            </g>
          ))}
        </svg>
      );
    case "Livestock":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <ellipse cx="32" cy="36" rx="16" ry="12" fill="#173324" />
          <circle cx="32" cy="24" r="9" fill="#173324" />
          <path d="M23 20l-6-6M41 20l6-6" stroke="#173324" strokeWidth="3" strokeLinecap="round" />
          <path d="M22 46v8M42 46v8M28 47v7M36 47v7" stroke="#173324" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "Forestry":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <path d="M32 6L18 28h8L16 44h12v12h8V44h12L38 28h8z" fill="#f4f0e3" />
        </svg>
      );
    case "Horticulture":
      return (
        <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
          <circle cx="32" cy="34" r="16" fill="#173324" />
          <path d="M32 18c-2-8 2-12 8-12-1 6-4 10-8 12z" fill="#173324" />
          <circle cx="26" cy="30" r="4" fill="#f4f0e3" opacity={0.6} />
        </svg>
      );
  }
}

export default function FarmShares() {
  const [category, setCategory] = useState<Category | "All">("All");
  const [term, setTerm] = useState<Term | "All">("All");
  const reduce = useReducedMotion();

  const list = useMemo(
    () =>
      farmShares.filter(
        (f) => (category === "All" || f.category === category) && (term === "All" || f.term === term)
      ),
    [category, term]
  );

  const pill = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
      active ? "bg-forest text-cream" : "bg-cream-deep text-ink hover:bg-forest/10"
    }`;

  return (
    <section id="farm-shares" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
              Invest at your convenience
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Short-term shares are ready for harvest in 4 to 9 months. Long-term shares
              back orchards, herds and forests that pay out for years.
            </p>
          </div>
          <p className="text-sm text-ink-soft" aria-live="polite">
            Showing {list.length} of {farmShares.length} farm shares
          </p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            <button type="button" className={pill(category === "All")} aria-pressed={category === "All"} onClick={() => setCategory("All")}>
              All
            </button>
            {categories.map((c) => (
              <button key={c} type="button" className={pill(category === c)} aria-pressed={category === c} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
          <div className="hidden h-6 w-px bg-forest/15 sm:block" aria-hidden="true" />
          <div role="group" aria-label="Filter by term" className="flex flex-wrap gap-2">
            <button type="button" className={pill(term === "All")} aria-pressed={term === "All"} onClick={() => setTerm("All")}>
              Any term
            </button>
            {terms.map((t) => (
              <button key={t} type="button" className={pill(term === t)} aria-pressed={term === t} onClick={() => setTerm(t)}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((f) => (
              <motion.li
                key={f.id}
                layout
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white/60"
              >
                <div className={`relative flex h-40 items-end justify-between bg-gradient-to-br ${categoryArt[f.category]} p-5`}>
                  <span className="rounded-full bg-cream/90 px-3 py-1 text-xs font-semibold text-forest">
                    {f.term} · {f.months} months
                  </span>
                  <CategoryGlyph category={f.category} />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm text-ink-soft">{f.farmer}</p>
                  <h3 className="mt-1 font-display text-2xl font-medium leading-snug text-forest">{f.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{f.summary}</p>
                  <dl className="mt-5 grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <dt className="flex items-center gap-1 text-ink-soft"><TrendingUp className="h-3.5 w-3.5" aria-hidden="true" />Target</dt>
                      <dd className="mt-0.5 font-semibold text-forest">{f.yieldPct}% / yr</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 text-ink-soft"><Clock className="h-3.5 w-3.5" aria-hidden="true" />From</dt>
                      <dd className="mt-0.5 font-semibold text-forest">${f.minimum}</dd>
                    </div>
                    <div>
                      <dt className="flex items-center gap-1 text-ink-soft"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />Region</dt>
                      <dd className="mt-0.5 truncate font-semibold text-forest">{f.region.replace(" Province", "")}</dd>
                    </div>
                  </dl>
                  <div className="mt-5">
                    <div className="flex justify-between text-xs text-ink-soft">
                      <span>{f.funded}% funded</span>
                      <span>{100 - f.funded}% available</span>
                    </div>
                    <div
                      role="progressbar"
                      aria-valuenow={f.funded}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${f.name} funding progress`}
                      className="mt-1.5 h-2 overflow-hidden rounded-full bg-cream-deep"
                    >
                      <div className="h-full rounded-full bg-moss" style={{ width: `${f.funded}%` }} />
                    </div>
                  </div>
                  <a
                    href={`#contact`}
                    data-share={f.id}
                    onClick={() => {
                      window.dispatchEvent(new CustomEvent("zou:reserve", { detail: f.name }));
                    }}
                    className="mt-6 inline-flex justify-center rounded-full border border-forest/20 px-5 py-2.5 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-cream"
                  >
                    Reserve a share
                  </a>
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && (
          <p className="mt-10 rounded-3xl border border-dashed border-forest/20 p-10 text-center text-ink-soft">
            No farm shares match those filters yet. Try another category or term.
          </p>
        )}
      </div>
    </section>
  );
}
