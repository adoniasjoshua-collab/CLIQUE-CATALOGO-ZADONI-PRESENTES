import { siteConfig } from "./data/config.catalog.js";
import {
  messageCategories,
  messageLibrary,
  messageStyles,
} from "./data/messageAssistant.catalog.js";
import { products } from "./data/products.catalog.js?v=20260319-3";
import { instagramExtras, liveReservations, testimonials } from "./data/socialProof.catalog.js";
import { initCatalogLanding } from "./modules/catalogLanding.js";
import { initCountdownLanding } from "./modules/countdownLanding.js";
import { initMessageSelector } from "./modules/messageSelector.js";
import { initModalShell } from "./modules/modal.js";
import { initSocialProofShell } from "./modules/socialProof.catalog.js?v=20260319-4";
import { buildWhatsAppUrl, formatProductPrice } from "./modules/utils.js";

const sameDayIds = new Set([
  "buque-te-amo",
  "buque-de-pascoa",
  "cone-show-pascoa",
  "caixinha-xicara-pascoa",
  "caixa-chocolate-pascoa",
  "caixa-ovo-de-pascoa",
  "caixinha-pascoa-oficial",
  "pelucia-de-pascoa",
  "ovo-ferrero-rocher",
]);

const impressIds = new Set([
  "box-romantico-te-amo",
  "box-especial-de-cetim",
  "box-girassol-te-amo",
  "caixa-ovo-de-pascoa",
  "buque-de-pascoa",
]);

const quickDecisionPresets = [
  {
    key: "namorada",
    emoji: "💘",
    title: "Presente para Namorada",
    hint: "Romantico e facil de escolher.",
    filterTitle: "Sugestoes para namorada",
    filterDescription: "Presentes romanticos com decisao rapida para impressionar sem complicacao.",
    predicate: (product) => product.recomendadoPara.includes("namorada"),
  },
  {
    key: "esposa",
    emoji: "💍",
    title: "Presente para Esposa",
    hint: "Mais presenca para emocionar.",
    filterTitle: "Sugestoes para esposa",
    filterDescription: "Opcoes com mais impacto visual para um presente memoravel.",
    predicate: (product) => product.recomendadoPara.includes("esposa"),
  },
  {
    key: "hoje",
    emoji: "⚡",
    title: "Preciso Hoje",
    hint: "Entrega local com decisao rapida.",
    filterTitle: "Opcoes para pedir hoje",
    filterDescription: "Selecao enxuta para quem quer agilidade e resposta rapida no WhatsApp.",
    predicate: (product) => sameDayIds.has(product.id),
  },
  {
    key: "impressionar",
    emoji: "🔥",
    title: "Quero Impressionar",
    hint: "Maior impacto para a ocasiao.",
    filterTitle: "Presentes para impressionar",
    filterDescription: "Escolhas de maior impacto visual para marcar a data logo no primeiro olhar.",
    predicate: (product) => impressIds.has(product.id),
  },
];

const helperCards = [
  {
    label: "Mais Romantico ❤️",
    productId: "box-romantico-te-amo",
    kicker: "Para emocionar logo no primeiro olhar.",
    cta: "Ver o mais romantico",
  },
  {
    label: "Mais Pedido 🔥",
    productId: "buque-te-amo",
    kicker: "Escolha segura para quem quer converter rapido.",
    cta: "Ver o mais pedido",
  },
  {
    label: "Melhor Custo-Beneficio 💰",
    productId: "cone-show-pascoa",
    kicker: "Preco direto e decisao muito facil.",
    cta: "Ver o melhor valor",
  },
];

const whatsappHelpOptions = [
  {
    label: "Preciso de presente para minha namorada",
    description: "Receba uma sugestao romantica com preco visivel.",
    message: "Ola! Preciso de um presente para minha namorada. Pode me sugerir as melhores opcoes com preco?",
  },
  {
    label: "Sugira a melhor opcao",
    description: "Atalho para quem quer uma indicacao direta.",
    message: "Ola! Quero que voce me sugira a melhor opcao de presente da Zadoni para hoje.",
  },
  {
    label: "Preciso para hoje",
    description: "Peca opcoes com entrega local no mesmo dia.",
    message: "Ola! Preciso de um presente para hoje em Canaa dos Carajas. O que voce tem com entrega rapida?",
  },
  {
    label: "Qual e o mais popular?",
    description: "Leva direto para o que vende mais.",
    message: "Ola! Quero saber qual e o presente mais popular da Zadoni hoje.",
  },
];

function getPublicProducts(items) {
  return items.filter((product) => Number.isFinite(product.preco) && product.preco > 0);
}

function renderShell(publicCount) {
  return `
    <header class="site-header">
      <div class="container site-header__inner">
        <div class="site-header__brand">
          <p class="eyebrow eyebrow--header">Landing de vendas local</p>
          <h1 class="brand" data-brand-name>${siteConfig.brandName}</h1>
          <p class="location" data-brand-location>${siteConfig.locationLabel}</p>
        </div>

        <nav class="quick-nav" aria-label="Navegacao principal">
          <a class="quick-nav__link" href="#decisao-rapida">Decidir rapido</a>
          <a class="quick-nav__link" href="#mais-pedidos">Mais pedidos</a>
          <a class="quick-nav__link" href="#catalogo-completo">Catalogo</a>
          <a class="quick-nav__link" href="#mensagens-inteligentes">Mensagens</a>
          <a class="quick-nav__link" href="#ajuda-whatsapp">WhatsApp</a>
        </nav>

        <a class="button button--header" data-primary-whatsapp href="#" target="_blank" rel="noreferrer">
          WhatsApp agora
        </a>
      </div>
    </header>

    <main id="conteudo">
      <section id="hero" class="section section--hero">
        <div class="container">
          <div class="hero-shell surface">
            <div class="hero-shell__content">
              <span class="hero-badge">Entrega somente em Canaa dos Carajas</span>
              <p class="eyebrow">Escolha em menos de 10 segundos</p>
              <h2 class="section-title section-title--hero">Encontre o presente perfeito em segundos ❤️</h2>
              <p class="hero-lead">
                Presentes romanticos, boxes com chocolate e buques prontos para impressionar sem enrolacao.
              </p>

              <div class="button-row">
                <a class="button" href="#catalogo-completo">Ver catalogo agora</a>
                <a class="button button--ghost" data-primary-whatsapp href="#" target="_blank" rel="noreferrer">
                  Pedir no WhatsApp
                </a>
              </div>

              <p class="hero-urgency">Disponibilidade limitada hoje. Quanto antes chamar, maior a chance de entrega no mesmo dia.</p>

              <div class="hero-stat-grid">
                <article class="hero-stat">
                  <strong>${publicCount} presentes com preco</strong>
                  <p>Vitrine publica para decidir sem pedir tabela.</p>
                </article>
                <article class="hero-stat">
                  <strong>Entrega local</strong>
                  <p>Fluxo pensado para atender somente Canaa dos Carajas.</p>
                </article>
                <article class="hero-stat">
                  <strong>Mensagem pronta</strong>
                  <p>O clique ja abre o WhatsApp com pedido quase fechado.</p>
                </article>
              </div>
            </div>

            <div class="hero-shell__visual">
              <div class="hero-orbit hero-orbit--rose" aria-hidden="true"></div>
              <div class="hero-orbit hero-orbit--lavender" aria-hidden="true"></div>

              <div class="hero-preview-card surface">
                <span class="hero-preview-card__tag">Mais pedidos da Zadoni</span>
                <img
                  src="./assets/images/imageshero-optimized/Caixinhapascoaoficial.jpeg"
                  alt="Colecao real de presentes da Zadoni"
                  loading="eager"
                  decoding="async"
                />
                <div class="hero-preview-card__caption">
                  <strong>Simples de escolher. Facil de pedir.</strong>
                  <p>Veja a foto real, o preco e toque no CTA para abrir a conversa no WhatsApp.</p>
                </div>
              </div>

              <div class="hero-preview-notes" aria-label="Informacoes de apoio">
                <div class="floating-note">
                  <strong>Entrega hoje</strong>
                  <span>Sujeito a bairro e horario.</span>
                </div>
                <div class="floating-note">
                  <strong>Atendimento local</strong>
                  <span>Somente Canaa dos Carajas.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="decisao-rapida" class="section section--compact">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Bloco principal de decisao</p>
            <h2 class="section-title">Escolha em 5 segundos</h2>
            <p class="section-text">Toque na intencao de compra e veja as opcoes mais provaveis de fechar rapido.</p>
          </div>
          <div class="decision-grid" data-decision-root></div>
        </div>
      </section>

      <section id="mais-pedidos" class="section">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Alta conversao</p>
            <h2 class="section-title">🔥 Mais escolhidos hoje em Canaa</h2>
            <p class="section-text">Fotos reais, preco forte e CTA direto para tirar a hesitacao da compra.</p>
          </div>
          <div class="shell-grid shell-grid--products" data-featured-root></div>
        </div>
      </section>

      <section id="catalogo-completo" class="section section--tint">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Catalogo completo</p>
            <h2 class="section-title">Todos os presentes com preco visivel</h2>
            <p class="section-text">Sem esconder valor. Compare rapido, escolha e clique para pedir.</p>
          </div>

          <div class="catalog-toolbar surface">
            <div class="catalog-status" data-catalog-status aria-live="polite"></div>
            <button class="button button--ghost catalog-toolbar__reset" type="button" data-reset-catalog>
              Ver todos os presentes
            </button>
          </div>

          <div class="shell-grid shell-grid--products" data-gallery-root></div>
        </div>
      </section>

      <section id="ajuda-escolha" class="section">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Nao erre na escolha</p>
            <h2 class="section-title">Nao sabe o que escolher?</h2>
            <p class="section-text">Use um dos atalhos abaixo e chegue mais rapido no presente certo.</p>
          </div>
          <div class="helper-grid" data-helper-root></div>
        </div>
      </section>

      <section id="mensagens-inteligentes" class="section section--tint">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Assistente inteligente de mensagens</p>
            <h2 class="section-title">&#128140; Escolha uma mensagem que toque o coração</h2>
            <p class="section-text">Selecione a categoria, escolha o estilo e envie pelo WhatsApp sem sair da página.</p>
          </div>
          <div data-message-selector-root></div>
        </div>
      </section>

      <section id="prova-social" class="section">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Confianca local</p>
            <h2 class="section-title">Pessoas em Canaa estao comprando agora</h2>
            <p class="section-text">Posts reais, entregas reais e atividade local para reforcar confianca na decisao.</p>
          </div>
          <div class="shell-grid shell-grid--proof" data-testimonials-root></div>
          <div class="feed-wrapper" data-feed-root></div>
        </div>
      </section>

      <section id="urgencia" class="section section--tint">
        <div class="container">
          <div class="section-heading section-heading--center">
            <p class="eyebrow">Urgencia e escassez</p>
            <h2 class="section-title">Peça hoje para aumentar a chance de entrega no mesmo dia</h2>
            <p class="section-text">Quando a data aperta, quem decide primeiro leva as melhores opcoes.</p>
          </div>

          <div data-countdown-root></div>

          <div class="urgency-grid">
            <article class="urgency-card">
              <strong>Poucas unidades em pronta entrega</strong>
              <p>Os presentes mais procurados giram primeiro durante a campanha.</p>
            </article>
            <article class="urgency-card">
              <strong>Entrega local sob consulta</strong>
              <p>Centro, Novo Horizonte e outros bairros dependem do horario do pedido.</p>
            </article>
            <article class="urgency-card">
              <strong>O WhatsApp fecha mais rapido</strong>
              <p>Chame agora para confirmar bairro, disponibilidade e melhor opcao.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="ajuda-whatsapp" class="section">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Ajuda rapida</p>
            <h2 class="section-title">Precisa de ajuda para escolher?</h2>
            <p class="section-text">Use um atalho pronto e deixe a equipe sugerir a melhor opcao pelo WhatsApp.</p>
          </div>
          <div class="smart-help-grid" data-help-root></div>
        </div>
      </section>

      <section id="confianca-local" class="section section--compact">
        <div class="container">
          <div class="section-heading">
            <p class="eyebrow">Autoridade local</p>
            <h2 class="section-title">Zadoni e um negocio local em Canaa dos Carajas</h2>
            <p class="section-text">A pagina foi pensada para funcionar como uma vendedora digital 24 horas por dia.</p>
          </div>

          <div class="trust-grid">
            <article class="trust-card">
              <strong>Loja local de presentes</strong>
              <p>Atendimento focado em Canaa dos Carajas, com conversa direta e sem etapa desnecessaria.</p>
            </article>
            <article class="trust-card">
              <strong>Precos claros e fotos reais</strong>
              <p>Quem entra na pagina entende rapido o valor e o estilo de cada presente.</p>
            </article>
            <article class="trust-card">
              <strong>Instagram e WhatsApp ativos</strong>
              <p>Veja publicacoes reais e continue a conversa no canal que mais converte.</p>
              <div class="button-row button-row--compact">
                <a class="button button--ghost" data-instagram-direct href="#" target="_blank" rel="noreferrer">
                  Abrir Instagram
                </a>
                <a class="button" data-primary-whatsapp href="#" target="_blank" rel="noreferrer">
                  Falar agora
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="cta-final" class="section section--final">
        <div class="container">
          <div class="surface final-cta">
            <div class="final-cta__content">
              <p class="eyebrow">Conversao direta</p>
              <h2 class="section-title">Escolha agora e feche pelo WhatsApp em poucos toques</h2>
              <p class="section-text">
                Quanto antes voce chamar, mais rapido confirmamos a opcao ideal, a disponibilidade e a entrega local.
              </p>
              <div class="button-row">
                <a class="button" data-primary-whatsapp href="#" target="_blank" rel="noreferrer">
                  Pedir no WhatsApp
                </a>
                <a class="button button--ghost" href="#catalogo-completo">Ver catalogo completo</a>
              </div>
              <p class="fine-print">Entrega sujeita a bairro, horario e disponibilidade do dia.</p>
            </div>
            <div class="final-cta__glow" aria-hidden="true"></div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer">
      <div class="container site-footer__inner">
        <p>
          <strong data-brand-name>${siteConfig.brandName}</strong>
          <span>•</span>
          <span data-brand-location>${siteConfig.locationLabel}</span>
        </p>
        <p>&copy; <span data-current-year></span> Landing de conversao para vendas via WhatsApp.</p>
      </div>
    </footer>

    <dialog class="product-modal" data-product-modal aria-labelledby="modal-titulo">
      <button class="modal-close" type="button" data-modal-close aria-label="Fechar modal">
        Fechar
      </button>
      <div class="product-modal__body">
        <div class="product-modal__media">
          <img
            src="./assets/images/imageshero-optimized/Caixinhapascoaoficial.jpeg"
            alt="Foto do produto"
            data-modal-image
          />
        </div>
        <div class="product-modal__content">
          <p class="eyebrow">Pedido rapido</p>
          <h2 id="modal-titulo" data-modal-name>Detalhes do presente</h2>
          <p class="price" data-modal-price>R$ 0,00</p>
          <p data-modal-description>Veja o produto e avance para o WhatsApp com a mensagem pronta.</p>
          <form class="product-order-form" data-modal-order-form>
            <p class="product-order-form__title">Complete se quiser agilizar ainda mais</p>
            <div class="product-order-form__grid">
              <label class="field">
                <span>Nome do cliente</span>
                <input type="text" name="customerName" data-customer-name placeholder="Opcional" autocomplete="name" />
              </label>
              <label class="field">
                <span>Bairro</span>
                <input type="text" name="customerNeighborhood" data-customer-neighborhood placeholder="Opcional" />
              </label>
              <label class="field field--full">
                <span>Endereco</span>
                <input type="text" name="customerAddress" data-customer-address placeholder="Opcional" autocomplete="street-address" />
              </label>
              <label class="field field--full">
                <span>Entrega ou retirada</span>
                <select name="customerFulfillment" data-customer-fulfillment>
                  <option value="">Escolher depois</option>
                  <option value="Entrega">Entrega</option>
                  <option value="Retirada">Retirada</option>
                </select>
              </label>
            </div>
            <p class="product-order-form__hint">Todos os campos sao opcionais.</p>
          </form>
          <div class="button-row">
            <a class="button" data-modal-whatsapp href="#" target="_blank" rel="noreferrer">
              Pedir no WhatsApp
            </a>
            <button class="button button--ghost" type="button" data-modal-zoom>
              Ampliar imagem
            </button>
          </div>
        </div>
      </div>
    </dialog>

    <div class="live-toast" data-live-toast aria-live="polite" aria-atomic="true"></div>

    <a
      class="whatsapp-float"
      data-whatsapp-float
      href="#"
      target="_blank"
      rel="noreferrer"
      aria-label="Abrir conversa no WhatsApp"
    >
      WhatsApp agora
    </a>
  `;
}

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

function setInstagramDirectLink() {
  const fallbackUrl =
    testimonials.find((item) => item.instagramUrl)?.instagramUrl ||
    instagramExtras[0]?.url ||
    "https://www.instagram.com/";

  document.querySelectorAll("[data-instagram-direct]").forEach((element) => {
    element.setAttribute("href", fallbackUrl);
  });
}

function updateMeta() {
  document.title = "Zadoni Variedades | Presentes para pedir rapido no WhatsApp";

  const description =
    "Landing de alta conversao da Zadoni Variedades com presentes romanticos, chocolates e entrega local em Canaa dos Carajas.";

  const metaDescription = document.querySelector('meta[name="description"]');
  if (metaDescription) {
    metaDescription.setAttribute("content", description);
  }

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute("content", "Zadoni Variedades | Presentes com pedido rapido no WhatsApp");
  }

  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) {
    ogDescription.setAttribute("content", description);
  }

  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) {
    twitterTitle.setAttribute("content", "Zadoni Variedades | Presentes com pedido rapido no WhatsApp");
  }

  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) {
    twitterDescription.setAttribute("content", description);
  }
}

function scrollToCatalog() {
  document.querySelector("#catalogo-completo")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
}

function renderQuickDecisionButtons(root, catalogApi) {
  if (!root) {
    return () => {};
  }

  const presetMap = new Map(quickDecisionPresets.map((preset) => [preset.key, preset]));

  root.innerHTML = quickDecisionPresets
    .map(
      (preset) => `
        <button class="decision-card" type="button" data-decision-key="${preset.key}">
          <span class="decision-card__emoji" aria-hidden="true">${preset.emoji}</span>
          <span class="decision-card__title">${preset.title}</span>
          <span class="decision-card__hint">${preset.hint}</span>
        </button>
      `,
    )
    .join("");

  const setActiveDecision = (key) => {
    root.querySelectorAll("[data-decision-key]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.decisionKey === key);
    });
  };

  root.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-decision-key]");

    if (!trigger) {
      return;
    }

    const preset = presetMap.get(trigger.dataset.decisionKey);

    if (!preset) {
      return;
    }

    catalogApi.setFilter({
      key: preset.key,
      title: preset.filterTitle,
      description: preset.filterDescription,
      predicate: preset.predicate,
    });
    setActiveDecision(preset.key);
    scrollToCatalog();
  });

  return () => setActiveDecision("");
}

function renderHelperCards(root, publicProducts) {
  if (!root) {
    return;
  }

  const productMap = new Map(publicProducts.map((product) => [product.id, product]));

  root.innerHTML = helperCards
    .map((item) => {
      const product = productMap.get(item.productId);

      if (!product) {
        return "";
      }

      return `
        <article class="helper-card">
          <div class="helper-card__media">
            <img src="${product.imagem}" alt="${product.nome}" loading="lazy" />
          </div>
          <div class="helper-card__body">
            <span class="preview-card__tag">${item.label}</span>
            <h3>${product.nome}</h3>
            <p>${item.kicker}</p>
            <p class="price">${formatProductPrice(product)}</p>
            <button class="button helper-card__cta" type="button" data-open-product="${product.id}">
              ${item.cta}
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderWhatsAppHelp(root) {
  if (!root) {
    return;
  }

  root.innerHTML = whatsappHelpOptions
    .map(
      (item) => `
        <a
          class="smart-help-card"
          href="${buildWhatsAppUrl({
            phone: siteConfig.whatsappNumber,
            message: item.message,
          })}"
          target="_blank"
          rel="noreferrer"
        >
          <strong>${item.label}</strong>
          <span>${item.description}</span>
        </a>
      `,
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const shell = document.querySelector(".page-shell");
  const publicProducts = getPublicProducts(products);

  if (shell) {
    shell.innerHTML = renderShell(publicProducts.length);
  }

  updateMeta();
  fillBrandTokens();
  setPrimaryWhatsAppLinks();
  setInstagramDirectLink();

  const catalogApi = initCatalogLanding({
    featuredRoot: document.querySelector("[data-featured-root]"),
    galleryRoot: document.querySelector("[data-gallery-root]"),
    statusRoot: document.querySelector("[data-catalog-status]"),
    products,
    featuredLimit: siteConfig.featuredLimit,
    galleryLimit: siteConfig.galleryLimit,
  });

  const clearDecisionSelection = renderQuickDecisionButtons(
    document.querySelector("[data-decision-root]"),
    catalogApi,
  );

  renderHelperCards(document.querySelector("[data-helper-root]"), catalogApi.publicProducts);
  initMessageSelector({
    root: document.querySelector("[data-message-selector-root]"),
    categories: messageCategories,
    styles: messageStyles,
    library: messageLibrary,
    whatsappNumber: siteConfig.whatsappNumber,
  });
  renderWhatsAppHelp(document.querySelector("[data-help-root]"));

  document.querySelector("[data-reset-catalog]")?.addEventListener("click", () => {
    catalogApi.clearFilter();
    clearDecisionSelection();
    scrollToCatalog();
  });

  initCountdownLanding({
    root: document.querySelector("[data-countdown-root]"),
    targetDate: siteConfig.countdownTarget,
  });

  initSocialProofShell({
    testimonialsRoot: document.querySelector("[data-testimonials-root]"),
    feedRoot: document.querySelector("[data-feed-root]"),
    liveToast: document.querySelector("[data-live-toast]"),
    testimonials,
    instagramExtras,
    liveReservations,
  });

  initModalShell(document.querySelector("[data-product-modal]"), {
    products: catalogApi.publicProducts,
    whatsappNumber: siteConfig.whatsappNumber,
    catalogBaseUrl: siteConfig.catalogBaseUrl,
  });
});
