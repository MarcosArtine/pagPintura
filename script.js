const WHATSAPP_NUMBER = "5491161271827";
const WHATSAPP_MESSAGE = "Hola, quisiera consultar por un trabajo de pintura.";
const validWhatsAppNumber = /^\d{10,15}$/.test(WHATSAPP_NUMBER);

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  if (validWhatsAppNumber) {
    link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return;
  }

  link.href = "#contacto";
  link.classList.add("is-unconfigured");
  link.setAttribute("aria-disabled", "true");
  link.title = "Agregá tu número en script.js para activar WhatsApp";
  link.addEventListener("click", (event) => event.preventDefault());
});

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const whatsappNote = document.querySelector("#whatsapp-note");
if (whatsappNote && !validWhatsAppNumber) {
  whatsappNote.textContent =
    "Para activar el contacto, agregá tu número completo con código de país en script.js.";
}

const floatingWhatsApp = document.querySelector(".floating-whatsapp");
if (floatingWhatsApp && !validWhatsAppNumber) {
  floatingWhatsApp.querySelector(".floating-label").textContent =
    "Configurar número de WhatsApp";
}
