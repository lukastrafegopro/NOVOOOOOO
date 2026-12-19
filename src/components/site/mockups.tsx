import { cn } from "@/lib/utils";

/** Fotografias editoriais para ilustrar os serviços sem simular resultados de clientes. */
export function AdsDashboard({ className }: { className?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-sm border border-border bg-white shadow-card", className)}>
      <img
        src="https://www.skillcoach.io/_next/image?q=75&url=https%3A%2F%2Fcdn.sanity.io%2Fimages%2F79amdxen%2Fproduction%2Ff9df17cf08bf383171b7c73d26332b87421d9954-768x512.webp%3Fw%3D800&w=1920"
        alt="Profissional analisando dados e gráficos de marketing em um notebook"
        className="aspect-[4/3] w-full object-cover"
        loading="lazy"
      />
      <figcaption className="px-4 py-3 text-xs text-muted-foreground">Análise de campanhas e planejamento de mídia</figcaption>
    </figure>
  );
}

export function SearchAdPreview() {
  return (
    <figure className="overflow-hidden rounded-sm border border-border bg-white shadow-card">
      <img
        src="https://lokaalindia.in/ad_analytics.png"
        alt="Notebook com painel de análise de campanhas digitais em um ambiente de trabalho"
        className="aspect-[4/3] w-full object-cover"
        loading="lazy"
      />
      <figcaption className="px-4 py-3 text-xs text-muted-foreground">Estratégia orientada por dados</figcaption>
    </figure>
  );
}

export function FeedAdPreview() {
  return (
    <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-sm border border-border bg-white shadow-card">
      <img
        src="https://assets.zyrosite.com/cdn-cgi/image/format%3Dauto%2Cw%3D1920%2Cfit%3Dcrop/aJD9kx1UCd9Y3TZq/cra-c-ation-site-web-professionnel-_-e-commerce-comparateurs-_-nova-impact-Xe0NOm5EbmC9uhMM.jpg"
        alt="Profissional trabalhando em projetos digitais com notebook e telas"
        className="aspect-[4/3] w-full object-cover"
        loading="lazy"
      />
      <figcaption className="px-4 py-3 text-xs text-muted-foreground">Criação e acompanhamento de campanhas</figcaption>
    </figure>
  );
}
