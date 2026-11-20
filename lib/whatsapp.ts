export const whatsappChatbotCleanUrl = "https://wa.me/96171056438";

const whatsappMessage =
  "Hello, I came from your website and want to try the AI chatbot.";

/** WhatsApp chatbot link with a pre-filled first message. */
export const whatsappChatbotUrl = `${whatsappChatbotCleanUrl}?text=${encodeURIComponent(whatsappMessage)}`;
