export const STORE_WHATSAPP_NUMBER = "918697763880";

export const createWhatsAppUrl = (message: string) =>
  `https://wa.me/${STORE_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
