import { BarChart3, MousePointerClick, Search, Target, TrendingUp } from "lucide-react";

import { cn } from "@/lib/utils";

import { WhatsAppIcon } from "./WhatsAppCta";

const BARS = [28, 36, 33, 48, 44, 60, 57, 72, 80, 96];

/** Illustrative campaign panel: shapes only, no client figures. */
export function AdsDashboard({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)} aria-hidden="true">
      <div className="glow-orange absolute -top-10 -right-10 size-72 opacity-70" />
      <div className="glow-gold absolute -bottom-16 -left-12 size-72 opacity-50" />

      <div className="card-premium relative overflow-hidden rounded-3xl">
        <div className="flex items-center gap-2 border-b border-border px-5 py-3.5">
          <span className="size-2.5 rounded-full bg-orange" />
          <span className="size-2.5 rounded-full bg-gold" />
          <span className="size-2.5 rounded-full bg-cream/40" />
          <span className="ml-3 text-xs font-medium text-muted-foreground">Painel de campanhas</span>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-gold">
              Google Ads
            </span>
            <span className="rounded-full bg-orange/15 px-3 py-1 text-xs font-semibold text-orange">
              Meta Ads
            </span>
            <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-gold">
              <TrendingUp className="size-4" /> Crescimento
            </span>
          </div>

          <svg viewBox="0 0 400 170" className="mt-5 w-full" role="presentation">
            <defs>
              <linearGradient id="dash-line" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" style={{ stopColor: "var(--gold)" }} />
                <stop offset="1" style={{ stopColor: "var(--orange)" }} />
              </linearGradient>
              <linearGradient id="dash-fill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" style={{ stopColor: "var(--orange)", stopOpacity: 0.35 }} />
                <stop offset="1" style={{ stopColor: "var(--orange)", stopOpacity: 0 }} />
              </linearGradient>
            </defs>
            {[40, 85, 130].map((y) => (
              <line
                key={y}
                x1="0"
                x2="400"
                y1={y}
                y2={y}
                style={{ stroke: "var(--border)" }}
                strokeDasharray="4 6"
              />
            ))}
            <path
              d="M0 150 C 50 140, 70 120, 110 122 S 170 96, 205 100 S 265 62, 300 58 S 360 28, 400 12 L 400 170 L 0 170 Z"
              fill="url(#dash-fill)"
            />
            <path
              d="M0 150 C 50 140, 70 120, 110 122 S 170 96, 205 100 S 265 62, 300 58 S 360 28, 400 12"
              fill="none"
              stroke="url(#dash-line)"
              strokeWidth="4"
              strokeLinecap="round"
              pathLength={1}
              className="animate-draw"
            />
            <circle cx="393" cy="14" r="6" style={{ fill: "var(--orange)" }} />
          </svg>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {[
              { icon: Target, label: "Público certo" },
              { icon: MousePointerClick, label: "Cliques" },
              { icon: BarChart3, label: "Otimização" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="rounded-2xl border border-border bg-background/50 p-3">
                <Icon className="size-4 text-gold" />
                <p className="mt-2 text-xs font-medium text-cream">{label}</p>
                <div className="mt-2 h-1.5 rounded-full bg-border">
                  <div className="bg-brand-gradient h-full w-3/4 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card-premium animate-float absolute -bottom-8 -left-3 flex items-center gap-3 rounded-2xl px-4 py-3 sm:-left-8">
        <span className="flex size-10 items-center justify-center rounded-full bg-whatsapp text-primary-foreground">
          <WhatsAppIcon className="size-5" />
        </span>
        <div>
          <p className="text-xs text-muted-foreground">WhatsApp</p>
          <p className="text-sm font-semibold text-foreground">Novo pedido de orçamento</p>
        </div>
      </div>

      <div className="card-premium animate-float-slow absolute -top-20 right-4 hidden h-28 w-40 items-end gap-1.5 rounded-2xl p-4 sm:flex">
        {BARS.map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}%`, animationDelay: `${i * 70}ms` }}
            className="bg-brand-gradient animate-grow flex-1 rounded-sm"
          />
        ))}
      </div>
    </div>
  );
}

/** Illustrative search ad, to show where a business appears on Google. */
export function SearchAdPreview() {
  return (
    <div className="card-premium rounded-3xl p-5" aria-hidden="true">
      <div className="flex items-center gap-3 rounded-full border border-border bg-background/60 px-4 py-2.5">
        <Search className="size-4 text-gold" />
        <span className="text-sm text-muted-foreground">o que seu cliente procura</span>
      </div>
      <div className="mt-4 rounded-2xl border border-gold/30 bg-gold/5 p-4">
        <p className="text-[11px] font-bold tracking-wider text-gold uppercase">Patrocinado</p>
        <p className="mt-1.5 font-display text-base font-semibold text-foreground">
          Sua empresa no topo da busca
        </p>
        <div className="mt-3 space-y-2">
          <div className="h-2 w-11/12 rounded-full bg-cream/20" />
          <div className="h-2 w-8/12 rounded-full bg-cream/20" />
        </div>
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="mt-3 space-y-2 rounded-2xl border border-border p-4 opacity-50">
          <div className="h-2.5 w-5/12 rounded-full bg-cream/25" />
          <div className="h-2 w-10/12 rounded-full bg-cream/15" />
        </div>
      ))}
      <p className="mt-4 text-center text-[11px] text-muted-foreground">Exemplo ilustrativo</p>
    </div>
  );
}

/** Illustrative feed ad, to show how a campaign looks on Instagram and Facebook. */
export function FeedAdPreview() {
  return (
    <div className="card-premium mx-auto w-full max-w-xs rounded-[2.2rem] p-3" aria-hidden="true">
      <div className="overflow-hidden rounded-[1.7rem] border border-border bg-background/70">
        <div className="flex items-center gap-2.5 p-3.5">
          <span className="bg-brand-gradient size-8 rounded-full" />
          <div>
            <p className="text-xs font-semibold text-foreground">Sua marca</p>
            <p className="text-[10px] text-muted-foreground">Patrocinado</p>
          </div>
        </div>
        <div className="bg-brand-gradient relative flex aspect-square items-center justify-center">
          <TrendingUp className="size-20 text-primary-foreground/80" />
        </div>
        <div className="flex items-center justify-between gap-3 p-3.5">
          <div className="flex-1 space-y-1.5">
            <div className="h-2 w-10/12 rounded-full bg-cream/25" />
            <div className="h-2 w-6/12 rounded-full bg-cream/15" />
          </div>
          <span className="rounded-full bg-gold px-3 py-1.5 text-[11px] font-bold text-primary-foreground">
            Saiba mais
          </span>
        </div>
      </div>
      <p className="mt-3 pb-1 text-center text-[11px] text-muted-foreground">Exemplo ilustrativo</p>
    </div>
  );
}
