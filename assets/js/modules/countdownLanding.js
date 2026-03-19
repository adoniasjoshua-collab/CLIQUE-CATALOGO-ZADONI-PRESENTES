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

  return { days, hours, minutes };
}

function createUnit(label, value) {
  return `
    <div class="countdown-unit">
      <span class="countdown-value">${String(value).padStart(2, "0")}</span>
      <span class="countdown-label">${label}</span>
    </div>
  `;
}

export function initCountdownLanding({ root, targetDate }) {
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
            <h3>O estoque do dia esta em movimento</h3>
            <p class="countdown-note">Chame no WhatsApp para confirmar o que ainda esta disponivel hoje.</p>
          </div>
        </div>
      `;
      return;
    }

    root.innerHTML = `
      <div class="countdown-panel surface">
        <div class="countdown-panel__head">
          <span class="hero-pill">Ate ${formatLongDate(targetDate)}</span>
          <h3>Falta pouco para a Pascoa</h3>
          <p class="countdown-note">Garanta seu pedido antes da data e priorize a entrega em Canaa dos Carajas.</p>
        </div>
        <div class="countdown-grid" aria-label="Contagem regressiva">
          ${createUnit("Dias", timeParts.days)}
          ${createUnit("Horas", timeParts.hours)}
          ${createUnit("Minutos", timeParts.minutes)}
        </div>
      </div>
    `;
  };

  render();
  window.setInterval(render, 30000);
}
