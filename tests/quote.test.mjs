import test from "node:test";
import assert from "node:assert/strict";
import {
  isBrazilPhone,
  quoteMessage,
  quoteWhatsAppDestination,
  quoteEmailPayload,
} from "../src/interactions.js";

test("Brazilian phone validation accepts formatted numbers and rejects invalid DDD", () => {
  for (const phone of [
    "(21) 99947-3143",
    "+55 (21) 99947-3143",
    "(21) 2668-5096",
  ])
    assert.equal(isBrazilPhone(phone), true);
  for (const phone of [
    "",
    "(20) 99947-3143",
    "11111111111",
    "(21) 89947-3143",
    "99947-3143",
  ])
    assert.equal(isBrazilPhone(phone), false);
});

test("both channels retain installation details and safely encode message text", () => {
  const data = new Map(
    Object.entries({
      name: "João & Ana",
      phone: "(21) 99947-3143",
      neighborhood: "São José",
      city: "Rio / RJ",
      application: "Piscina / área de lazer",
      message: "LED? azul & vermelho #1",
    }),
  );
  const message = quoteMessage(data);
  assert.match(message, /Nome: João & Ana/);
  assert.ok(message.includes(data.get("phone")));
  assert.match(message, /Bairro: São José/);
  assert.match(message, /Cidade: Rio \/ RJ/);
  assert.ok(message.includes(data.get("application")));
  assert.ok(message.includes(data.get("message")));
  const whatsapp = new URL(quoteWhatsAppDestination(data));
  assert.equal(whatsapp.hostname, "wa.me");
  assert.equal(whatsapp.pathname, "/5521999473143");
  assert.equal(whatsapp.searchParams.get("text"), message);
  const email = quoteEmailPayload(data);
  assert.equal(email.name, "João & Ana");
  assert.equal(email["Telefone / WhatsApp"], data.get("phone"));
  assert.equal(email["Bairro da instalação"], "São José");
  assert.equal(email["Cidade da instalação"], "Rio / RJ");
  assert.equal(email["Aplicação da tela"], data.get("application"));
  assert.equal(email.message, "LED? azul & vermelho #1");
});

test("legacy email and dimensions cannot leak into the WhatsApp message", () => {
  const data = new Map(
    Object.entries({
      name: "Pessoa de teste",
      phone: "(21) 90000-0000",
      neighborhood: "Bairro de teste",
      city: "Cidade de teste",
      application: "Piscina / área de lazer",
      message: "Quero orientação para o meu espaço.",
      email: "legacy-hidden@example.test",
      height: "7.37",
      width: "9.91",
    }),
  );
  const message = quoteMessage(data);
  const whatsappText = new URL(quoteWhatsAppDestination(data)).searchParams.get(
    "text",
  );

  assert.equal(whatsappText, message);
  for (const key of ["email", "height", "width"])
    assert.equal(message.includes(data.get(key)), false, `${key} leaked`);
  assert.doesNotMatch(message, /E-mail:|Altura aproximada:|Largura aproximada:/i);
});
