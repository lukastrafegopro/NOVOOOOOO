import { cn } from "@/lib/utils";

/** Fotografias editoriais para ilustrar os serviços sem simular resultados de clientes. */
export function AdsDashboard({ className }: { className?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-sm border border-border bg-white shadow-card", className)}>
      <img
        src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85"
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
        src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85"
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
        src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"
        alt="Profissional trabalhando em projetos digitais com notebook e telas"
        className="aspect-[4/3] w-full object-cover"
        loading="lazy"
      />
      <figcaption className="px-4 py-3 text-xs text-muted-foreground">Criação e acompanhamento de campanhas</figcaption>
    </figure>
  );
}
