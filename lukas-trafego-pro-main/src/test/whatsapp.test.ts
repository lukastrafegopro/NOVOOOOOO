import { describe, expect, it } from "vitest";

import { whatsappLink } from "@/lib/whatsapp";

function parse(link: string) {
  const url = new URL(link);
  return { base: `${url.origin}${url.pathname}`, text: url.searchParams.get("text") };
}

describe("links do WhatsApp", () => {
  it("tráfego pago abre o número oficial com a mensagem de tráfego", () => {
    expect(parse(whatsappLink("trafego"))).toEqual({
      base: "https://wa.me/5588996054823",
      text: "Olá! Conheci a Lukas Tráfego Pro pelo site e gostaria de saber mais sobre gestão de tráfego pago.",
    });
  });

  it("cardápio digital usa a mensagem de cardápio", () => {
    expect(parse(whatsappLink("cardapio"))).toEqual({
      base: "https://wa.me/5588996054823",
      text: "Olá! Tenho interesse em criar um cardápio digital profissional para meu delivery.",
    });
  });

  it("criação de sites usa a mensagem de sites", () => {
    expect(parse(whatsappLink("sites"))).toEqual({
      base: "https://wa.me/5588996054823",
      text: "Olá! Gostaria de solicitar um orçamento para criação de um site profissional.",
    });
  });

  it("contato geral usa a mensagem geral", () => {
    expect(parse(whatsappLink("geral"))).toEqual({
      base: "https://wa.me/5588996054823",
      text: "Olá! Conheci a Lukas Tráfego Pro pelo site e gostaria de conversar sobre os serviços.",
    });
  });
});
