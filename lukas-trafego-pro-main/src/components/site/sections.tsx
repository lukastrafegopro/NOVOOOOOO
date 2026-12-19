import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { WhatsAppTopic } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";
import { WhatsAppCta } from "./WhatsAppCta";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-gold uppercase">
      <span className="bg-brand-gradient size-1.5 rounded-full" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  text?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-3xl leading-tight font-bold text-balance sm:text-4xl lg:text-[2.75rem]">
        {title}
      </h2>
      {text ? (
        <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">{text}</p>
      ) : null}
    </Reveal>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section {...(id ? { id } : {})} className={cn("relative px-5 py-20 lg:px-8 lg:py-28", className)}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  text,
  topic,
  cta,
  visual,
}: {
  eyebrow: string;
  title: ReactNode;
  text: string;
  topic: WhatsAppTopic;
  cta: string;
  visual: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden px-5 pt-32 pb-20 lg:px-8 lg:pt-44 lg:pb-28">
      <div className="bg-grid-fade absolute inset-0" />
      <div className="glow-gold absolute -top-24 left-1/4 size-96 opacity-30" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold text-balance sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{text}</p>
          <div className="mt-9">
            <WhatsAppCta topic={topic}>{cta}</WhatsAppCta>
          </div>
        </div>
        <div className="relative">{visual}</div>
      </div>
    </section>
  );
}

export type Feature = { icon: LucideIcon; title: string; text: string };

export function FeatureGrid({ items, columns = 3 }: { items: Feature[]; columns?: 2 | 3 | 4 }) {
  return (
    <div
      className={cn(
        "mt-14 grid gap-5 sm:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        columns === 4 && "lg:grid-cols-4",
      )}
    >
      {items.map(({ icon: Icon, title, text }, i) => (
        <Reveal key={title} delay={i * 70}>
          <article className="card-premium group h-full rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
            <span className="bg-brand-gradient flex size-12 items-center justify-center rounded-2xl text-primary-foreground shadow-glow">
              <Icon className="size-6" />
            </span>
            <h3 className="mt-6 text-xl font-bold">{title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {items.map((step, i) => (
        <li key={step.title}>
          <Reveal delay={i * 90} className="h-full">
            <div className="relative h-full rounded-3xl border border-border bg-surface/50 p-7">
              <span className="text-brand-gradient font-display text-5xl font-extrabold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-bold">{step.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <Reveal className="mx-auto mt-12 max-w-3xl">
      <Accordion type="single" collapsible className="space-y-3">
        {items.map((item) => (
          <AccordionItem
            key={item.q}
            value={item.q}
            className="card-premium rounded-2xl border px-6"
          >
            <AccordionTrigger className="py-5 text-left font-display text-base font-semibold hover:no-underline">
              {item.q}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
              {item.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Reveal>
  );
}

export function CtaBand({
  title,
  text,
  topic,
  cta,
}: {
  title: ReactNode;
  text: string;
  topic: WhatsAppTopic;
  cta: string;
}) {
  return (
    <section className="px-5 pb-24 lg:px-8 lg:pb-32">
      <Reveal className="mx-auto max-w-7xl">
        <div className="card-premium relative overflow-hidden rounded-[2.5rem] px-7 py-16 text-center sm:px-14 lg:py-20">
          <div className="glow-orange absolute -right-20 -bottom-28 size-96 opacity-60" />
          <div className="glow-gold absolute -top-28 -left-20 size-96 opacity-40" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl leading-tight font-extrabold text-balance sm:text-4xl lg:text-5xl">
              {title}
            </h2>
            <p className="mt-5 text-lg text-muted-foreground">{text}</p>
            <div className="mt-9 flex justify-center">
              <WhatsAppCta topic={topic}>{cta}</WhatsAppCta>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
