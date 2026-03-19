import { siteConfig } from "./data/config.catalog.js";
import { products } from "./data/products.catalog.js?v=20260319-3";
import { cardMessages } from "./data/cardMessages.catalog.js";
import { instagramExtras, liveReservations, testimonials } from "./data/socialProof.catalog.js";
import { initCatalogShell } from "./modules/catalog.js";
import { initCountdownShell } from "./modules/countdown.catalog.js";
import { initCardMessagesShell } from "./modules/copyMessages.js";
import { initModalShell } from "./modules/modal.js";
import { initSocialProofShell } from "./modules/socialProof.catalog.js?v=20260319-4";
import { buildWhatsAppUrl } from "./modules/utils.js";

function fillBrandTokens() {
  document.querySelectorAll("[data-brand-name]").forEach((element) => {
    element.textContent = siteConfig.brandName;
  });

  document.querySelectorAll("[data-brand-location]").forEach((element) => {
    element.textContent = siteConfig.locationLabel;
  });

  const currentYear = document.querySelector("[data-current-year]");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }
}

function setPrimaryWhatsAppLinks() {
  const href = buildWhatsAppUrl({
    phone: siteConfig.whatsappNumber,
    message: siteConfig.defaultWhatsAppMessage,
  });

  document
    .querySelectorAll("[data-primary-whatsapp], [data-whatsapp-float]")
    .forEach((element) => {
      element.setAttribute("href", href);
    });
}

function setText(root, selector, text) {
  const element = root ? root.querySelector(selector) : document.querySelector(selector);

  if (!element || typeof text !== "string") {
    return;
  }

  element.textContent = text;
}

function prioritizeCatalogFlow() {
  const proofSection = document.querySelector("#prova-social");
  const seasonalSection = document.querySelector("#mais-opcoes");

  if (!proofSection || !seasonalSection || !proofSection.parentNode) {
    return;
  }

  proofSection.parentNode.insertBefore(seasonalSection, proofSection);
}

function tuneCatalogCopy() {
  setText(document, ".eyebrow--header", "Pascoa 2026");
  setText(document, ".section-title--hero", "Presentes de Pascoa para surpreender hoje");
  setText(document, ".hero-lead", "Buques, chocolates e caixinhas para pedir rapido no WhatsApp.");
  setText(document, ".hero-preview-card__caption strong", "Colecao pronta para presentear");
  setText(document, ".hero-preview-card__caption p", "Escolha, reserve e finalize no WhatsApp.");

  const heroTrustCards = document.querySelectorAll(".hero-trust__card");
  if (heroTrustCards[0]) {
    setText(heroTrustCards[0], "p", "Entrega em Canaa dos Carajas.");
  }
  if (heroTrustCards[1]) {
    setText(heroTrustCards[1], "p", "Pedido rapido com mensagem pronta.");
  }
  if (heroTrustCards[2]) {
    setText(heroTrustCards[2], "p", "Opcoes para namoro, familia e surpresa.");
  }

  const heroStripItems = document.querySelectorAll(".hero-strip__item");
  if (heroStripItems[0]) {
    setText(heroStripItems[0], "span", "Escolha rapida no celular.");
  }
  if (heroStripItems[1]) {
    setText(heroStripItems[1], "span", "Presentes com acabamento delicado.");
  }
  if (heroStripItems[2]) {
    setText(heroStripItems[2], "span", "Atendimento direto no WhatsApp.");
  }

  const countdownSection = document.querySelector("#contador");
  setText(countdownSection, ".eyebrow", "Pascoa 2026");
  setText(countdownSection, ".section-title", "Reserve antes da Pascoa");
  setText(countdownSection, ".section-text", "Escolha o presente e confirme pelo WhatsApp.");

  const productsSection = document.querySelector("#produtos");
  setText(productsSection, ".section-title", "Os mais pedidos da Pascoa");
  setText(productsSection, ".section-text", "Escolha o modelo e reserve no WhatsApp.");

  const proofSection = document.querySelector("#prova-social");
  setText(proofSection, ".eyebrow", "Posts reais");
  setText(proofSection, ".section-title", "Entregas e publicacoes reais da Zadoni");
  setText(proofSection, ".section-text", "Veja entregas e posts reais da Zadoni.");

  const seasonalSection = document.querySelector("#mais-opcoes");
  setText(seasonalSection, ".eyebrow", "Colecao de Pascoa");
  setText(seasonalSection, ".section-title", "Caixinhas e outras opcoes de Pascoa");

  const stepsSection = document.querySelector("#como-funciona");
  setText(stepsSection, ".section-title", "Escolha, reserve e receba em Canaa");
  const stepCards = stepsSection?.querySelectorAll(".step-card") || [];
  if (stepCards[0]) {
    setText(stepCards[0], "p", "Veja os modelos e escolha o seu favorito.");
  }
  if (stepCards[1]) {
    setText(stepCards[1], "p", "O pedido ja vai com mensagem pronta.");
  }
  if (stepCards[2]) {
    setText(stepCards[2], "p", "Consulte bairro, horario e disponibilidade.");
  }

  const messagesSection = document.querySelector("#mensagens-cartao");
  setText(messagesSection, ".eyebrow", "Cartao");
  setText(messagesSection, ".section-title", "Mensagens para acompanhar o presente");
  setText(messagesSection, ".section-text", "Toque para copiar.");

  const finalSection = document.querySelector("#cta-final");
  setText(finalSection, ".section-title", "Escolha seu presente e reserve no WhatsApp");
  setText(finalSection, ".section-text", "Atendimento rapido para Canaa dos Carajas.");
  setText(finalSection, ".fine-print", "Entrega sujeita a disponibilidade.");

  const modal = document.querySelector("[data-product-modal]");
  setText(modal, ".eyebrow", "Pedido rapido");
  setText(modal, "[data-modal-name]", "Detalhes do presente");
  setText(modal, "[data-modal-description]", "Imagem, valor e pedido no WhatsApp.");
}

document.addEventListener("DOMContentLoaded", () => {
  fillBrandTokens();
  setPrimaryWhatsAppLinks();
  prioritizeCatalogFlow();
  tuneCatalogCopy();

  initCountdownShell({
    root: document.querySelector("[data-countdown-root]"),
    targetDate: siteConfig.countdownTarget,
  });

  initCatalogShell({
    featuredRoot: document.querySelector("[data-featured-root]"),
    galleryRoot: document.querySelector("[data-gallery-root]"),
    products,
    featuredLimit: siteConfig.featuredLimit,
    galleryLimit: siteConfig.galleryLimit,
  });

  initSocialProofShell({
    testimonialsRoot: document.querySelector("[data-testimonials-root]"),
    feedRoot: document.querySelector("[data-feed-root]"),
    liveToast: document.querySelector("[data-live-toast]"),
    testimonials,
    instagramExtras,
    liveReservations,
  });

  initCardMessagesShell({
    root: document.querySelector("[data-card-messages-root]"),
    messages: cardMessages,
  });

  initModalShell(document.querySelector("[data-product-modal]"), {
    products,
    whatsappNumber: siteConfig.whatsappNumber,
    catalogBaseUrl: siteConfig.catalogBaseUrl,
  });
});
