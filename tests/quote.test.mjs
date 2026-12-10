import test from "node:test";
import assert from "node:assert/strict";
import {
  isBrazilPhone,
  quoteMessage,
  quoteDestination,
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
      email: "teste@example.com",
      phone: "(21) 99947-3143",
      neighborhood: "São José",
      city: "Rio / RJ",
      application: "Piscina / área de lazer",
      message: "LED? azul & vermelho #1",
    }),
  );
  const message = quoteMessage(data);
  assert.match(message, /Bairro: São José/);
  assert.match(message, /Cidade: Rio \/ RJ/);
  assert.match(message, /Altura aproximada: A definir/);
  const whatsapp = new URL(quoteDestination("whatsapp", data));
  assert.equal(whatsapp.hostname, "wa.me");
  assert.equal(whatsapp.pathname, "/5521999473143");
  assert.equal(whatsapp.searchParams.get("text"), message);
  const email = new URL(quoteDestination("email", data));
  assert.equal(email.pathname, "vendas@almorael.com.br");
  assert.equal(email.searchParams.get("body"), message);
});
