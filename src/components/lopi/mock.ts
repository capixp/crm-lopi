import type { Conversation, Message } from "./types";

export const mockConversations: Conversation[] = [
  {
    id: "c1",
    title: "Crispy Wings",
    lastMessage: "Hola, ¿tienen promo hoy?",
    updatedAt: new Date().toISOString(),
    unreadCount: 2,
    channel: "whatsapp",
    status: "open",
  },
  {
    id: "c2",
    title: "Olive Garden Escazú",
    lastMessage: "Perfecto, gracias 🙌",
    updatedAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    unreadCount: 0,
    channel: "instagram",
    status: "open",
  },
  {
    id: "c3",
    title: "Lead TikTok #1290",
    lastMessage: "¿Envían a Alajuela?",
    updatedAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
    unreadCount: 1,
    channel: "tiktok",
    status: "pending",
  },
];

export const mockMessages: Message[] = [
  {
    id: "m1",
    conversationId: "c1",
    direction: "in",
    text: "Hola, ¿tienen promo hoy?",
    createdAt: new Date(Date.now() - 1000 * 60 * 6).toISOString(),
  },
  {
    id: "m2",
    conversationId: "c1",
    direction: "out",
    text: "¡Sí! 2x1 después de las 6pm 🙌",
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
  },
  {
    id: "m3",
    conversationId: "c2",
    direction: "in",
    text: "Hola! Me pasas el menú?",
    createdAt: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
  },
  {
    id: "m4",
    conversationId: "c2",
    direction: "out",
    text: "Claro, aquí está el link del menú 📌",
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
  },
  {
    id: "m5",
    conversationId: "c3",
    direction: "in",
    text: "¿Envían a Alajuela?",
    createdAt: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
  },
];
