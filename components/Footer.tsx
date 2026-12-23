import Logo from "./Logo";

const columns = [
  { title: "Company", links: ["About us", "Team", "Careers", "Contact"] },
  { title: "Invest", links: ["Farm shares", "How it works", "Pricing", "Log in"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security"] },
];

const hrefs: Record<string, string> = {
  Contact: "#contact",
  "Farm shares": "#farm-shares",
  "How it works": "#how-it-works",
};

export default function Footer() {
  return (
    <footer className="bg-cream-deep">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs leading-relaxed text-ink-soft">
              Online self-service applications and educational materials for
              farmers, ranchers, private foresters and agricultural producers.
            </p>
            <p className="mt-4 text-sm text-ink-soft">
              Write to{" "}
              <a href="mailto:info@zoufarm.com" className="font-medium text-forest hover:underline">
                info@zoufarm.com
              </a>
            </p>
          </div>
          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h3 className="font-semibold text-forest">{c.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href={hrefs[l] ?? "#top"} className="text-ink-soft transition-colors hover:text-forest">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-forest/15 pt-6 text-sm text-ink-soft sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} Zou · Humura Projects. All rights reserved.</p>
          <p>Demo site: the contact form does not send email.</p>
        </div>
      </div>
    </footer>
  );
}
