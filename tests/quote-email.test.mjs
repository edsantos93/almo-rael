import test from "node:test";
import assert from "node:assert/strict";
import {
  QUOTE_EMAIL_ENDPOINT,
  QUOTE_EMAIL_SUBJECT,
  quoteEmailPayload,
  sendQuoteEmail,
} from "../src/interactions.js";

const quoteData = (overrides = {}) =>
  new Map(
    Object.entries({
      name: "  Pessoa de teste  ",
      phone: "(21) 90000-0000",
      neighborhood: "Bairro de teste",
      city: "Cidade de teste",
      application: "Piscina / área de lazer",
      message: "Imagem azul & vermelha?\nQuero orientação #1",
      company_website: "",
      ...overrides,
    }),
  );

const providerResponse = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });

test("email payload retains contact and installation information", () => {
  const data = quoteData();
  const payload = quoteEmailPayload(data);

  assert.equal(payload.name, "Pessoa de teste");
  assert.equal(payload["Telefone / WhatsApp"], data.get("phone"));
  assert.equal(payload["Bairro da instalação"], data.get("neighborhood"));
  assert.equal(payload["Cidade da instalação"], data.get("city"));
  assert.equal(payload["Aplicação da tela"], data.get("application"));
  assert.ok(payload.message.includes(data.get("message")));
  assert.equal(QUOTE_EMAIL_SUBJECT, "Novo pedido de orçamento // LP Almo Rael");
  assert.equal(payload._subject, QUOTE_EMAIL_SUBJECT);
  assert.equal(payload._template, "table");
  assert.equal(payload._url, "https://edsantos93.github.io/almo-rael/");
  assert.equal(payload._honey, "");
  assert.equal(Object.hasOwn(payload, "_captcha"), false);
  assert.equal(Object.hasOwn(payload, "_autoresponse"), false);
});

test("email payload accepts browser FormData and an optional description", () => {
  const data = new FormData();
  for (const [name, value] of quoteData({ message: "" }))
    data.append(name, value);

  const payload = quoteEmailPayload(data);
  assert.equal(payload.name, "Pessoa de teste");
  assert.ok(payload.message.trim().length > 0);
});

test("legacy email and dimensions cannot leak into the email payload", () => {
  const data = quoteData({
    email: "legacy-hidden@example.test",
    height: "7.37",
    width: "9.91",
  });
  const payload = quoteEmailPayload(data);
  const serialized = JSON.stringify(payload);

  for (const key of ["email", "height", "width"]) {
    assert.equal(Object.hasOwn(payload, key), false, `${key} key leaked`);
    assert.equal(serialized.includes(data.get(key)), false, `${key} value leaked`);
  }
  assert.equal(Object.hasOwn(payload, "Altura aproximada"), false);
  assert.equal(Object.hasOwn(payload, "Largura aproximada"), false);
});

test("email submission sends one JSON POST with an abort signal and no cookies", async () => {
  const data = quoteData();
  let calls = 0;
  await sendQuoteEmail(data, async (url, options) => {
    calls += 1;
    assert.equal(url, "https://formsubmit.co/ajax/vendas@almorael.com.br");
    assert.equal(url, QUOTE_EMAIL_ENDPOINT);
    assert.equal(options.method, "POST");
    const headers = new Headers(options.headers);
    assert.equal(headers.get("Content-Type"), "application/json");
    assert.equal(headers.get("Accept"), "application/json");
    assert.equal(options.credentials, "omit");
    assert.ok(options.signal instanceof AbortSignal);
    assert.equal(options.signal.aborted, false);
    assert.deepEqual(JSON.parse(options.body), quoteEmailPayload(data));
    return providerResponse({ success: true });
  });
  assert.equal(calls, 1);
});

test("email submission accepts explicit boolean and string success responses", async (t) => {
  for (const success of [true, "true"]) {
    await t.test(`provider success ${JSON.stringify(success)}`, async () => {
      await assert.doesNotReject(() =>
        sendQuoteEmail(quoteData(), async () => providerResponse({ success })),
      );
    });
  }
});

test("email submission rejects refused or missing success responses", async (t) => {
  for (const body of [
    { success: false, message: "Synthetic provider refusal" },
    { success: "false", message: "Synthetic provider refusal" },
    { message: "No delivery acknowledgement" },
  ]) {
    await t.test(JSON.stringify(body), async () => {
      await assert.rejects(() =>
        sendQuoteEmail(quoteData(), async () => providerResponse(body)),
      );
    });
  }
});

test("an activation notice is rejected even when the provider marks success", async () => {
  await assert.rejects(() =>
    sendQuoteEmail(quoteData(), async () =>
      providerResponse({
        success: true,
        message: "Please activate this form using the activation email.",
      }),
    ),
  );
});

test("HTTP errors are rejected even when the response body claims success", async () => {
  await assert.rejects(() =>
    sendQuoteEmail(quoteData(), async () =>
      providerResponse({ success: true }, 429),
    ),
  );
});

test("HTML or malformed JSON responses cannot be reported as successful", async (t) => {
  for (const body of ["<!doctype html><title>Service unavailable</title>", "{"]) {
    await t.test(body, async () => {
      await assert.rejects(() =>
        sendQuoteEmail(quoteData(), async () => new Response(body)),
      );
    });
  }
});

test("network and simulated timeout failures reject without retrying", async (t) => {
  for (const error of [
    new TypeError("Synthetic network failure"),
    new DOMException("Synthetic timeout", "AbortError"),
  ]) {
    await t.test(error.name, async () => {
      let calls = 0;
      await assert.rejects(() =>
        sendQuoteEmail(quoteData(), async () => {
          calls += 1;
          throw error;
        }),
      );
      assert.equal(calls, 1);
    });
  }
});

test("a filled honeypot blocks submission before the transport is called", async () => {
  let calls = 0;
  await assert.rejects(() =>
    sendQuoteEmail(
      quoteData({ company_website: "https://bot.example.test" }),
      async () => {
        calls += 1;
        return providerResponse({ success: true });
      },
    ),
  );
  assert.equal(calls, 0);
});
