export type ChannelType =
  | "whatsapp"
  | "instagram"
  | "tiktok"
  | "facebook"
  | "email";

export type ConversationStatus = "open" | "closed" | "pending";

export type Conversation = {
  id: string;
  title: string; // contacto o empresa
  lastMessage?: string;
  updatedAt: string; // ISO
  unreadCount?: number;
  channel: ChannelType;
  status: ConversationStatus;
};

export type Message = {
  id: string;
  conversationId: string;
  direction: "in" | "out";
  text: string;
  createdAt: string; // ISO
};
