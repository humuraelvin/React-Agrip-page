import { Users, Sprout, HeartHandshake, Tractor, Store, CloudRain } from "lucide-react";
import { services } from "@/lib/data";
import Reveal from "./Reveal";

const icons = [Users, Sprout, HeartHandshake, Tractor, Store, CloudRain];

export default function Services() {
  return (
    <section id="services" className="relative bg-forest py-24 text-cream sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-4xl font-medium leading-tight sm:text-5xl">
            New opportunities, on both sides of the fence
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/75">
            We are the first crowdfunding platform in the region built only for
            agriculture. Investors get a stake in a real harvest; farmers get the
            capital, advice and buyers they need to grow.
          </p>
        </Reveal>
        <ul className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[i];
            return (
              <li key={s.title}>
                <Reveal delay={(i % 3) * 0.08}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sprout/15 text-sprout">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium">{s.title}</h3>
                  <p className="mt-3 leading-relaxed text-cream/75">{s.body}</p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
