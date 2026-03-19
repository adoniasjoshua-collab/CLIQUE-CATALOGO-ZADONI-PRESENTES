import { formatProductPrice } from "./utils.js";

function sortByCatalogOrder(products) {
  return [...products].sort((left, right) => {
    const leftOrder = Number.isFinite(left.ordemExibicao) ? left.ordemExibicao : Number.MAX_SAFE_INTEGER;
    const rightOrder = Number.isFinite(right.ordemExibicao) ? right.ordemExibicao : Number.MAX_SAFE_INTEGER;

    return leftOrder - rightOrder;
  });
}

function getImageStyleAttribute(product) {
  if (!product.imagemPosicao) {
    return "";
  }

  return ` style="object-position: ${product.imagemPosicao};"`;
}

function createShellCard(product, label) {
  return `
    <article class="preview-card" id="produto-${product.id}">
      <div class="preview-card__media">
        <span class="preview-card__tag">${label}</span>
        <img src="${product.imagem}" alt="${product.nome}" loading="lazy"${getImageStyleAttribute(product)} />
      </div>
      <div class="preview-card__body">
        <h3>${product.nome}</h3>
        <p>${product.descricao}</p>
        <div class="preview-card__footer">
          <p class="price">${formatProductPrice(product)}</p>
          <span class="shell-chip">${product.selo || "Seleção Zadoni"}</span>
        </div>
        <div class="preview-card__actions">
          <button class="button preview-card__cta" type="button" data-open-product="${product.id}">
            Quero este
          </button>
        </div>
      </div>
    </article>
  `;
}

export function initCatalogShell({
  featuredRoot,
  galleryRoot,
  products,
  featuredLimit,
  galleryLimit,
}) {
  const orderedProducts = sortByCatalogOrder(products);
  const featuredProducts = orderedProducts
    .filter((product) => product.destaque)
    .slice(0, featuredLimit);
  const featuredIds = new Set(featuredProducts.map((product) => product.id));

  if (featuredRoot) {
    featuredRoot.innerHTML = featuredProducts
      .map((product) => createShellCard(product, product.selo || "Destaque"))
      .join("");
  }

  if (galleryRoot) {
    const galleryProducts = orderedProducts
      .filter((product) => !featuredIds.has(product.id))
      .slice(0, galleryLimit);

    galleryRoot.innerHTML = galleryProducts
      .map((product) => createShellCard(product, product.selo || "Coleção Páscoa"))
      .join("");
  }
}
