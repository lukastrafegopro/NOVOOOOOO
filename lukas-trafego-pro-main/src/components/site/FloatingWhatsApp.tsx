import { whatsappLink } from "@/lib/whatsapp";

import { WhatsAppIcon } from "./WhatsAppCta";

export function FloatingWhatsApp() {
  return (
    <a
      href={whatsappLink("geral")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp"
      className="fixed right-5 bottom-5 z-40 flex size-14 items-center justify-center rounded-full bg-whatsapp text-primary-foreground shadow-card transition-transform hover:scale-110"
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}
