import { steps } from "@/lib/data";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="how-it-works" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
          <Reveal>
            <h2 className="font-display text-4xl font-medium leading-tight text-forest sm:text-5xl">
              How it works
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              Take your place in the supply chain and back agribusiness projects
              that stand on good land, family heritage and real expertise, not just
              on Zou.
            </p>
            <div className="mt-10 hidden lg:block">
              <svg viewBox="0 0 400 260" className="w-full max-w-sm" aria-hidden="true">
                <rect width="400" height="260" rx="24" fill="#e9e2cc" />
                <path d="M0 200 C 100 160, 200 170, 400 150 L400 260 L0 260Z" fill="#4f7a3a" />
                <path d="M0 230 C 120 210, 240 220, 400 205 L400 260 L0 260Z" fill="#173324" />
                <circle cx="310" cy="80" r="34" fill="#d9a441" />
                {[60, 110, 160, 210, 260].map((x, i) => (
                  <g key={x} transform={`translate(${x} ${200 - i * 3})`}>
                    <path d="M0 0V-34" stroke="#b9d96a" strokeWidth="3" strokeLinecap="round" />
                    <path d="M0 -16c-10-2-14-10-10-18 8 2 12 8 10 18z" fill="#b9d96a" />
                    <path d="M0 -22c10-2 14-10 10-18-8 2-12 8-10 18z" fill="#d6e89a" />
                  </g>
                ))}
              </svg>
            </div>
          </Reveal>
          <ol className="relative space-y-10 border-l border-forest/15 pl-8">
            {steps.map((s, i) => (
              <li key={s.title} className="relative">
                <Reveal delay={i * 0.08}>
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.6rem] top-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-forest font-display text-sm font-semibold text-cream"
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-display text-2xl font-medium text-forest">{s.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-ink-soft">{s.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
