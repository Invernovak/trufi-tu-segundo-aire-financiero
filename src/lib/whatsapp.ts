// Número de WhatsApp de Grupo CTL para servicio al cliente y PQRS (350 803 1004),
// con código de país, sin "+" ni espacios.
export const WHATSAPP_NUMBER = "573508031004";

const WHATSAPP_MESSAGE =
  "Hola, me interesa obtener información sobre los créditos de libranza de TRUFI.";

// Enlace que usan el botón flotante y los botones de solicitar crédito
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
