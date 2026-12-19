import { createFileRoute } from "@tanstack/react-router";
import { Globe, MessageCircle, TrendingUp, UtensilsCrossed } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { Eyebrow } from "@/components/site/sections";
import { WhatsAppCta } from "@/components/site/WhatsAppCta";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato — Fale pelo WhatsApp | Lukas Tráfego Pro" },
      {
        name: "description",
        content:
          "Fale com a Lukas Tráfego Pro pelo WhatsApp e solicite orçamento de tráfego pago, cardápio digital ou criação de site.",
      },
      { property: "og:title", content: "Contato | Lukas Tráfego Pro" },
      {
        property: "og:description",
        content: "Atendimento direto pelo WhatsApp. Escolha o serviço e inicie a conversa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contato,
});

const OPTIONS = [
  {
    icon: TrendingUp,
    title: "Tráfego pago",
    text: "Google Ads e Meta Ads para atrair clientes.",
    topic: "trafego",
    cta: "Falar sobre tráfego pago",
  },
  {
    icon: UtensilsCrossed,
    title: "Cardápio digital",
    text: "Cardápio profissional para o seu delivery.",
    topic: "cardapio",
    cta: "Falar sobre cardápio digital",
  },
  {
    icon: Globe,
    title: "Criação de sites",
    text: "Site profissional para o seu negócio.",
    topic: "sites",
    cta: "Falar sobre criação de sites",
  },
  {
    icon: MessageCircle,
    title: "Outro assunto",
    text: "Tire dúvidas ou conte o que você precisa.",
    topic: "geral",
    cta: "Conversar no WhatsApp",
  },
] as const;

function Contato() {
  return (
    <section className="relative overflow-hidden px-5 pt-32 pb-24 lg:px-8 lg:pt-44 lg:pb-32">
      <div className="bg-grid-fade absolute inset-0" />
      <div className="glow-orange absolute top-20 right-0 size-96 opacity-30" />
      <div className="relative mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Contato</Eyebrow>
          <h1 className="mt-6 text-4xl leading-[1.08] font-extrabold text-balance sm:text-5xl lg:text-6xl">
            Vamos conversar pelo <span className="text-brand-gradient">WhatsApp</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Escolha o assunto e a conversa já abre com a mensagem pronta. Nosso número é{" "}
            <strong className="font-semibold text-cream">{WHATSAPP_DISPLAY}</strong>.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {OPTIONS.map(({ icon: Icon, title, text, topic, cta }, i) => (
            <Reveal key={title} delay={i * 70}>
              <article className="card-premium flex h-full flex-col rounded-3xl p-8">
                <span className="bg-brand-gradient flex size-13 items-center justify-center rounded-2xl text-primary-foreground shadow-glow">
                  <Icon className="size-6" />
                </span>
                <h2 className="mt-6 text-2xl font-bold">{title}</h2>
                <p className="mt-2 flex-1 text-muted-foreground">{text}</p>
                <WhatsAppCta topic={topic} size="pill" className="mt-7 self-start">
                  {cta}
                </WhatsAppCta>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
