import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { WHATSAPP_DISPLAY, whatsappLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { NAV_ITEMS } from "./nav";
import { WhatsAppIcon } from "./WhatsAppCta";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.3fr_.7fr_1fr] lg:px-8 lg:py-20">
        <div><Logo className="h-12" /><p className="mt-6 max-w-sm text-sm leading-7 text-white/60">Estratégia digital, tráfego pago e soluções para empresas que querem construir uma presença forte e gerar novas oportunidades.</p></div>
        <div><h2 className="footer-heading">NAVEGAÇÃO</h2><ul className="mt-5 space-y-3 text-sm">{NAV_ITEMS.map((item) => <li key={item.to}><Link to={item.to} className="text-white/65 transition-colors hover:text-gold">{item.label}</Link></li>)}</ul></div>
        <div><h2 className="footer-heading">VAMOS CONVERSAR?</h2><a href={whatsappLink("geral")} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-3 text-lg font-semibold text-white hover:text-gold"><WhatsAppIcon className="size-5 text-whatsapp" />{WHATSAPP_DISPLAY}<ArrowUpRight className="size-4" /></a><p className="mt-3 text-sm text-white/55">Atendimento direto e sem complicação.</p></div>
      </div>
      <div className="border-t border-white/10"><div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-5 py-6 text-xs text-white/45 sm:flex-row lg:px-8"><span>© {new Date().getFullYear()} Lukas Tráfego Pro. Todos os direitos reservados.</span><span>Estratégia que move negócios.</span></div></div>
    </footer>
  );
}
