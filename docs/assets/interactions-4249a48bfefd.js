const BRAZIL_AREA_CODES = new Set([
  11, 12, 13, 14, 15, 16, 17, 18, 19, 21, 22, 24, 27, 28, 31, 32, 33, 34, 35,
  37, 38, 41, 42, 43, 44, 45, 46, 47, 48, 49, 51, 53, 54, 55, 61, 62, 63, 64,
  65, 66, 67, 68, 69, 71, 73, 74, 75, 77, 79, 81, 82, 83, 84, 85, 86, 87, 88,
  89, 91, 92, 93, 94, 95, 96, 97, 98, 99,
]);

export function isBrazilPhone(value) {
  let digits = String(value ?? "").replace(/\D/g, "");
  if ((digits.length === 12 || digits.length === 13) && digits.startsWith("55"))
    digits = digits.slice(2);
  if (digits.startsWith("0")) digits = digits.slice(1);
  if (
    !BRAZIL_AREA_CODES.has(Number(digits.slice(0, 2))) ||
    /^(\d)\1+$/.test(digits)
  )
    return false;
  return digits.length === 11
    ? digits[2] === "9"
    : digits.length === 10 && /^[2-5]/.test(digits.slice(2));
}

export function quoteMessage(data) {
  const value = (name) => String(data.get(name) ?? "").trim();
  return [
    "Olá, Almo Rael! Quero um orçamento personalizado.",
    "",
    `Nome: ${value("name")}`,
    `Telefone / WhatsApp: ${value("phone")}`,
    `E-mail: ${value("email")}`,
    `Bairro: ${value("neighborhood")}`,
    `Cidade: ${value("city")}`,
    `Aplicação: ${value("application")}`,
    `Altura aproximada: ${value("height") ? `${value("height")} m` : "A definir"}`,
    `Largura aproximada: ${value("width") ? `${value("width")} m` : "A definir"}`,
    `Sobre o projeto: ${value("message") || "Gostaria de orientação da equipe."}`,
  ].join("\n");
}

export function quoteWhatsAppDestination(data) {
  const body = encodeURIComponent(quoteMessage(data));
  return `https://wa.me/5521999473143?text=${body}`;
}

export const QUOTE_EMAIL_ENDPOINT =
  "https://formsubmit.co/ajax/vendas@almorael.com.br";

export function quoteEmailPayload(data) {
  const value = (name) => String(data.get(name) ?? "").trim();
  return {
    name: value("name"),
    email: value("email"),
    "Telefone / WhatsApp": value("phone"),
    "Bairro da instalação": value("neighborhood"),
    "Cidade da instalação": value("city"),
    "Aplicação da tela": value("application"),
    "Altura aproximada": value("height") ? `${value("height")} m` : "A definir",
    "Largura aproximada": value("width") ? `${value("width")} m` : "A definir",
    message: value("message") || "Gostaria de orientação da equipe.",
    _subject: "Solicitação de orçamento — Almo Rael",
    _template: "table",
    _url: "https://edsantos93.github.io/almo-rael/",
    _honey: value("company_website"),
  };
}

export async function sendQuoteEmail(data, fetchImpl = globalThis.fetch) {
  const payload = quoteEmailPayload(data);
  if (payload._honey) throw new Error("Invalid form submission.");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetchImpl(QUOTE_EMAIL_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      credentials: "omit",
      cache: "no-store",
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    if (!response.ok) throw new Error("Email service rejected the request.");
    const result = await response.json();
    if (
      !(result?.success === true || result?.success === "true") ||
      /activat/i.test(String(result?.message ?? ""))
    )
      throw new Error("Email submission was not confirmed.");
    return result;
  } finally {
    clearTimeout(timeout);
  }
}

export function setupQuoteForm() {
  const form = document.querySelector("#form-orcamento");
  if (!form) return;
  const phone = form.elements.phone;
  const status = form.querySelector(".form__status");
  const emailButton = form.querySelector('[value="email"]');
  let sending = false;
  const validatePhone = () =>
    phone.setCustomValidity(
      phone.value && !isBrazilPhone(phone.value)
        ? "Informe um telefone brasileiro válido com DDD."
        : "",
    );
  phone.addEventListener("input", validatePhone);
  form.addEventListener("input", () => {
    if (!sending) {
      status.textContent = "";
      delete status.dataset.state;
    }
  });
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending) return;
    validatePhone();
    if (!form.reportValidity()) return;
    const channel =
      event.submitter?.value === "whatsapp" ? "whatsapp" : "email";
    const data = new FormData(form);
    if (channel === "whatsapp") {
      delete status.dataset.state;
      status.textContent =
        "Continue no WhatsApp para revisar e enviar sua solicitação.";
      const destination = quoteWhatsAppDestination(data);
      const opened = window.open(destination, "_blank", "noopener,noreferrer");
      if (opened) opened.opener = null;
      return;
    }

    sending = true;
    const controls = [
      ...form.querySelectorAll("input, select, textarea, button"),
    ].map((control) => [control, control.disabled]);
    const originalButton = emailButton.innerHTML;
    controls.forEach(([control]) => {
      control.disabled = true;
    });
    form.setAttribute("aria-busy", "true");
    emailButton.textContent = "Enviando…";
    status.dataset.state = "sending";
    status.textContent = "Enviando sua solicitação…";
    try {
      await sendQuoteEmail(data);
      form.reset();
      phone.setCustomValidity("");
      status.dataset.state = "success";
      status.textContent =
        "Solicitação enviada! A equipe da Almo Rael retornará pelo contato informado.";
    } catch {
      status.dataset.state = "error";
      status.textContent =
        "Não foi possível confirmar o envio. Seus dados foram mantidos. Tente novamente ou continue pelo WhatsApp.";
    } finally {
      controls.forEach(([control, disabled]) => {
        control.disabled = disabled;
      });
      emailButton.innerHTML = originalButton;
      form.removeAttribute("aria-busy");
      sending = false;
    }
  });
}

export function setupSolutionCarousels(reducedMotion) {
  document.querySelectorAll(".solution-carousel").forEach((carousel) => {
    const track = carousel.querySelector(".solution-carousel__track");
    const previous = carousel.querySelector("[data-prev]");
    const next = carousel.querySelector("[data-next]");
    const status = carousel.querySelector(".carousel-status");
    const count = track.children.length;
    let frame;
    const current = () => Math.round(track.scrollLeft / track.clientWidth);
    const update = () => {
      const index = current();
      status.textContent = `${String(index + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
      previous.disabled = index === 0;
      next.disabled = index >= count - 1;
    };
    const move = (delta) =>
      track.scrollTo({
        left:
          Math.max(0, Math.min(count - 1, current() + delta)) *
          track.clientWidth,
        behavior: reducedMotion ? "instant" : "smooth",
      });
    previous.addEventListener("click", () => move(-1));
    next.addEventListener("click", () => move(1));
    track.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }
    });
    track.addEventListener(
      "scroll",
      () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(update);
      },
      { passive: true },
    );
    new ResizeObserver(update).observe(track);
    update();
  });
}

const escapePhotoText = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ],
  );

export function renderPhoto(photo, classes = "media") {
  const src = escapePhotoText(photo.src);
  const alt = escapePhotoText(photo.alt || photo.caption);
  const position = escapePhotoText(photo.position || "50% 50%");
  return `<figure class="${classes}"><a class="photo-link" href="${src}" target="_blank" rel="noopener noreferrer" aria-label="Ampliar foto: ${alt}"><img src="${src}" alt="${alt}" loading="lazy" decoding="async" style="object-position:${position}" /></a>${photo.caption ? `<figcaption>${escapePhotoText(photo.caption)}</figcaption>` : ""}</figure>`;
}

export function renderPhotoCarousel(id, label, photos) {
  const name = escapePhotoText(label);
  return `<div class="solution-carousel" role="region" aria-roledescription="carrossel" aria-label="${name}"><div class="solution-carousel__track" id="${id}" tabindex="0" aria-label="Fotos de ${name}. Deslize ou use as setas.">${photos.map((photo) => renderPhoto(photo)).join("")}</div><div class="carousel-controls"><span class="carousel-status" aria-live="polite">01 / ${String(photos.length).padStart(2, "0")}</span><span class="carousel-hint">Deslize para explorar</span><button type="button" data-prev aria-controls="${id}" aria-label="Foto anterior: ${name}">←</button><button type="button" data-next aria-controls="${id}" aria-label="Próxima foto: ${name}">→</button></div></div>`;
}
