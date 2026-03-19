import { buildWhatsAppUrl, formatProductPrice } from "./utils.js";

export function initModalShell(modal, { products, whatsappNumber, catalogBaseUrl = "" }) {
  if (!modal) {
    return;
  }

  const closeButton = modal.querySelector("[data-modal-close]");
  const modalImage = modal.querySelector("[data-modal-image]");
  const modalName = modal.querySelector("[data-modal-name]");
  const modalPrice = modal.querySelector("[data-modal-price]");
  const modalDescription = modal.querySelector("[data-modal-description]");
  const orderForm = modal.querySelector("[data-modal-order-form]");
  const modalWhatsApp = modal.querySelector("[data-modal-whatsapp]");
  const modalZoom = modal.querySelector("[data-modal-zoom]");
  const customerNameInput = modal.querySelector("[data-customer-name]");
  const customerNeighborhoodInput = modal.querySelector("[data-customer-neighborhood]");
  const customerAddressInput = modal.querySelector("[data-customer-address]");
  const customerFulfillmentInput = modal.querySelector("[data-customer-fulfillment]");
  const productMap = new Map(products.map((product) => [product.id, product]));
  let activeProduct = null;

  function setBodyModalState(isOpen) {
    document.body?.classList.toggle("modal-open", isOpen);
  }

  function closeModal() {
    activeProduct = null;
    setBodyModalState(false);

    if (typeof modal.close === "function") {
      modal.close();
      return;
    }

    modal.removeAttribute("open");
  }

  function normalizeFieldValue(value) {
    if (typeof value !== "string") {
      return "";
    }

    return value.trim().replace(/\s+/g, " ");
  }

  function isLocalHostname(hostname) {
    return (
      hostname === "localhost" ||
      hostname === "::1" ||
      hostname.endsWith(".local") ||
      hostname.startsWith("127.")
    );
  }

  function resolveCatalogBaseUrl() {
    const configuredBaseUrl = normalizeFieldValue(catalogBaseUrl);

    if (configuredBaseUrl) {
      try {
        const configuredUrl = new URL(configuredBaseUrl, window.location.href);
        const currentPath = configuredUrl.pathname || "/";
        const lastSegment = currentPath.split("/").filter(Boolean).pop() || "";
        const looksLikeFile = /\.[a-z0-9]+$/i.test(lastSegment);

        if (!currentPath.endsWith("/") && !looksLikeFile) {
          configuredUrl.pathname = `${currentPath}/`;
        }

        configuredUrl.hash = "";
        configuredUrl.search = "";
        return configuredUrl;
      } catch {
        return null;
      }
    }

    const currentUrl = new URL(window.location.href);
    const currentPath = currentUrl.pathname || "/";
    const lastSegment = currentPath.split("/").filter(Boolean).pop() || "";
    const looksLikeFile = /\.[a-z0-9]+$/i.test(lastSegment);

    if (!/^https?:$/.test(currentUrl.protocol) || isLocalHostname(currentUrl.hostname)) {
      return null;
    }

    if (!currentPath.endsWith("/") && !looksLikeFile) {
      currentUrl.pathname = `${currentPath}/`;
    }

    currentUrl.hash = "";
    currentUrl.search = "";
    return currentUrl;
  }

  function buildProductLink(product) {
    const baseUrl = resolveCatalogBaseUrl();

    if (!baseUrl) {
      return "";
    }

    const productUrl = new URL(baseUrl.toString());
    productUrl.searchParams.set("produto", product.id);
    return productUrl.toString();
  }

  function buildProductImageLink(product) {
    const baseUrl = resolveCatalogBaseUrl();

    if (!baseUrl) {
      return "";
    }

    try {
      return new URL(product.imagem, baseUrl).toString();
    } catch {
      return "";
    }
  }

  function getProductFromLocation() {
    const currentUrl = new URL(window.location.href);
    const searchProductId = normalizeFieldValue(currentUrl.searchParams.get("produto"));

    if (searchProductId) {
      return productMap.get(searchProductId) || null;
    }

    const hashProductId = currentUrl.hash.startsWith("#produto-")
      ? currentUrl.hash.replace("#produto-", "")
      : "";

    if (!hashProductId) {
      return null;
    }

    return productMap.get(hashProductId) || null;
  }

  function buildProductMessage(product) {
    const customerName = normalizeFieldValue(customerNameInput?.value);
    const customerNeighborhood = normalizeFieldValue(customerNeighborhoodInput?.value);
    const customerAddress = normalizeFieldValue(customerAddressInput?.value);
    const customerFulfillment = normalizeFieldValue(customerFulfillmentInput?.value);
    const productLink = buildProductLink(product);
    const productImageLink = buildProductImageLink(product);
    const customerDetails = [
      customerName ? `Nome do cliente: ${customerName}` : "",
      customerNeighborhood ? `Bairro: ${customerNeighborhood}` : "",
      customerAddress ? `Endereco: ${customerAddress}` : "",
      customerFulfillment ? `Preferencia: ${customerFulfillment}` : "",
    ].filter(Boolean);
    const lines = [
      product.mensagemWhatsApp,
      "",
      `Resumo do produto: ${product.nome} | ${formatProductPrice(product)} | ${product.descricao}`,
    ];

    if (productLink) {
      lines.push("", "Link do produto:", productLink);
    } else {
      lines.push("", "Link do produto: indisponivel no teste local.");
    }

    if (productImageLink) {
      lines.push("", "Imagem do produto:", productImageLink);
    } else {
      lines.push("", "Imagem do produto: indisponivel no teste local.");
    }

    if (customerDetails.length > 0) {
      lines.push("", "Dados opcionais do cliente:");
      lines.push(...customerDetails);
    }

    return lines.join("\n");
  }

  function syncWhatsAppLink() {
    if (!activeProduct || !modalWhatsApp) {
      return;
    }

    modalWhatsApp.href = buildWhatsAppUrl({
      phone: whatsappNumber,
      message: buildProductMessage(activeProduct),
    });
  }

  function openProductModal(product) {
    activeProduct = product;

    modalImage.src = product.imagem;
    modalImage.alt = product.nome;
    modalName.textContent = product.nome;
    modalPrice.textContent = formatProductPrice(product);
    modalDescription.textContent = product.descricao;
    syncWhatsAppLink();

    if (modal.open) {
      return;
    }

    if (typeof modal.showModal === "function") {
      setBodyModalState(true);
      modal.showModal();
      return;
    }

    setBodyModalState(true);
    modal.setAttribute("open", "open");
  }

  closeButton?.addEventListener("click", () => {
    closeModal();
  });

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-open-product]");

    if (!trigger) {
      return;
    }

    const product = productMap.get(trigger.dataset.openProduct);

    if (product) {
      openProductModal(product);
    }
  });

  modalZoom?.addEventListener("click", () => {
    if (!activeProduct) {
      return;
    }

    window.open(activeProduct.imagem, "_blank", "noopener,noreferrer");
  });

  modalWhatsApp?.addEventListener("click", () => {
    syncWhatsAppLink();
  });

  [
    customerNameInput,
    customerNeighborhoodInput,
    customerAddressInput,
  ].forEach((input) => {
    input?.addEventListener("input", () => {
      syncWhatsAppLink();
    });
  });

  customerFulfillmentInput?.addEventListener("change", () => {
    syncWhatsAppLink();
  });

  orderForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    syncWhatsAppLink();
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  modal.addEventListener("close", () => {
    setBodyModalState(false);
    activeProduct = null;
  });

  const initialProduct = getProductFromLocation();

  if (initialProduct) {
    openProductModal(initialProduct);
  }
}
