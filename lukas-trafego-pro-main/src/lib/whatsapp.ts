export const WHATSAPP_NUMBER = "5588996054823";
export const WHATSAPP_DISPLAY = "(88) 99605-4823";

export const WHATSAPP_MESSAGES = {
  trafego:
    "Olá! Conheci a Lukas Tráfego Pro pelo site e gostaria de saber mais sobre gestão de tráfego pago.",
  cardapio: "Olá! Tenho interesse em criar um cardápio digital profissional para meu delivery.",
  sites: "Olá! Gostaria de solicitar um orçamento para criação de um site profissional.",
  geral: "Olá! Conheci a Lukas Tráfego Pro pelo site e gostaria de conversar sobre os serviços.",
} as const;

export type WhatsAppTopic = keyof typeof WHATSAPP_MESSAGES;

export function whatsappLink(topic: WhatsAppTopic = "geral"): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGES[topic])}`;
}
