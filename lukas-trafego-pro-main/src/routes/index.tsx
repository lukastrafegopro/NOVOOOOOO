import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Globe,
  LineChart,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
  UtensilsCrossed,
} from "lucide-react";

import { AdsDashboard } from "@/components/site/mockups";
import { Reveal } from "@/components/site/Reveal";
import {
  CtaBand,
  Eyebrow,
  FeatureGrid,
  Section,
  SectionHeading,
  Steps,
} from "@/components/site/sections";
import { WhatsAppCta } from "@/components/site/WhatsAppCta";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lukas Tráfego Pro — Tráfego pago, cardápios digitais e sites" },
      {
        name: "description",
        content:
          "Gestão de tráfego pago com Google Ads e Meta Ads, cardápios digitais para delivery e criação de sites profissionais. Solicite seu orçamento pelo WhatsApp.",
      },
      { property: "og:title", content: "Lukas Tráfego Pro — Marketing digital que gera clientes" },
      {
        property: "og:description",
        content:
          "Tráfego pago, cardápios digitais e sites profissionais para levar mais clientes até o seu WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const SERVICES = [
  {
    icon: Search,
    title: "Tráfego pago com Google Ads",
    text: "Sua empresa aparece para quem já está procurando o que você vende, no momento da busca.",
    to: "/trafego-pago",
    topic: "trafego",
  },
  {
    icon: Users,
    title: "Tráfego pago com Meta Ads",
    text: "Anúncios no Instagram e no Facebook para alcançar o público certo e gerar conversas.",
    to: "/trafego-pago",
    topic: "trafego",
  },
  {
    icon: UtensilsCrossed,
    title: "Cardápios digitais para delivery",
    text: "Um cardápio bonito e fácil de usar, para o cliente escolher e pedir direto pelo celular.",
    to: "/cardapios-digitais",
    topic: "cardapio",
  },
  {
    icon: Globe,
    title: "Sites profissionais",
    text: "Sites rápidos e elegantes para qualquer nicho, pensados para transformar visitas em contatos.",
    to: "/criacao-de-sites",
    topic: "sites",
  },
] as const;

function Index() {
  return (
    <>
      <section className="relative overflow-hidden px-5 pt-32 pb-24 lg:px-8 lg:pt-44 lg:pb-32">
        <div className="bg-grid-fade absolute inset-0" />
        <div className="glow-gold absolute -top-32 left-1/3 size-[32rem] opacity-25" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <Eyebrow>Agência de marketing digital</Eyebrow>
            <h1 className="mt-6 text-[2.6rem] leading-[1.05] font-extrabold text-balance sm:text-6xl lg:text-7xl">
              Estratégia digital que leva <span className="text-brand-gradient">clientes</span> até
              o seu negócio
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Gestão de tráfego pago, cardápios digitais e sites profissionais para sua empresa ser
              encontrada, gerar confiança e receber mais contatos pelo WhatsApp.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <WhatsAppCta topic="geral">Solicitar orçamento</WhatsAppCta>
              <Button asChild variant="outlineGold" size="xl">
                <a href="#servicos">
                  Conhecer serviços <ArrowRight />
                </a>
              </Button>
            </div>
            <ul className="mt-10 flex flex-wrap gap-2.5 text-sm font-medium text-cream">
              {["Google Ads", "Meta Ads", "Cardápios digitais", "Sites profissionais"].map((t) => (
                <li key={t} className="rounded-full border border-border bg-surface/60 px-4 py-1.5">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <AdsDashboard className="mx-auto w-full max-w-xl lg:mr-0" />
        </div>
      </section>

      <Section id="servicos" className="scroll-mt-20">
        <SectionHeading
          eyebrow="Serviços"
          title={
            <>
              Tudo o que seu negócio precisa para{" "}
              <span className="text-brand-gradient">crescer no digital</span>
            </>
          }
          text="Quatro frentes que trabalham juntas: atrair, apresentar e converter."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {SERVICES.map(({ icon: Icon, title, text, to, topic }, i) => (
            <Reveal key={title} delay={i * 70}>
              <article className="card-premium group flex h-full flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1.5">
                <div className="flex items-start justify-between">
                  <span className="bg-brand-gradient flex size-14 items-center justify-center rounded-2xl text-primary-foreground shadow-glow">
                    <Icon className="size-7" />
                  </span>
                  <ArrowUpRight className="size-6 text-muted-foreground transition-colors group-hover:text-gold" />
                </div>
                <h3 className="mt-7 text-2xl font-bold">{title}</h3>
                <p className="mt-3 flex-1 text-lg leading-relaxed text-muted-foreground">{text}</p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <WhatsAppCta topic={topic} size="pill">
                    Quero esse serviço
                  </WhatsAppCta>
                  <Button asChild variant="ghost" size="pill">
                    <Link to={to}>
                      Saiba mais <ArrowRight />
                    </Link>
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-surface/30">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto max-w-md">
              <div className="glow-orange absolute inset-0 opacity-50" />
              <img
                src="/images/cardapio-digital.svg"
                alt="Celular exibindo um cardápio digital de delivery com hambúrgueres e pizzas"
                width={1152}
                height={1440}
                loading="lazy"
                className="relative rounded-[2rem] border border-border shadow-card"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              align="left"
              eyebrow="Cardápios digitais"
              title="Seu delivery com cara de marca grande"
              text="Fotos que dão fome, categorias organizadas e pedido enviado direto para o seu WhatsApp. Sem complicação para o cliente e sem bagunça para você."
            />
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <WhatsAppCta topic="cardapio">Quero meu cardápio digital</WhatsAppCta>
              <Button asChild variant="outlineGold" size="xl">
                <Link to="/cardapios-digitais">Ver detalhes</Link>
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 grid items-center gap-14 lg:grid-cols-2">
          <div className="lg:order-1">
            <SectionHeading
              align="left"
              eyebrow="Criação de sites"
              title="Um site que apresenta bem e vende melhor"
              text="Design sob medida para o seu nicho, carregamento rápido e visual perfeito no celular e no computador, sempre com o caminho curto até o contato."
            />
            <Reveal className="mt-8 flex flex-wrap gap-3">
              <WhatsAppCta topic="sites">Solicitar orçamento de site</WhatsAppCta>
              <Button asChild variant="outlineGold" size="xl">
                <Link to="/criacao-de-sites">Ver detalhes</Link>
              </Button>
            </Reveal>
          </div>
          <Reveal className="lg:order-2">
            <div className="relative">
              <div className="glow-gold absolute inset-0 opacity-40" />
              <img
                src="/images/sites-profissionais.svg"
                alt="Notebook e celular exibindo um site profissional moderno"
                width={1472}
                height={1104}
                loading="lazy"
                className="relative rounded-[2rem] border border-border shadow-card"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Como funciona"
          title="Do primeiro contato ao crescimento"
          text="Um processo simples e transparente, com você acompanhando cada etapa."
        />
        <Steps
          items={[
            {
              title: "Conversa inicial",
              text: "Você conta sobre o seu negócio e seus objetivos pelo WhatsApp.",
            },
            {
              title: "Estratégia",
              text: "Definimos o caminho certo: campanhas, cardápio, site ou a combinação deles.",
            },
            {
              title: "Execução",
              text: "Colocamos tudo no ar com cuidado em cada detalhe visual e técnico.",
            },
            {
              title: "Acompanhamento",
              text: "Analisamos, ajustamos e otimizamos para o resultado evoluir com o tempo.",
            },
          ]}
        />
      </Section>

      <Section className="pt-0 lg:pt-0">
        <SectionHeading
          eyebrow="Por que a Lukas Tráfego Pro"
          title="Estratégia, clareza e foco no que importa"
        />
        <FeatureGrid
          items={[
            {
              icon: Compass,
              title: "Estratégia antes do anúncio",
              text: "Cada ação começa pelo objetivo do seu negócio, não por fórmula pronta.",
            },
            {
              icon: Target,
              title: "Foco em contatos reais",
              text: "Tudo é pensado para levar o visitante até uma conversa com você.",
            },
            {
              icon: LineChart,
              title: "Decisões com dados",
              text: "Acompanhamento constante para investir no que funciona.",
            },
            {
              icon: Smartphone,
              title: "Perfeito no celular",
              text: "Sites e cardápios feitos para a tela onde seu cliente está.",
            },
            {
              icon: MessageCircle,
              title: "Atendimento próximo",
              text: "Comunicação direta e sem enrolação, pelo WhatsApp.",
            },
            {
              icon: ShieldCheck,
              title: "Transparência",
              text: "Você entende o que está sendo feito e por quê.",
            },
          ]}
        />
      </Section>

      <CtaBand
        title={
          <>
            Pronto para atrair <span className="text-brand-gradient">mais clientes</span>?
          </>
        }
        text="Chame no WhatsApp e conte o que o seu negócio precisa. O orçamento é sem compromisso."
        topic="geral"
        cta="Falar no WhatsApp"
      />
    </>
  );
}
