import { createFileRoute } from "@tanstack/react-router";
import {
  BarChart3,
  Check,
  Crosshair,
  PenTool,
  RefreshCw,
  Search,
  Users,
} from "lucide-react";

import { AdsDashboard, FeedAdPreview, SearchAdPreview } from "@/components/site/mockups";
import { Reveal } from "@/components/site/Reveal";
import {
  CtaBand,
  Faq,
  FeatureGrid,
  PageHero,
  Section,
  SectionHeading,
  Steps,
} from "@/components/site/sections";
import { WhatsAppCta } from "@/components/site/WhatsAppCta";

export const Route = createFileRoute("/trafego-pago")({
  head: () => ({
    meta: [
      { title: "Gestão de Tráfego Pago — Google Ads e Meta Ads | Lukas Tráfego Pro" },
      {
        name: "description",
        content:
          "Gestão profissional de tráfego pago com Google Ads e Meta Ads (Instagram e Facebook) para atrair clientes e gerar contatos no WhatsApp.",
      },
      { property: "og:title", content: "Gestão de Tráfego Pago | Lukas Tráfego Pro" },
      {
        property: "og:description",
        content: "Campanhas no Google, Instagram e Facebook planejadas para gerar contatos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TrafegoPago,
});

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 space-y-3.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-cream">
          <span className="bg-brand-gradient mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-primary-foreground">
            <Check className="size-3.5" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function TrafegoPago() {
  return (
    <>
      <PageHero
        eyebrow="Tráfego pago"
        title={
          <>
            Anúncios que colocam sua empresa na frente de{" "}
            <span className="text-brand-gradient">quem compra</span>
          </>
        }
        text="Gestão completa de campanhas no Google Ads e no Meta Ads, com estratégia, criação, acompanhamento e otimização contínua."
        topic="trafego"
        cta="Quero anunciar"
        visual={<AdsDashboard className="mx-auto w-full max-w-xl lg:mr-0" />}
      />

      <Section className="bg-surface/30">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Google Ads"
              title="Apareça quando o cliente procurar por você"
              text="Quem pesquisa no Google já tem intenção. Com campanhas bem estruturadas, sua empresa aparece nesse momento decisivo."
            />
            <Reveal>
              <Bullets
                items={[
                  "Campanhas na Rede de Pesquisa com palavras-chave relevantes",
                  "Anúncios escritos para o seu público e a sua região",
                  "Acompanhamento de buscas e ajustes frequentes",
                ]}
              />
              <div className="mt-9">
                <WhatsAppCta topic="trafego" size="pill">
                  Quero anunciar no Google
                </WhatsAppCta>
              </div>
            </Reveal>
          </div>
          <Reveal className="mx-auto w-full max-w-md">
            <SearchAdPreview />
          </Reveal>
        </div>

        <div className="mt-24 grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="lg:order-1">
            <FeedAdPreview />
          </Reveal>
          <div className="lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Meta Ads"
              title="Sua marca no Instagram e no Facebook"
              text="Anúncios que chamam atenção no feed e nos stories, direcionados para pessoas com o perfil do seu cliente."
            />
            <Reveal>
              <Bullets
                items={[
                  "Segmentação por localização, interesses e comportamento",
                  "Criativos pensados para parar a rolagem",
                  "Campanhas com destino direto para o WhatsApp",
                ]}
              />
              <div className="mt-9">
                <WhatsAppCta topic="trafego" size="pill">
                  Quero anunciar no Instagram
                </WhatsAppCta>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="O que está incluído" title="Gestão de ponta a ponta" />
        <FeatureGrid
          items={[
            {
              icon: Crosshair,
              title: "Planejamento",
              text: "Definição de objetivo, público e canais antes de investir.",
            },
            {
              icon: Search,
              title: "Google Ads",
              text: "Estrutura de campanhas, palavras-chave e anúncios de pesquisa.",
            },
            {
              icon: Users,
              title: "Meta Ads",
              text: "Campanhas para Instagram e Facebook com públicos bem definidos.",
            },
            {
              icon: PenTool,
              title: "Anúncios",
              text: "Textos e direcionamento de criativos alinhados à sua marca.",
            },
            {
              icon: RefreshCw,
              title: "Otimização contínua",
              text: "Ajustes constantes para melhorar o desempenho das campanhas.",
            },
            {
              icon: BarChart3,
              title: "Acompanhamento",
              text: "Você sabe como as campanhas estão indo, com clareza.",
            },
          ]}
        />
      </Section>

      <Section className="pt-0 lg:pt-0">
        <SectionHeading eyebrow="Como funciona" title="Seu caminho até as primeiras campanhas" />
        <Steps
          items={[
            { title: "Diagnóstico", text: "Entendemos seu negócio, público e objetivo." },
            { title: "Estratégia", text: "Escolhemos canais, verba e mensagens." },
            { title: "Campanhas no ar", text: "Configuração e publicação dos anúncios." },
            { title: "Otimização", text: "Análise e melhorias de forma recorrente." },
          ]}
        />
      </Section>

      <Section className="pt-0 lg:pt-0">
        <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
        <Faq
          items={[
            {
              q: "Preciso anunciar no Google e no Meta ao mesmo tempo?",
              a: "Não necessariamente. Na conversa inicial avaliamos qual canal faz mais sentido para o seu negócio e por onde começar.",
            },
            {
              q: "O valor investido nos anúncios está incluso na gestão?",
              a: "O investimento em anúncios é pago diretamente às plataformas e é separado da gestão. Explicamos tudo em detalhe no orçamento.",
            },
            {
              q: "Funciona para o meu tipo de negócio?",
              a: "Tráfego pago pode ser aplicado a negócios locais, prestadores de serviço, delivery e lojas. Fale com a gente e avaliamos o seu caso.",
            },
          ]}
        />
      </Section>

      <CtaBand
        title={
          <>
            Vamos planejar suas <span className="text-brand-gradient">campanhas</span>?
          </>
        }
        text="Conte sobre o seu negócio e receba um orçamento de gestão de tráfego pago."
        topic="trafego"
        cta="Falar sobre tráfego pago"
      />
    </>
  );
}
