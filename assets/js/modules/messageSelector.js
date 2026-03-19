import { buildWhatsAppUrl } from "./utils.js";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getMessagesForSelection(library, categoryId, styleId) {
  if (!categoryId || !styleId) {
    return [];
  }

  return library[categoryId]?.[styleId] || [];
}

function createCategoryButton(category, isActive) {
  return `
    <button
      class="message-selector__choice${isActive ? " is-active" : ""}"
      type="button"
      data-message-category="${category.id}"
      aria-pressed="${isActive ? "true" : "false"}"
    >
      <span class="message-selector__choice-emoji" aria-hidden="true">${category.emojiHtml}</span>
      <span class="message-selector__choice-label">${escapeHtml(category.label)}</span>
    </button>
  `;
}

function createStyleButton(style, isActive, isDisabled) {
  return `
    <button
      class="message-selector__style${isActive ? " is-active" : ""}"
      type="button"
      data-message-style="${style.id}"
      aria-pressed="${isActive ? "true" : "false"}"
      ${isDisabled ? "disabled" : ""}
    >
      <span class="message-selector__style-emoji" aria-hidden="true">${style.emojiHtml}</span>
      <span class="message-selector__style-label">${escapeHtml(style.label)}</span>
    </button>
  `;
}

function createMessageCard({ category, style, message, whatsappNumber }, index) {
  return `
    <article class="message-option-card" style="--message-delay: ${index * 40}ms">
      <div class="message-option-card__meta">
        <span class="message-option-card__chip">${escapeHtml(category.label)}</span>
        <span class="message-option-card__chip">${escapeHtml(style.label)}</span>
      </div>
      <p class="message-option-card__text">"${escapeHtml(message)}"</p>
      <a
        class="button message-option-card__cta"
        href="${buildWhatsAppUrl({
          phone: whatsappNumber,
          message: `Quero este presente com esta mensagem: ${message}`,
        })}"
        target="_blank"
        rel="noreferrer"
      >
        Usar esta mensagem
      </a>
    </article>
  `;
}

function createEmptyState(title, description) {
  return `
    <article class="message-option-card message-option-card--empty">
      <strong>${escapeHtml(title)}</strong>
      <p>${escapeHtml(description)}</p>
    </article>
  `;
}

export function initMessageSelector({
  root,
  categories,
  styles,
  library,
  whatsappNumber,
}) {
  if (!root) {
    return;
  }

  root.innerHTML = `
    <div class="message-selector surface">
      <div class="message-selector__summary" data-message-summary>
        <span class="message-selector__summary-badge">Assistente inteligente de mensagens</span>
        <strong>Escolha uma categoria para liberar as sugestões</strong>
        <p>Primeiro escolha a ocasião. Depois o sistema mostra o tom ideal e as mensagens prontas para enviar.</p>
      </div>

      <div class="message-selector__step">
        <div class="message-selector__step-head">
          <span class="message-selector__step-number">Etapa 1</span>
          <div>
            <h3>Escolha uma categoria</h3>
            <p>Selecione a ocasião primeiro para direcionar melhor o sentimento da mensagem.</p>
          </div>
        </div>
        <div class="message-selector__choices" data-message-category-root></div>
      </div>

      <div class="message-selector__step">
        <div class="message-selector__step-head">
          <span class="message-selector__step-number">Etapa 2</span>
          <div>
            <h3>Escolha um estilo</h3>
            <p>Depois da categoria, escolha o tom que combina melhor com o momento.</p>
          </div>
        </div>
        <div class="message-selector__styles" data-message-style-root></div>
      </div>

      <div class="message-selector__step">
        <div class="message-selector__step-head">
          <span class="message-selector__step-number">Etapa 3</span>
          <div>
            <h3>Escolha uma mensagem pronta</h3>
            <p>Cada opção já abre o WhatsApp com a mensagem escolhida.</p>
          </div>
        </div>
        <div class="message-selector__messages" data-message-list aria-live="polite"></div>
      </div>
    </div>
  `;

  const categoryRoot = root.querySelector("[data-message-category-root]");
  const styleRoot = root.querySelector("[data-message-style-root]");
  const messageList = root.querySelector("[data-message-list]");
  const summaryRoot = root.querySelector("[data-message-summary]");

  const categoryMap = new Map(categories.map((category) => [category.id, category]));
  const styleMap = new Map(styles.map((style) => [style.id, style]));
  const state = {
    categoryId: null,
    styleId: null,
  };

  function renderSummary() {
    const category = categoryMap.get(state.categoryId);
    const style = styleMap.get(state.styleId);
    const messages = getMessagesForSelection(library, state.categoryId, state.styleId);

    if (!category) {
      summaryRoot.innerHTML = `
        <span class="message-selector__summary-badge">Assistente inteligente de mensagens</span>
        <strong>Escolha uma categoria para liberar as sugestões</strong>
        <p>Primeiro escolha a ocasião. Depois o sistema mostra o tom ideal e as mensagens prontas para enviar.</p>
      `;
      return;
    }

    const detailLine = style
      ? `${messages.length} sugestões no estilo ${escapeHtml(style.label).toLowerCase()} para ${escapeHtml(category.label).toLowerCase()}.`
      : `Escolha um estilo para ver as mensagens prontas de ${escapeHtml(category.label).toLowerCase()}.`;

    summaryRoot.innerHTML = `
      <span class="message-selector__summary-badge">Seleção pronta</span>
      <strong>${escapeHtml(category.label)}${style ? ` + ${escapeHtml(style.label)}` : ""}</strong>
      <p>${detailLine}</p>
    `;
  }

  function renderCategories() {
    categoryRoot.innerHTML = categories
      .map((category) => createCategoryButton(category, state.categoryId === category.id))
      .join("");
  }

  function renderStyles() {
    styleRoot.innerHTML = styles
      .map((style) =>
        createStyleButton(style, state.styleId === style.id, !state.categoryId),
      )
      .join("");
  }

  function renderMessages() {
    const category = categoryMap.get(state.categoryId);
    const style = styleMap.get(state.styleId);
    const messages = getMessagesForSelection(library, state.categoryId, state.styleId);

    if (!category) {
      messageList.innerHTML = createEmptyState(
        "Comece por uma categoria",
        "Escolha uma das categorias acima para liberar os estilos e as mensagens prontas.",
      );
      return;
    }

    if (!style) {
      messageList.innerHTML = createEmptyState(
        "Escolha um estilo",
        "Selecione o tom desejado e o sistema vai mostrar as melhores mensagens prontas.",
      );
      return;
    }

    if (messages.length === 0) {
      messageList.innerHTML = createEmptyState(
        "Nenhuma mensagem encontrada",
        "Tente outro estilo para ver novas sugestões nessa categoria.",
      );
      return;
    }

    messageList.innerHTML = messages
      .map((message, index) =>
        createMessageCard({ category, style, message, whatsappNumber }, index),
      )
      .join("");
  }

  function renderAll() {
    renderCategories();
    renderStyles();
    renderMessages();
    renderSummary();
  }

  root.addEventListener("click", (event) => {
    const categoryTrigger = event.target.closest("[data-message-category]");
    const styleTrigger = event.target.closest("[data-message-style]");

    if (categoryTrigger) {
      state.categoryId = categoryTrigger.dataset.messageCategory;
      state.styleId = styles[0]?.id || null;
      renderAll();
      return;
    }

    if (styleTrigger && state.categoryId) {
      state.styleId = styleTrigger.dataset.messageStyle;
      renderAll();
    }
  });

  renderAll();
}
