import { createFileRoute } from "@tanstack/react-router";
import { Gauge, LayoutTemplate, MessageCircle, MonitorSmartphone, Search, Sparkles } from "lucide-react";

import {
  CtaBand,
  Faq,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeading,
  Steps,
} from "@/components/site/sections";

export const Route = createFileRoute("/criacao-de-sites")({
  head: () => ({
    meta: [
      { title: "Criação de Sites Profissionais | Lukas Tráfego Pro" },
      {
        name: "description",
        content:
          "Desenvolvimento de sites profissionais para qualquer nicho: design sob medida, rápido, responsivo e focado em gerar contatos pelo WhatsApp.",
      },
      { property: "og:title", content: "Criação de Sites Profissionais | Lukas Tráfego Pro" },
      {
        property: "og:description",
        content: "Sites modernos e rápidos, feitos para transformar visitantes em clientes.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CriacaoDeSites,
});

const NICHOS = [
  "Clínicas e consultórios",
  "Advocacia",
  "Restaurantes e delivery",
  "Lojas e comércio",
  "Prestadores de serviço",
  "Imobiliárias",
  "Academias e estúdios",
  "Profissionais autônomos",
];

function CriacaoDeSites() {
  return (
    <>
      <PageHero
        eyebrow="Criação de sites"
        title={
          <>
            Um site profissional que <span className="text-brand-gradient">gera confiança</span>
          </>
        }
        text="Sites sob medida para qualquer nicho, com visual premium, carregamento rápido e o caminho mais curto entre o visitante e o seu WhatsApp."
        topic="sites"
        cta="Solicitar orçamento de site"
        visual={
          <div className="relative">
            <div className="glow-gold absolute inset-0 opacity-50" />
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=85"
              alt="Notebook e celular exibindo um site profissional moderno"
              width={1472}
              height={1104}
              fetchPriority="high"
              className="relative rounded-[2rem] border border-border shadow-card"
            />
          </div>
        }
      />

      <Section className="bg-surface/30">
        <SectionHeading eyebrow="O que entregamos" title="Mais que bonito: feito para converter" />
        <FeatureGrid
          items={[
            {
              icon: Sparkles,
              title: "Design sob medida",
              text: "Nada de modelo genérico. O visual nasce da identidade do seu negócio.",
            },
            {
              icon: MonitorSmartphone,
              title: "Responsivo",
              text: "Experiência impecável no celular, no tablet e no computador.",
            },
            {
              icon: Gauge,
              title: "Rápido",
              text: "Páginas leves que carregam depressa e não fazem o visitante desistir.",
            },
            {
              icon: MessageCircle,
              title: "Botões de WhatsApp",
              text: "Chamadas claras para o visitante falar com você na hora.",
            },
            {
              icon: Search,
              title: "Preparado para o Google",
              text: "Estrutura organizada para sua empresa ser encontrada nas buscas.",
            },
            {
              icon: LayoutTemplate,
              title: "Pronto para anúncios",
              text: "Páginas que funcionam bem como destino das suas campanhas.",
            },
          ]}
        />
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Para qualquer nicho"
          title="Seu segmento, do seu jeito"
          text="Alguns exemplos de negócios que podem ter um site profissional."
        />
        <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
          {NICHOS.map((nicho) => (
            <li
              key={nicho}
              className="rounded-full border border-border bg-surface/60 px-5 py-2.5 text-sm font-medium text-cream"
            >
              {nicho}
            </li>
          ))}
        </ul>
      </Section>

      <Section className="pt-0 lg:pt-0">
        <SectionHeading eyebrow="Como funciona" title="Seu site em quatro etapas" />
        <Steps
          items={[
            { title: "Briefing", text: "Entendemos seu negócio, público e objetivos." },
            { title: "Design", text: "Criamos o visual e a estrutura das páginas." },
            { title: "Desenvolvimento", text: "Construímos o site com atenção a cada detalhe." },
            { title: "Publicação", text: "Seu site vai ao ar, pronto para receber visitas." },
          ]}
        />
      </Section>

      <Section className="pt-0 lg:pt-0">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
        <Faq
          items={[
            {
              q: "Vocês fazem site para o meu ramo?",
              a: "Sim. Desenvolvemos sites profissionais para qualquer nicho. Conte sobre o seu negócio e montamos a proposta.",
            },
            {
              q: "O site funciona bem no celular?",
              a: "Sim. Todo site é pensado primeiro para o celular e adaptado para telas maiores.",
            },
            {
              q: "Posso usar o site junto com tráfego pago?",
              a: "Pode, e é uma ótima combinação: os anúncios trazem visitantes e o site transforma essas visitas em contatos.",
            },
          ]}
        />
      </Section>

      <CtaBand
        title={
          <>
            Vamos tirar o seu <span className="text-brand-gradient">site do papel</span>?
          </>
        }
        text="Solicite um orçamento pelo WhatsApp e conte como você imagina o seu site."
        topic="sites"
        cta="Solicitar orçamento"
      />
    </>
  );
}
