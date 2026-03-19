async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const helper = document.createElement("textarea");
  helper.value = text;
  helper.setAttribute("readonly", "");
  helper.style.position = "absolute";
  helper.style.left = "-9999px";
  document.body.append(helper);
  helper.select();

  const copied = document.execCommand("copy");
  helper.remove();
  return copied;
}

export function initCardMessagesShell({ root, messages }) {
  if (!root) {
    return;
  }

  root.innerHTML = messages
    .slice(0, 3)
    .map(
      (message, index) => `
        <article class="message-card">
          <p>${message}</p>
          <button class="message-card__copy" type="button" data-copy-message="${index}">
            Copiar mensagem
          </button>
        </article>
      `,
    )
    .join("");

  root.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy-message]");

    if (!button) {
      return;
    }

    const message = messages[Number(button.dataset.copyMessage)];

    if (!message) {
      return;
    }

    const originalText = button.textContent;

    try {
      const copied = await copyText(message);
      button.textContent = copied ? "Copiado" : "Nao foi possivel copiar";
      button.classList.toggle("is-copied", copied);
    } catch {
      button.textContent = "Nao foi possivel copiar";
      button.classList.remove("is-copied");
    }

    window.setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove("is-copied");
    }, 1800);
  });
}
