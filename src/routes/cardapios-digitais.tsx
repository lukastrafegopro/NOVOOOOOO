import { createFileRoute } from "@tanstack/react-router";
import { Images, LayoutList, Link2, MessageCircle, Palette, Smartphone } from "lucide-react";

import {
  CtaBand,
  Faq,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeading,
  Steps,
} from "@/components/site/sections";

export const Route = createFileRoute("/cardapios-digitais")({
  head: () => ({
    meta: [
      { title: "Cardápio Digital para Delivery | Lukas Tráfego Pro" },
      {
        name: "description",
        content:
          "Criação de cardápios digitais profissionais para delivery: visual atraente, fácil de usar no celular e pedidos direto no WhatsApp.",
      },
      { property: "og:title", content: "Cardápio Digital para Delivery | Lukas Tráfego Pro" },
      {
        property: "og:description",
        content: "Um cardápio bonito, organizado e pronto para receber pedidos pelo celular.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CardapiosDigitais,
});

function CardapiosDigitais() {
  return (
    <>
      <PageHero
        eyebrow="Cardápios digitais"
        title={
          <>
            Um cardápio que dá <span className="text-brand-gradient">vontade de pedir</span>
          </>
        }
        text="Cardápio digital profissional para o seu delivery: organizado, bonito e simples de usar, para o cliente escolher e pedir em poucos toques."
        topic="cardapio"
        cta="Quero meu cardápio digital"
        visual={
          <div className="relative mx-auto max-w-sm">
            <div className="glow-orange absolute inset-0 opacity-60" />
            <img
              src="https://images.squarespace-cdn.com/content/v1/5fd0401f0e16dc7ec1b2c68d/82a87c41-49e9-41c9-b8e2-e9019e411add/EastwoodSummer-210.jpg?format=1000w"
              alt="Celular exibindo um cardápio digital de delivery com hambúrgueres e pizzas"
              width={1152}
              height={1440}
              fetchPriority="high"
              className="animate-float-slow relative rounded-[2rem] border border-border shadow-card"
            />
          </div>
        }
      />

      <Section className="bg-surface/30">
        <SectionHeading
          eyebrow="O que seu cardápio terá"
          title="Feito para vender mais no delivery"
        />
        <FeatureGrid
          items={[
            {
              icon: Smartphone,
              title: "Pensado para o celular",
              text: "Navegação rápida e confortável na tela onde o pedido acontece.",
            },
            {
              icon: LayoutList,
              title: "Categorias organizadas",
              text: "Lanches, pizzas, bebidas, combos: tudo fácil de encontrar.",
            },
            {
              icon: Images,
              title: "Fotos em destaque",
              text: "Espaço generoso para as imagens dos seus produtos brilharem.",
            },
            {
              icon: MessageCircle,
              title: "Pedido no WhatsApp",
              text: "O cliente monta o pedido e envia direto para o seu atendimento.",
            },
            {
              icon: Palette,
              title: "Com a sua identidade",
              text: "Cores, logo e estilo do seu negócio em cada tela.",
            },
            {
              icon: Link2,
              title: "Link fácil de divulgar",
              text: "Compartilhe no Instagram, no WhatsApp e em QR Code nas embalagens.",
            },
          ]}
        />
      </Section>

      <Section>
        <SectionHeading eyebrow="Como funciona" title="Do seu cardápio atual ao digital" />
        <Steps
          items={[
            { title: "Você envia", text: "Produtos, preços, fotos e a logo do seu delivery." },
            { title: "Criamos o visual", text: "Montamos o cardápio com a cara da sua marca." },
            { title: "Você aprova", text: "Revisamos juntos até ficar do jeito certo." },
            { title: "No ar", text: "Seu link fica pronto para divulgar e receber pedidos." },
          ]}
        />
      </Section>

      <Section className="pt-0 lg:pt-0">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
        <Faq
          items={[
            {
              q: "Serve para qualquer tipo de delivery?",
              a: "Sim. Hamburguerias, pizzarias, açaí, marmitas, docerias e outros negócios de alimentação podem ter um cardápio digital.",
            },
            {
              q: "Preciso ter fotos profissionais?",
              a: "Fotos boas ajudam muito, mas você pode começar com as que já tem. Conversamos sobre isso no orçamento.",
            },
            {
              q: "Posso alterar produtos e preços depois?",
              a: "Fale com a gente pelo WhatsApp para entender como funcionam as atualizações do seu cardápio.",
            },
          ]}
        />
      </Section>

      <CtaBand
        title={
          <>
            Seu delivery merece um <span className="text-brand-gradient">cardápio profissional</span>
          </>
        }
        text="Chame no WhatsApp e peça o orçamento do seu cardápio digital."
        topic="cardapio"
        cta="Pedir meu cardápio digital"
      />
    </>
  );
}
