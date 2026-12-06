(() => {
  const printBtn = document.querySelector("[data-print-cv]");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    const label = btn.querySelector("span");
    const defaultText = label ? label.textContent : "Copiar correo";
    let resetTimer;

    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-copy-email") || "";
      if (!email) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const input = document.createElement("textarea");
          input.value = email;
          input.setAttribute("readonly", "");
          input.style.position = "fixed";
          input.style.opacity = "0";
          document.body.appendChild(input);
          input.select();
          document.execCommand("copy");
          document.body.removeChild(input);
        }

        btn.classList.add("is-copied");
        if (label) label.textContent = "Correo copiado";
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          btn.classList.remove("is-copied");
          if (label) label.textContent = defaultText;
        }, 2200);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  });
})();
