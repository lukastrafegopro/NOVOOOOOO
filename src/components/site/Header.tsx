import { Link } from "@tanstack/react-router";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { NAV_ITEMS } from "./nav";
import { WhatsAppCta } from "./WhatsAppCta";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("site-header", scrolled && "site-header-scrolled")}>
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between gap-5 px-5 lg:px-8">
        <Link to="/" aria-label="Lukas Tráfego Pro — início" className="shrink-0"><Logo eager className="h-10 sm:h-11" /></Link>
        <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => <Link key={item.to} to={item.to} activeOptions={{ exact: true }} className="site-nav-link">{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <WhatsAppCta size="pill" withIcon={false} className="hidden sm:inline-flex">Solicitar diagnóstico <span className="ml-1">↗</span></WhatsAppCta>
          <Sheet>
            <SheetTrigger asChild><Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label="Abrir menu"><Menu className="size-6" /></Button></SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm border-border bg-background">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex h-full flex-col gap-8 p-6 pt-14"><Logo className="h-10 self-start" /><nav aria-label="Menu" className="flex flex-col">{NAV_ITEMS.map((item) => <SheetClose asChild key={item.to}><Link to={item.to} activeOptions={{ exact: true }} className="border-b border-border py-4 text-lg font-semibold text-foreground">{item.label}</Link></SheetClose>)}</nav><WhatsAppCta size="pill" className="mt-auto w-full">Solicitar diagnóstico</WhatsAppCta></div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
