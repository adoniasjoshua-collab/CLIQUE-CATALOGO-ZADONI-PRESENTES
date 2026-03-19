import { formatProductPrice } from "./utils.js";

function sortByCatalogOrder(products) {
  return [...products].sort((left, right) => {
    const leftOrder = Number.isFinite(left.ordemExibicao) ? left.ordemExibicao : Number.MAX_SAFE_INTEGER;
    const rightOrder = Number.isFinite(right.ordemExibicao) ? right.ordemExibicao : Number.MAX_SAFE_INTEGER;

    return leftOrder - rightOrder;
  });
}

function getPublicProducts(products) {
  return sortByCatalogOrder(
    products.filter(
      (product) => product.mostrarNaLanding || (Number.isFinite(product.preco) && product.preco > 0),
    ),
  );
}

function getImageStyleAttribute(product) {
  if (!product.imagemPosicao) {
    return "";
  }

  return ` style="object-position: ${product.imagemPosicao};"`;
}

function createProductCard(product, label) {
  return `
    <article class="preview-card" id="produto-${product.id}" data-product-id="${product.id}">
      <div class="preview-card__media">
        <span class="preview-card__tag">${label}</span>
        <img src="${product.imagem}" alt="${product.nome}" loading="lazy"${getImageStyleAttribute(product)} />
      </div>
      <div class="preview-card__body">
        <p class="preview-card__category">${product.categoria}</p>
        <h3>${product.nome}</h3>
        <p class="preview-card__benefit">${product.descricao}</p>
        <div class="preview-card__footer">
          <p class="price">${formatProductPrice(product)}</p>
          <span class="shell-chip">${product.selo || "Escolha rapida"}</span>
        </div>
        <div class="preview-card__actions">
          <button class="button preview-card__cta" type="button" data-open-product="${product.id}">
            Pedir agora
          </button>
        </div>
      </div>
    </article>
  `;
}

function createEmptyState() {
  return `
    <article class="shell-card shell-card--inline shell-card--empty">
      <strong>Nenhum presente apareceu nesse filtro.</strong>
      <p>Toque em "Ver todos os presentes" para abrir novamente o catalogo completo.</p>
    </article>
  `;
}

export function initCatalogLanding({
  featuredRoot,
  galleryRoot,
  statusRoot,
  products,
  featuredLimit,
  galleryLimit,
}) {
  const publicProducts = getPublicProducts(products);
  const featuredProducts = publicProducts
    .filter((product) => product.destaque)
    .slice(0, featuredLimit);
  let activeFilter = null;

  function renderFeatured() {
    if (!featuredRoot) {
      return;
    }

    featuredRoot.innerHTML = featuredProducts
      .map((product) => createProductCard(product, product.selo || "Mais pedido"))
      .join("");
  }

  function getGalleryProducts() {
    const filteredProducts = activeFilter?.predicate
      ? publicProducts.filter(activeFilter.predicate)
      : publicProducts;

    if (!Number.isFinite(galleryLimit) || galleryLimit <= 0) {
      return filteredProducts;
    }

    return filteredProducts.slice(0, galleryLimit);
  }

  function renderStatus(productsToShow) {
    if (!statusRoot) {
      return;
    }

    const title = activeFilter?.title || "Todos os presentes da colecao";
    const description =
      activeFilter?.description ||
      `${productsToShow.length} opcoes prontas para comparar e pedir no WhatsApp.`;

    statusRoot.innerHTML = `
      <strong>${title}</strong>
      <p>${description}</p>
    `;
  }

  function renderGallery() {
    const galleryProducts = getGalleryProducts();
    renderStatus(galleryProducts);

    if (!galleryRoot) {
      return;
    }

    if (galleryProducts.length === 0) {
      galleryRoot.innerHTML = createEmptyState();
      return;
    }

    galleryRoot.innerHTML = galleryProducts
      .map((product) => createProductCard(product, product.selo || "Preco visivel"))
      .join("");
  }

  function setFilter(filterConfig) {
    activeFilter = filterConfig;
    renderGallery();
  }

  function clearFilter() {
    activeFilter = null;
    renderGallery();
  }

  renderFeatured();
  renderGallery();

  return {
    publicProducts,
    featuredProducts,
    setFilter,
    clearFilter,
  };
}
