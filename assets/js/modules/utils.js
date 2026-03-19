export function formatCurrency(value) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatProductPrice(product) {
  if (product.precoLabel) {
    return product.precoLabel;
  }

  return formatCurrency(product.preco);
}

export function buildWhatsAppUrl({ phone, message }) {
  const sanitizedPhone = phone.replace(/\D/g, "");
  const safeMessage = encodeURIComponent(message);

  return `https://wa.me/${sanitizedPhone}?text=${safeMessage}`;
}
