import React from 'react';
import './chatbot-scroll.css';
import { cn } from '@/lib/utils';
import { Message, QuickButton, ActionButton } from './types';
import { ChatbotHeader } from './ChatbotHeader';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { ChatInput } from './ChatInput';
import { AnimatedCapsules } from './AnimatedCapsules';

interface ChatbotWindowProps {
  isOpen: boolean;
  hasModalOpen: boolean;
  messages: Message[];
  isTyping: boolean;
  inputValue: string;
  setInputValue: (value: string) => void;
  isUserTyping: boolean;
  setIsUserTyping: (typing: boolean) => void;
  placeholderText: string;
  onClose: () => void;
  onClear?: () => void;
  onSendMessage: () => void;
  onQuickButtonClick: (action: string) => void;
  onActionButtonClick: (action: string) => void;
  quickButtons: QuickButton[];
  getActionButtons: (responseType: string) => ActionButton[];
  typewriterRef: React.MutableRefObject<{ stop: () => void } | null>;
  messagesEndRef: React.MutableRefObject<HTMLDivElement | null>;
  chatbotWindowRef: React.MutableRefObject<HTMLDivElement | null>;
  isExpanded?: boolean;
  onExpand?: () => void;
  onVoiceNote?: () => void;
  isRecording?: boolean;
  onFileUpload?: (file: File) => void;
}

/* Fixed welcome-screen quick actions matching the reference design */
const WELCOME_ACTIONS = [
  { label: 'About Me',          subtitle: 'Who are you?',           action: 'about_me'    },
  { label: 'Skills & Expertise', subtitle: 'View your core skills', action: 'services'    },
  { label: 'Work Experience',   subtitle: 'See past experience',    action: 'portfolio'   },
  { label: 'Contact Me',   subtitle: 'Get in touch',    action: 'contact'   },
];

export const ChatbotWindow: React.FC<ChatbotWindowProps> = ({
  isOpen,
  hasModalOpen,
  messages,
  isTyping,
  inputValue,
  setInputValue,
  isUserTyping,
  setIsUserTyping,
  placeholderText,
  onClose,
  onClear,
  onSendMessage,
  onQuickButtonClick,
  onActionButtonClick,
  quickButtons,
  getActionButtons,
  typewriterRef,
  messagesEndRef,
  chatbotWindowRef,
  isExpanded = false,
  onExpand,
  onVoiceNote,
  isRecording = false,
  onFileUpload,
}) => {
  const isWelcomeState = messages.length <= 2 && messages.every((m) => !m.isUser);

  return (
    <div
      ref={chatbotWindowRef}
      data-lenis-prevent
      className={cn(
        'fixed flex flex-col overflow-hidden rounded-[20px] border border-white/8 bg-[#0d0d0d] text-white shadow-[0_24px_64px_rgba(0,0,0,0.6)] transition-all duration-300 ease-out',
        isOpen ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-full opacity-0',
        hasModalOpen ? '' : 'z-50',
        // Full height on all breakpoints (top → above toggle); width changes on expand
        'top-4 left-3 right-3',
        isOpen ? 'bottom-6' : 'bottom-28',
        'sm:left-auto sm:right-6',
        isExpanded
          ? 'sm:w-[min(640px,calc(100vw-3rem))]'
          : 'sm:w-[min(390px,calc(100vw-3rem))]'
      )}
      style={{ transform: 'translate3d(0,0,0)', backfaceVisibility: 'hidden' }}
    >
      {/* Header */}
      <ChatbotHeader
        onClose={onClose}
        onClear={onClear}
        onExpand={onExpand}
        isExpanded={isExpanded}
        isTyping={isTyping}
        isRecording={isRecording}
      />

      {/* Messages Container — absolute fill so overflow scroll works inside flex layout */}
      <div className="relative min-h-0 flex-1">
        <div
          className="chatbot-scroll absolute inset-0 overflow-y-auto overscroll-y-contain px-5 pb-6 pt-6"
          data-lenis-prevent
          data-lenis-prevent-wheel
          onWheel={(e) => e.stopPropagation()}
        >
        {isWelcomeState ? (
          <div className="space-y-8">
            {/* Greeting */}
            <div className="space-y-1">
              <h2 className="text-[38px] font-bold leading-[1.05] tracking-tight text-white">
                Hello there! <span className="text-3xl">🤙</span>
              </h2>
              <p className="text-[22px] leading-snug text-white/50">
                How can I help you today?
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="space-y-2.5">
              {WELCOME_ACTIONS.map((btn) => (
                <button
                  key={btn.action}
                  type="button"
                  onClick={() => onQuickButtonClick(btn.action)}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-left transition-all duration-200 hover:border-white/18 hover:bg-white/[0.07] cursor-pointer"
                >
                  <span className="block text-[15px] font-semibold text-white">
                    {btn.label}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-white/45">
                    {btn.subtitle}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
                actionButtons={message.responseType ? getActionButtons(message.responseType) : []}
                onActionButtonClick={onActionButtonClick}
              />
            ))}
            {isTyping && <TypingIndicator typewriterRef={typewriterRef} />}
          </>
        )}
        <div ref={messagesEndRef} />
        </div>
      </div>

      <AnimatedCapsules
        isVisible={isExpanded}
        onPrimaryClick={() => onQuickButtonClick('services')}
        onSecondaryClick={() => onQuickButtonClick('contact')}
      />

      {/* Input */}
      <ChatInput
        inputValue={inputValue}
        setInputValue={setInputValue}
        isUserTyping={isUserTyping}
        setIsUserTyping={setIsUserTyping}
        placeholderText={placeholderText}
        onSendMessage={onSendMessage}
        onQuickButtonClick={onQuickButtonClick}
        quickButtons={quickButtons}
        isWelcomeState={isWelcomeState}
        isTyping={isTyping}
        onVoiceNote={onVoiceNote}
        isRecording={isRecording}
        onFileUpload={onFileUpload}
      />
    </div>
  );
};
