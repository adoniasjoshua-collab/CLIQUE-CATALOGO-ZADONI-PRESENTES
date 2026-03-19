function formatLongDate(targetDate) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(new Date(targetDate));
}

function getTimeParts(targetDate) {
  const target = new Date(targetDate).getTime();
  const difference = target - Date.now();

  if (difference <= 0) {
    return null;
  }

  const totalSeconds = Math.floor(difference / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

function createUnit(label, value) {
  return `
    <div class="countdown-unit">
      <span class="countdown-value">${String(value).padStart(2, "0")}</span>
      <span class="countdown-label">${label}</span>
    </div>
  `;
}

export function initCountdownShell({ root, targetDate }) {
  if (!root) {
    return;
  }

  const render = () => {
    const timeParts = getTimeParts(targetDate);

    if (!timeParts) {
      root.innerHTML = `
        <div class="countdown-panel surface">
          <div class="countdown-panel__head">
            <span class="hero-pill">Campanha ativa</span>
            <h3>A Páscoa chegou</h3>
            <p class="countdown-note">
              Agora o foco vira disponibilidade de estoque, entrega local e conversão no WhatsApp.
            </p>
          </div>
        </div>
      `;
      return;
    }

    root.innerHTML = `
      <div class="countdown-panel surface">
        <div class="countdown-panel__head">
          <span class="hero-pill">Até ${formatLongDate(targetDate)}</span>
          <h3>Tempo restante para surpreender com intenção</h3>
          <p class="countdown-note">
            Um detalhe visual discreto para reforçar urgência leve sem poluir a página.
          </p>
        </div>
        <div class="countdown-grid" aria-label="Contagem regressiva">
          ${createUnit("Dias", timeParts.days)}
          ${createUnit("Horas", timeParts.hours)}
          ${createUnit("Minutos", timeParts.minutes)}
          ${createUnit("Segundos", timeParts.seconds)}
        </div>
      </div>
    `;
  };

  render();
  window.setInterval(render, 1000);
}
