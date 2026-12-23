"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { farmShares } from "@/lib/data";
import Reveal from "./Reveal";

type Fields = { name: string; email: string; interest: string; amount: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", interest: "", amount: "", message: "" };

function validate(f: Fields): Errors {
  const e: Errors = {};
  if (f.name.trim().length < 2) e.name = "Enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "Enter a valid email address, like you@example.com.";
  if (!f.interest) e.interest = "Choose what you would like to talk about.";
  if (f.amount && (Number.isNaN(Number(f.amount)) || Number(f.amount) < 25)) e.amount = "Amounts start at $25.";
  if (f.message.trim().length < 10) e.message = "Tell us a little more (at least 10 characters).";
  return e;
}

export default function Contact() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  useEffect(() => {
    const onReserve = (e: Event) => {
      const name = (e as CustomEvent<string>).detail;
      setFields((f) => ({ ...f, interest: name, message: f.message || `I would like to reserve a share in ${name}.` }));
    };
    window.addEventListener("zou:reserve", onReserve);
    return () => window.removeEventListener("zou:reserve", onReserve);
  }, []);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const next = { ...fields, [k]: e.target.value };
    setFields(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k: keyof Fields) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(fields));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(fields);
    setErrors(errs);
    setTouched({ name: true, email: true, interest: true, amount: true, message: true });
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`field-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    window.setTimeout(() => setStatus("sent"), 900);
  };

  const input =
    "mt-1.5 w-full rounded-xl border bg-white/70 px-4 py-3 text-ink placeholder:text-ink-soft/60 transition-colors focus:border-forest focus:bg-white";
  const border = (k: keyof Fields) => (errors[k] && touched[k] ? "border-red-700" : "border-forest/20");

  return (
    <section id="contact" className="bg-forest py-24 text-cream sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <Reveal>
          <h2 className="font-display text-4xl font-medium leading-tight sm:text-5xl">
            The future of farm investing is Zou
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/75">
            Tell us what you want to grow, as an investor or a farmer, and a member
            of the team will reply within one working day.
          </p>
          <ul className="mt-10 space-y-4 text-cream/85">
            <li className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-sprout" aria-hidden="true" />
              <a href="mailto:info@zoufarm.com" className="hover:underline">info@zoufarm.com</a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-sprout" aria-hidden="true" />
              <a href="tel:+250788000000" className="hover:underline">+250 788 000 000</a>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-sprout" aria-hidden="true" />
              KG 7 Avenue, Kigali, Rwanda
            </li>
          </ul>
        </Reveal>

        <Reveal>
          {status === "sent" ? (
            <div role="status" className="rounded-3xl bg-cream p-8 text-ink sm:p-10">
              <CheckCircle2 className="h-10 w-10 text-moss" aria-hidden="true" />
              <h3 className="mt-4 font-display text-3xl font-medium text-forest">Message sent</h3>
              <p className="mt-3 leading-relaxed text-ink-soft">
                Thanks, {fields.name.split(" ")[0]}. We have your note about{" "}
                <strong className="text-ink">{fields.interest}</strong> and will write to{" "}
                <strong className="text-ink">{fields.email}</strong> within one working day.
              </p>
              <p className="mt-4 text-sm text-ink-soft">
                This demo site does not send email; nothing left your browser.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFields(empty);
                  setTouched({});
                  setErrors({});
                  setStatus("idle");
                }}
                className="mt-6 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream hover:bg-pine"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={submit} className="rounded-3xl bg-cream p-6 text-ink sm:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="field-name" className="text-sm font-medium text-forest">Full name</label>
                  <input id="field-name" name="name" autoComplete="name" value={fields.name} onChange={set("name")} onBlur={blur("name")} aria-invalid={!!(errors.name && touched.name)} aria-describedby={errors.name && touched.name ? "err-name" : undefined} className={`${input} ${border("name")}`} placeholder="Amina Uwase" />
                  {errors.name && touched.name && <p id="err-name" className="mt-1 text-sm text-red-700">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="field-email" className="text-sm font-medium text-forest">Email</label>
                  <input id="field-email" name="email" type="email" autoComplete="email" value={fields.email} onChange={set("email")} onBlur={blur("email")} aria-invalid={!!(errors.email && touched.email)} aria-describedby={errors.email && touched.email ? "err-email" : undefined} className={`${input} ${border("email")}`} placeholder="you@example.com" />
                  {errors.email && touched.email && <p id="err-email" className="mt-1 text-sm text-red-700">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="field-interest" className="text-sm font-medium text-forest">I am interested in</label>
                  <select id="field-interest" name="interest" value={fields.interest} onChange={set("interest")} onBlur={blur("interest")} aria-invalid={!!(errors.interest && touched.interest)} aria-describedby={errors.interest && touched.interest ? "err-interest" : undefined} className={`${input} ${border("interest")}`}>
                    <option value="">Choose one</option>
                    <option value="Investing in general">Investing in general</option>
                    <option value="Funding my farm">Funding my farm</option>
                    {farmShares.map((f) => (
                      <option key={f.id} value={f.name}>{f.name}</option>
                    ))}
                  </select>
                  {errors.interest && touched.interest && <p id="err-interest" className="mt-1 text-sm text-red-700">{errors.interest}</p>}
                </div>
                <div>
                  <label htmlFor="field-amount" className="text-sm font-medium text-forest">Amount in USD (optional)</label>
                  <input id="field-amount" name="amount" inputMode="numeric" value={fields.amount} onChange={set("amount")} onBlur={blur("amount")} aria-invalid={!!(errors.amount && touched.amount)} aria-describedby={errors.amount && touched.amount ? "err-amount" : undefined} className={`${input} ${border("amount")}`} placeholder="250" />
                  {errors.amount && touched.amount && <p id="err-amount" className="mt-1 text-sm text-red-700">{errors.amount}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="field-message" className="text-sm font-medium text-forest">Message</label>
                  <textarea id="field-message" name="message" rows={4} value={fields.message} onChange={set("message")} onBlur={blur("message")} aria-invalid={!!(errors.message && touched.message)} aria-describedby={errors.message && touched.message ? "err-message" : undefined} className={`${input} ${border("message")}`} placeholder="What would you like to grow with us?" />
                  {errors.message && touched.message && <p id="err-message" className="mt-1 text-sm text-red-700">{errors.message}</p>}
                </div>
              </div>
              <button
                type="submit"
                disabled={status === "sending"}
                className="mt-6 w-full rounded-full bg-forest px-6 py-3.5 font-semibold text-cream transition-colors hover:bg-pine disabled:opacity-70 sm:w-auto"
              >
                {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
