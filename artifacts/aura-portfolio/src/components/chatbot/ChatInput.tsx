import React from 'react';
import { ArrowUp, Paperclip, Mic, Square } from 'lucide-react';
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
  isWelcomeState: boolean;
  isTyping?: boolean;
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
  isWelcomeState,
  isTyping = false,
}) => {
  const resolvedPlaceholder = isUserTyping
    ? "You're typing..."
    : isTyping
      ? 'Assistant is thinking...'
      : placeholderText || '';

  return (
    <div className="shrink-0 border-t border-white/8 bg-[#0d0d0d] p-3 space-y-2">
      {/* Quick chips — only outside welcome state */}
      {!isWelcomeState && (
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-0.5">
          {quickButtons.map((btn, idx) => (
            <button
              key={idx}
              onClick={() => onQuickButtonClick(btn.action)}
              className={`flex-shrink-0 rounded-full border px-3 py-1 text-xs whitespace-nowrap transition-colors duration-200 ${
                btn.isWhatsApp
                  ? 'border-emerald-400/30 bg-emerald-400/8 text-emerald-300 hover:bg-emerald-400/15'
                  : 'border-white/10 bg-white/4 text-white/70 hover:bg-white/8'
              }`}
            >
              {btn.text}
            </button>
          ))}
        </div>
      )}

      {/* Input box */}
      <div className="rounded-2xl border border-white/12 bg-[#161616] px-4 pb-2.5 pt-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setIsUserTyping(e.target.value.length > 0);
          }}
          onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && onSendMessage()}
          placeholder={resolvedPlaceholder}
          className="w-full border-none bg-transparent text-sm text-white outline-none placeholder:text-white/35 transition-[placeholder] duration-100"
          aria-label="Send message"
        />

        <div className="mt-2.5 flex items-center justify-between">
          <div className="flex items-center gap-1 text-white/40">
            <button
              type="button"
              className="rounded-lg p-1.5 transition-colors hover:bg-white/8 hover:text-white/70"
              aria-label="Attach file"
            >
              <Paperclip className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              className="rounded-lg p-1.5 transition-colors hover:bg-white/8 hover:text-white/70"
              aria-label="Voice input"
            >
              <Mic className="h-[18px] w-[18px]" />
            </button>
          </div>

          {/* Send / Stop button */}
          {isTyping ? (
            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-all duration-200 hover:bg-white/90"
              aria-label="Stop"
            >
              <Square className="h-3.5 w-3.5 fill-black" strokeWidth={0} />
            </button>
          ) : (
            <button
              type="button"
              onClick={onSendMessage}
              disabled={!inputValue.trim()}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-all duration-200 hover:scale-[1.05] disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={2.5} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
