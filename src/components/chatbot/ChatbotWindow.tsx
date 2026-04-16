import React from 'react';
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
  onSendMessage: () => void;
  onQuickButtonClick: (action: string) => void;
  onActionButtonClick: (action: string) => void;
  quickButtons: QuickButton[];
  getActionButtons: (responseType: string) => ActionButton[];
  typewriterRef: React.MutableRefObject<{ stop: () => void } | null>;
  messagesEndRef: React.RefObject<HTMLDivElement>;
  chatbotWindowRef: React.RefObject<HTMLDivElement>;
  isExpanded?: boolean;
  onExpand?: () => void;
}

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
}) => {
  const isWelcomeState = messages.length <= 2 && messages.every((message) => !message.isUser);

  return (
    <div
      ref={chatbotWindowRef}
      className={`fixed right-3 bottom-24 flex flex-col overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-b from-[#070b1d] to-[#050814] text-white shadow-[0_20px_60px_rgba(0,0,0,0.5)] transition-all duration-300 ease-out md:right-6 w-[calc(100vw-1.5rem)] ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 pointer-events-none'} ${hasModalOpen ? '' : 'z-50'} ${isExpanded ? 'h-[700px] max-w-[450px]' : 'h-[580px] max-w-[390px]'}`}
      style={{ transform: 'translate3d(0,0,0)', backfaceVisibility: 'hidden' }}
    >
      {/* Header */}
      <ChatbotHeader onClose={onClose} onExpand={onExpand} isExpanded={isExpanded} isTyping={isTyping} />
      
      {/* Test Button */}
      <button 
        onClick={onExpand}
        className="m-2 px-3 py-1 bg-blue-500 text-white rounded text-xs"
      >
        Test Expand ({isExpanded ? 'Expanded' : 'Normal'})
      </button>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto px-4 pb-3 pt-5">
        {isWelcomeState ? (
          <div className="space-y-6">
            <div className="space-y-1 px-1">
              <h2 className="text-[42px] leading-[1.02] font-semibold tracking-tight text-white">
                Hello there! <span className="text-3xl">👋</span>
              </h2>
              <p className="text-[29px] leading-tight text-white/60">How can I help you today?</p>
            </div>

            <div className="space-y-3">
              {quickButtons.slice(0, 3).map((button) => (
                <button
                  key={button.action}
                  type="button"
                  onClick={() => onQuickButtonClick(button.action)}
                  className="w-full rounded-2xl border border-white/10 bg-[#0a1226] px-4 py-3 text-left transition-all duration-200 hover:border-white/20 hover:bg-[#101a35]"
                >
                  <span className="block text-base font-semibold text-white">{button.text}</span>
                  <span className="text-sm text-white/55">
                    {button.action === 'services' && 'View core skills'}
                    {button.action === 'availability' && 'Check current schedule'}
                    {button.action === 'portfolio' && 'See past experience'}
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

            {/* Typing Indicator */}
            {isTyping && <TypingIndicator typewriterRef={typewriterRef} />}
          </>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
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
      />
      
      {/* Animated Capsules */}
      <AnimatedCapsules isVisible={isExpanded} />
    </div>
  );
};
