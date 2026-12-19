import { Link } from "@tanstack/react-router";

import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";

import { Logo } from "./Logo";
import { NAV_ITEMS } from "./nav";
import { WhatsAppIcon } from "./WhatsAppCta";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-surface/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <Logo className="h-12" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Gestão de tráfego pago com Google Ads e Meta Ads, cardápios digitais para delivery e
            sites profissionais para o seu negócio crescer.
          </p>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-widest text-gold uppercase">Navegação</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold tracking-widest text-gold uppercase">Fale conosco</h2>
          <a
            href={whatsappLink("geral")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2.5 text-base font-semibold text-foreground transition-colors hover:text-gold"
          >
            <WhatsAppIcon className="size-5 text-whatsapp" />
            {WHATSAPP_DISPLAY}
          </a>
          <p className="mt-2 text-sm text-muted-foreground">Atendimento direto pelo WhatsApp.</p>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-5 py-6 text-xs text-muted-foreground lg:px-8">
          © {new Date().getFullYear()} Lukas Tráfego Pro. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
