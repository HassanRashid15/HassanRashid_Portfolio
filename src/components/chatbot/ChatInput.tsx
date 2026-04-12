import React from 'react';
import { ArrowRight } from 'lucide-react';
import { QuickButton } from './types';

interface ChatInputProps {
  inputValue: string;
  setInputValue: (value: string) => void;
  isUserTyping: boolean;
  setIsUserTyping: (typing: boolean) => void;
  placeholderText: string;
  onSendMessage: () => void;
  onQuickButtonClick: (action: string) => void;
  quickButtons: QuickButton[];
}

export const ChatInput: React.FC<ChatInputProps> = ({
  inputValue,
  setInputValue,
  isUserTyping,
  setIsUserTyping,
  placeholderText,
  onSendMessage,
  onQuickButtonClick,
  quickButtons,
}) => {
  return (
    <div className="p-4">
      {/* Quick Suggestions */}
      <div className="mb-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {quickButtons.map((btn, idx) => (
            <button
              key={idx}
              onClick={() => onQuickButtonClick(btn.action)}
              className={`flex-shrink-0 text-sm py-2 px-3 rounded-lg transition-colors duration-200 whitespace-nowrap ${
                btn.isWhatsApp 
                  ? 'bg-green-50 hover:bg-green-100 text-green-700 border border-green-200' 
                  : 'bg-blue-50 hover:bg-blue-100 text-blue-700'
              }`}
            >
              {btn.text}
            </button>
          ))}
        </div>
      </div>
      <div className="flex space-x-2">
        <div className="flex-1">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value);
              if (e.target.value.length > 0) {
                setIsUserTyping(true);
              } else {
                setIsUserTyping(false);
              }
            }}
            onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && onSendMessage()}
            placeholder={isUserTyping ? "You're typing..." : placeholderText || ''}
            className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 ${isUserTyping ? 'border-blue-500 bg-blue-100 shadow-sm shadow-blue-200' : 'border-gray-300 typing-cursor'}`}
            aria-label="Send message"
          />
        </div>
        <button
          type="button"
          onClick={onSendMessage}
          disabled={!inputValue.trim()}
          className="flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          aria-label="Send message"
        >
          <ArrowRight className="h-5 w-5" strokeWidth={2.25} aria-hidden />
        </button>
      </div>
    </div>
  );
};
