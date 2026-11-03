export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  responseType?: string;
  timestamp: Date;
}

export interface QuickButton {
  text: string;
  action: string;
  isWhatsApp?: boolean;
}

export interface ActionButton {
  text: string;
  action: string;
  isWhatsApp?: boolean;
  isEndConversation?: boolean;
}

export interface EmailForm {
  clientEmail: string;
  subject: string;
  message: string;
  /** Honeypot — must stay empty */
  hp_field: string;
}
