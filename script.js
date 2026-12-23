// Configure with the WhatsApp number in international format, digits only.
const WHATSAPP_NUMBER = "";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Abrir menu" : "Fechar menu");
  mainNav.classList.toggle("is-open", !isExpanded);
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
    mainNav.classList.remove("is-open");
  });
});

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#service").value = link.dataset.service;
  });
});

document.querySelector("#quote-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const feedback = document.querySelector("#form-feedback");

  if (!WHATSAPP_NUMBER) {
    feedback.textContent = "Para ativar o envio, adicione seu número de WhatsApp no início do arquivo script.js.";
    return;
  }

  const formData = new FormData(event.currentTarget);
  const message = [
    "Olá, Gabriel! Gostaria de pedir um orçamento.",
    "",
    `Nome: ${formData.get("name")}`,
    `Serviço: ${formData.get("service")}`,
    `Detalhes: ${formData.get("message")}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
