// Main components
export { ChatbotToggle } from './ChatbotToggle';
export { ChatbotHeader } from './ChatbotHeader';
export { ChatbotWindow } from './ChatbotWindow';
export { MessageBubble } from './MessageBubble';
export { TypingIndicator } from './TypingIndicator';
export { ChatInput } from './ChatInput';
export { EmailModal } from './EmailModal';
export { AnimatedCapsules } from './AnimatedCapsules';

// Hooks
export { useChatbot } from './hooks/useChatbot';
export { usePlaceholderEffect } from './hooks/usePlaceholderEffect';

// Types and constants
export * from './types';
export * from './constants';

// Re-export specific Brevo constants for easy access
export {
  BREVO_API_KEY,
  BREVO_SENDER_EMAIL,
  BREVO_SENDER_NAME,
  BREVO_EMAIL_TEMPLATE,
} from './constants';
