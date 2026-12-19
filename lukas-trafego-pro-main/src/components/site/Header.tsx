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
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
        scrolled
          ? "border-border bg-background/85 backdrop-blur-xl"
          : "border-transparent bg-background/40 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
        <Link to="/" aria-label="Lukas Tráfego Pro — início" className="shrink-0">
          <Logo eager className="h-10 sm:h-12" />
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground data-[status=active]:text-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppCta size="pill" withIcon={false} className="hidden sm:inline-flex">
            Solicitar orçamento
          </WhatsAppCta>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon-lg" className="lg:hidden" aria-label="Abrir menu">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[85vw] max-w-sm border-border bg-background">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="flex h-full flex-col gap-8 p-6 pt-14">
                <Logo className="h-10 self-start" />
                <nav aria-label="Menu" className="flex flex-col">
                  {NAV_ITEMS.map((item) => (
                    <SheetClose asChild key={item.to}>
                      <Link
                        to={item.to}
                        activeOptions={{ exact: true }}
                        className="border-b border-border py-4 font-display text-lg font-semibold text-foreground data-[status=active]:text-gold"
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
                <WhatsAppCta size="pill" className="mt-auto w-full">
                  Solicitar orçamento
                </WhatsAppCta>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
