import React, { useRef } from 'react';
import { Message } from './types';
import { ChatbotHeader } from './ChatbotHeader';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import { ChatInput } from './ChatInput';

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
  quickButtons: any[];
  getActionButtons: (responseType: string) => any[];
  typewriterRef: React.MutableRefObject<any>;
  messagesEndRef: React.RefObject<HTMLDivElement>;
  chatbotWindowRef: React.RefObject<HTMLDivElement>;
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
}) => {
  return (
    <div
      ref={chatbotWindowRef}
      className={`fixed bottom-24 right-4 md:right-6 w-80 md:w-96 h-[500px] md:h-[550px] bg-background rounded-3xl shadow-2xl 
        transition-all duration-300 transform ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-32 opacity-0 pointer-events-none'} 
        flex flex-col ${hasModalOpen ? '' : 'z-50'} `}
      style={{ transform: "translate3d(0,0,0)", backfaceVisibility: "hidden" }}
    >
      {/* Header */}
      <ChatbotHeader onClose={onClose} />

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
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
      />
    </div>
  );
};
