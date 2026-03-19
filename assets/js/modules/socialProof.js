function createInstagramLink(item) {
  if (!item.instagramUrl) {
    return `
      <span class="proof-card__link proof-card__link--disabled" aria-disabled="true">
        Link do Instagram pendente
      </span>
    `;
  }

  return `
    <a
      class="proof-card__link"
      href="${item.instagramUrl}"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir ${item.titulo} no Instagram"
    >
      Ver no Instagram
    </a>
  `;
}

function createExtraLink(item) {
  return `
    <a
      class="proof-mini-link"
      href="${item.url}"
      target="_blank"
      rel="noopener noreferrer"
    >
      ${item.label}
    </a>
  `;
}

export function initSocialProofShell({
  testimonialsRoot,
  feedRoot,
  liveToast,
  testimonials,
  instagramExtras,
  liveReservations,
}) {
  if (testimonialsRoot) {
    testimonialsRoot.innerHTML = testimonials
      .map(
        (item) => `
          <article class="proof-card${item.destaque ? " proof-card--featured" : ""}">
            <div class="proof-card__media">
              <img src="${item.midia}" alt="${item.alt}" loading="lazy" />
            </div>
            <div class="proof-card__meta">
              <span class="proof-card__tag">${item.instagramLabel || "Post real do Instagram"}</span>
              <h3>${item.titulo}</h3>
              <p class="proof-card__source">${item.origem}</p>
              <p>${item.texto}</p>
              ${createInstagramLink(item)}
            </div>
          </article>
        `,
      )
      .join("");
  }

  if (feedRoot) {
    const neighborhoods = [...new Set(liveReservations.map((item) => item.bairro))];

    feedRoot.innerHTML = `
      <div class="feed-shell">
        <h3>Mais movimento social e atendimento local</h3>
        <p>
          Além dos prints principais, a página já pode apontar para mais reels reais e manter sinais
          discretos de pedidos na cidade.
        </p>
        <div class="proof-links">
          ${instagramExtras.map((item) => createExtraLink(item)).join("")}
        </div>
        <ul class="shell-list">
          ${neighborhoods.map((neighborhood) => `<li>${neighborhood}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  if (liveToast && liveReservations.length > 0) {
    let activeIndex = 0;

    const renderToast = () => {
      const current = liveReservations[activeIndex];

      liveToast.textContent = `${current.nome} do bairro ${current.bairro} ${current.acao} ${current.produto}.`;
      liveToast.classList.add("is-visible");
      activeIndex = (activeIndex + 1) % liveReservations.length;
    };

    renderToast();
    window.setInterval(renderToast, 5200);
  }
}
