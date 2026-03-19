import { formatProductPrice } from "./utils.js";

function formatLabel(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function getRecommendation(products, person, feeling) {
  return (
    products.find(
      (product) =>
        product.recomendadoPara.includes(person) &&
        product.recomendadoPorSentimento.includes(feeling),
    ) ||
    products.find((product) => product.recomendadoPara.includes(person)) ||
    products.find((product) => product.recomendadoPorSentimento.includes(feeling)) ||
    products.find((product) => product.destaque) ||
    products[0]
  );
}

export function initAssistantShell({ root, products }) {
  if (!root) {
    return;
  }

  const people = [...new Set(products.flatMap((product) => product.recomendadoPara))];
  const feelings = [...new Set(products.flatMap((product) => product.recomendadoPorSentimento))];

  root.innerHTML = `
    <div class="assistant-shell">
      <div class="assistant-block">
        <h3>Para quem é o presente?</h3>
        <p>Escolha o perfil para filtrar a sugestão mais alinhada ao momento.</p>
        <div class="option-row">
          ${people
            .map(
              (person) => `
                <button class="option-chip option-chip--button" type="button" data-assistant-person="${person}">
                  ${formatLabel(person)}
                </button>
              `,
            )
            .join("")}
        </div>
      </div>

      <div class="assistant-block">
        <h3>Qual sentimento deseja transmitir?</h3>
        <p>Selecione a intenção principal para receber uma indicação mais certeira.</p>
        <div class="option-row">
          ${feelings
            .map(
              (feeling) => `
                <button class="option-chip option-chip--button" type="button" data-assistant-feeling="${feeling}">
                  ${formatLabel(feeling)}
                </button>
              `,
            )
            .join("")}
        </div>
      </div>

      <div class="assistant-recommendation assistant-recommendation--result" data-assistant-result hidden></div>
    </div>
  `;

  const result = root.querySelector("[data-assistant-result]");
  const state = {
    person: null,
    feeling: null,
  };

  function updateSelectedButtons(selector, value) {
    root.querySelectorAll(selector).forEach((button) => {
      button.classList.toggle("is-selected", button.dataset[selector.includes("person") ? "assistantPerson" : "assistantFeeling"] === value);
    });
  }

  function renderResult() {
    if (!state.person || !state.feeling) {
      result.hidden = true;
      result.innerHTML = "";
      return;
    }

    const recommendation = getRecommendation(products, state.person, state.feeling);

    result.hidden = false;
    result.innerHTML = `
      <span class="assistant-recommendation__label">Sugestão para agora</span>
      <div class="assistant-result">
        <div class="assistant-result__media">
          <img src="${recommendation.imagem}" alt="${recommendation.nome}" loading="lazy" />
        </div>
        <div class="assistant-result__content">
          <strong>${recommendation.nome}</strong>
          <p>${recommendation.descricao}</p>
          <p class="price">${formatProductPrice(recommendation)}</p>
          <div class="button-row">
            <button class="button" type="button" data-open-product="${recommendation.id}">
              Escolher este presente
            </button>
            <button class="button button--ghost" type="button" data-assistant-reset>
              Refazer escolha
            </button>
          </div>
        </div>
      </div>
    `;
  }

  root.addEventListener("click", (event) => {
    const personButton = event.target.closest("[data-assistant-person]");
    const feelingButton = event.target.closest("[data-assistant-feeling]");
    const resetButton = event.target.closest("[data-assistant-reset]");

    if (personButton) {
      state.person = personButton.dataset.assistantPerson;
      updateSelectedButtons("[data-assistant-person]", state.person);
      renderResult();
    }

    if (feelingButton) {
      state.feeling = feelingButton.dataset.assistantFeeling;
      updateSelectedButtons("[data-assistant-feeling]", state.feeling);
      renderResult();
    }

    if (resetButton) {
      state.person = null;
      state.feeling = null;
      root.querySelectorAll("[data-assistant-person], [data-assistant-feeling]").forEach((button) => {
        button.classList.remove("is-selected");
      });
      renderResult();
    }
  });
}
