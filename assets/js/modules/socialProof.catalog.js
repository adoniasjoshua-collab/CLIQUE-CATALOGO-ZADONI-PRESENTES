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

function shuffleReservations(items) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

function randomBetween(min, max) {
  return Math.round(min + Math.random() * (max - min));
}

function clearScheduledTimer(timerId) {
  if (timerId) {
    window.clearTimeout(timerId);
  }

  return null;
}

function getShownToastCountThisVisit() {
  try {
    return Number.parseInt(window.sessionStorage.getItem("zadoni-live-toast-count") || "0", 10) || 0;
  } catch {
    return 0;
  }
}

function incrementToastCountThisVisit() {
  try {
    const nextCount = getShownToastCountThisVisit() + 1;
    window.sessionStorage.setItem("zadoni-live-toast-count", String(nextCount));
  } catch {
    // Ignore storage failures and keep the runtime-only limit.
  }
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
    feedRoot.innerHTML = `
      <div class="feed-shell">
        <h3>Mais no Instagram</h3>
        <p>Veja outras entregas e reels da Zadoni.</p>
        <div class="proof-links">
          ${instagramExtras.map((item) => createExtraLink(item)).join("")}
        </div>
      </div>
    `;
  }

  if (liveToast && liveReservations.length > 0) {
    const isMobile =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(max-width: 719px)").matches;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const triggerSection =
      document.querySelector("#cta-final") ||
      document.querySelector("#mensagens-cartao");
    let queue = shuffleReservations(liveReservations);
    let activeIndex = 0;
    let shownCount = getShownToastCountThisVisit();
    let hasCycleStarted = false;
    let queuedToastTimer = null;
    let hideToastTimer = null;
    const initialDelay = isMobile ? randomBetween(3500, 5500) : randomBetween(4500, 7000);
    const visibleDuration = isMobile ? 3200 : 3600;
    const gapMin = isMobile ? 15000 : 18000;
    const gapMax = isMobile ? 21000 : 26000;
    const maxShows = prefersReducedMotion ? 1 : 2;

    if (shownCount >= maxShows) {
      return;
    }

    const canShowToast = () => {
      if (!triggerSection) {
        return true;
      }

      const rect = triggerSection.getBoundingClientRect();
      return rect.top <= window.innerHeight * 0.8;
    };

    const cancelPendingToast = () => {
      queuedToastTimer = clearScheduledTimer(queuedToastTimer);
      hideToastTimer = clearScheduledTimer(hideToastTimer);
      liveToast.classList.remove("is-visible");
      hasCycleStarted = false;
    };

    const scheduleToast = (delay) => {
      if (shownCount >= maxShows || !canShowToast()) {
        return;
      }

      queuedToastTimer = clearScheduledTimer(queuedToastTimer);
      queuedToastTimer = window.setTimeout(() => {
        queuedToastTimer = null;

        if (!canShowToast()) {
          hasCycleStarted = false;
          return;
        }

        showToast();
      }, delay);
    };

    const renderToast = (current) => {
      liveToast.style.setProperty("--toast-duration", `${visibleDuration}ms`);
      liveToast.innerHTML = `
        <div class="live-toast__card">
          <div class="live-toast__top">
            <span class="live-toast__eyebrow">
              <span class="live-toast__dot" aria-hidden="true"></span>
              Movimento recente
            </span>
            <span class="live-toast__time">hoje</span>
          </div>
          <p class="live-toast__title">
            <strong>${current.nome}</strong>
            <span>${current.bairro}</span>
          </p>
          <p class="live-toast__text">${current.acao} ${current.produto}</p>
          <span class="live-toast__progress" aria-hidden="true"></span>
        </div>
      `;
    };

    const showToast = () => {
      if (shownCount >= maxShows) {
        return;
      }

      if (activeIndex >= queue.length) {
        const previousLast = queue[queue.length - 1];
        queue = shuffleReservations(liveReservations);
        activeIndex = 0;

        if (queue[0]?.nome === previousLast?.nome && queue.length > 1) {
          [queue[0], queue[1]] = [queue[1], queue[0]];
        }
      }

      const current = queue[activeIndex];
      renderToast(current);
      liveToast.classList.remove("is-visible");
      window.requestAnimationFrame(() => {
        liveToast.classList.add("is-visible");
      });

      shownCount += 1;
      activeIndex += 1;
      incrementToastCountThisVisit();

      hideToastTimer = clearScheduledTimer(hideToastTimer);
      hideToastTimer = window.setTimeout(() => {
        liveToast.classList.remove("is-visible");
        hideToastTimer = null;
      }, visibleDuration);

      if (shownCount < maxShows) {
        scheduleToast(visibleDuration + randomBetween(gapMin, gapMax));
      }
    };

    const syncToastGate = () => {
      if (!canShowToast()) {
        cancelPendingToast();
        return;
      }

      if (!hasCycleStarted && shownCount < maxShows) {
        hasCycleStarted = true;
        scheduleToast(shownCount === 0 ? initialDelay : randomBetween(gapMin, gapMax));
      }
    };

    window.addEventListener("scroll", syncToastGate, { passive: true });
    window.addEventListener("resize", syncToastGate);
    syncToastGate();
  }
}
