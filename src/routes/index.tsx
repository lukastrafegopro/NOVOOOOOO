import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, BarChart3, Globe2, Search, Smartphone, Utensils } from "lucide-react";

import { WhatsAppCta } from "@/components/site/WhatsAppCta";
import { Section } from "@/components/site/sections";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lukas Tráfego Pro | Estratégia digital para negócios que querem crescer" },
      { name: "description", content: "Tráfego pago, sites profissionais e cardápios digitais. Estratégia e execução para transformar presença digital em oportunidades reais." },
      { property: "og:title", content: "Lukas Tráfego Pro | Estratégia digital" },
      { property: "og:description", content: "Marketing digital com estratégia, clareza e foco no crescimento do seu negócio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICES = [
  { number: "01", icon: Search, title: "Tráfego pago", text: "Campanhas no Google, Instagram e Facebook para colocar sua empresa diante das pessoas certas.", detail: "Google Ads · Meta Ads", to: "/trafego-pago" },
  { number: "02", icon: Globe2, title: "Criação de sites", text: "Sites profissionais que apresentam sua empresa com clareza e transformam visitas em conversas.", detail: "Sites institucionais · Landing pages", to: "/criacao-de-sites" },
  { number: "03", icon: Utensils, title: "Cardápios digitais", text: "Uma experiência simples e bonita para seu cliente conhecer os produtos e fazer o pedido.", detail: "Delivery · Restaurantes · Pizzarias", to: "/cardapios-digitais" },
];

const STEPS = [
  ["01", "Entendimento", "Conhecemos seu negócio, seu público e o que você precisa alcançar."],
  ["02", "Planejamento", "Definimos prioridades e construímos uma estratégia adequada à sua realidade."],
  ["03", "Execução", "Colocamos o projeto em prática com atenção ao visual e aos detalhes técnicos."],
  ["04", "Evolução", "Acompanhamos o que está funcionando e identificamos os próximos ajustes."],
];

function Index() {
  return (
    <>
      <section className="home-hero">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-32 md:pt-40 lg:grid-cols-[1.1fr_.9fr] lg:px-8 lg:pb-28">
          <div className="relative z-10">
            <p className="eyebrow"><span className="eyebrow-line" /> ESTRATÉGIA DIGITAL & PERFORMANCE</p>
            <h1 className="mt-7 max-w-3xl text-[2.85rem] leading-[1.04] font-semibold tracking-[-.055em] text-balance sm:text-6xl lg:text-[4.7rem]">
              Seu negócio merece <span className="text-gold">crescer</span> com estratégia.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
              Ajudamos empresas a conquistar espaço no digital com tráfego pago, sites profissionais e experiências que facilitam a decisão de compra.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <WhatsAppCta topic="geral">Converse com um especialista <ArrowUpRight className="ml-2 size-4" /></WhatsAppCta>
              <Button asChild variant="outline" size="xl"><a href="#servicos">Conheça o que fazemos</a></Button>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-border pt-6 text-sm font-medium text-muted-foreground">
              <span>Estratégia sob medida</span><span>Atendimento próximo</span><span>Foco em resultado</span>
            </div>
          </div>
          <div className="hero-editorial relative">
            <div className="hero-image-frame">
              <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85" alt="Exemplo de site profissional em diferentes telas" />
            </div>
            <div className="hero-note">
              <span className="hero-note-icon"><BarChart3 className="size-5" /></span>
              <div><strong>Presença digital</strong><span>Planejada para gerar oportunidades.</span></div>
            </div>
            <span className="hero-index">LUKAS / 01</span>
          </div>
        </div>
        <div className="hero-bottom"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 lg:px-8"><span className="text-xs font-semibold tracking-[.18em] text-muted-foreground uppercase">O digital trabalhando pelo seu negócio</span><span className="text-sm text-muted-foreground">Planejamento <b className="mx-2 text-gold">/</b> Criação <b className="mx-2 text-gold">/</b> Performance</span></div></div>
      </section>

      <Section id="servicos" className="section-light scroll-mt-20">
        <div className="mx-auto max-w-7xl">
          <div className="section-intro">
            <div><p className="eyebrow"><span className="eyebrow-line" /> O QUE FAZEMOS</p><h2 className="section-title">Soluções digitais para <span>cada etapa</span> do seu crescimento.</h2></div>
            <p className="section-copy">Da primeira impressão ao contato com o cliente, construímos uma presença digital que trabalha com intenção.</p>
          </div>
          <div className="service-list mt-14">
            {SERVICES.map(({ number, icon: Icon, title, text, detail, to }) => (
              <article key={number} className="service-row">
                <span className="service-number">{number}</span>
                <span className="service-icon"><Icon className="size-6" /></span>
                <div className="min-w-0"><h3>{title}</h3><p>{text}</p><span className="service-detail">{detail}</span></div>
                <Link to={to} className="service-link" aria-label={`Saiba mais sobre ${title}`}><ArrowUpRight className="size-6" /></Link>
              </article>
            ))}
          </div>
        </div>
      </Section>

      <section className="dark-panel">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[.85fr_1.15fr] lg:px-8 lg:py-28">
          <div><p className="eyebrow eyebrow-on-dark"><span className="eyebrow-line" /> NOSSO JEITO DE TRABALHAR</p><h2 className="section-title section-title-light mt-6">Não é sobre fazer mais. É sobre fazer <span>o que faz sentido.</span></h2><p className="mt-6 max-w-md text-base leading-8 text-white/65">Cada negócio tem um momento, um público e um objetivo. Por isso, o trabalho começa entendendo o cenário antes de escolher as ferramentas.</p><div className="mt-9"><WhatsAppCta topic="geral" variant="default">Vamos conversar <ArrowUpRight className="ml-2 size-4" /></WhatsAppCta></div></div>
          <div className="principles-grid">
            <div><span>01</span><h3>Clareza</h3><p>Você entende o que está sendo feito, por que está sendo feito e quais são as prioridades.</p></div>
            <div><span>02</span><h3>Estratégia</h3><p>As decisões partem dos objetivos do negócio, não de fórmulas prontas ou promessas vazias.</p></div>
            <div><span>03</span><h3>Proximidade</h3><p>Comunicação direta, alinhamento constante e atenção ao que realmente importa para você.</p></div>
            <div><span>04</span><h3>Evolução</h3><p>O trabalho não termina quando vai ao ar. Analisar e melhorar faz parte do processo.</p></div>
          </div>
        </div>
      </section>

      <Section className="section-light">
        <div className="mx-auto max-w-7xl">
          <div className="section-intro"><div><p className="eyebrow"><span className="eyebrow-line" /> COMO FUNCIONA</p><h2 className="section-title">Um processo simples.<br/><span>Trabalho bem feito.</span></h2></div><p className="section-copy">Organização do início ao fim para que você saiba o que esperar em cada etapa.</p></div>
          <div className="steps-editorial mt-16">{STEPS.map(([n, title, text]) => <div key={n} className="step-editorial"><span>{n}</span><h3>{title}</h3><p>{text}</p></div>)}</div>
        </div>
      </Section>

      <section className="contact-band"><div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 md:flex-row md:items-center lg:px-8 lg:py-20"><div><p className="eyebrow eyebrow-on-dark"><span className="eyebrow-line" /> PRÓXIMO PASSO</p><h2 className="mt-5 max-w-2xl text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">Vamos construir o próximo capítulo do seu negócio?</h2><p className="mt-4 max-w-xl text-white/65">Conte um pouco sobre sua empresa. Vamos entender o cenário e conversar sobre o melhor caminho.</p></div><WhatsAppCta topic="geral" size="xl">Falar sobre meu projeto <ArrowRight className="ml-2 size-4" /></WhatsAppCta></div></section>
    </>
  );
}
