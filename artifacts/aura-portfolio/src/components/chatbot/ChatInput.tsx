import React from 'react';
import { ArrowUp, Paperclip, Mic } from 'lucide-react';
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
}) => {
  return (
    <div className="space-y-3 border-t border-white/10 bg-[#050a18] p-3">
      {/* Quick Suggestions */}
      {!isWelcomeState && (
        <div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {quickButtons.map((btn, idx) => (
              <button
                key={idx}
                onClick={() => onQuickButtonClick(btn.action)}
                className={`flex-shrink-0 rounded-xl border px-3 py-1.5 text-xs whitespace-nowrap transition-colors duration-200 ${
                  btn.isWhatsApp
                    ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200 hover:bg-emerald-400/20'
                    : 'border-white/10 bg-white/5 text-white/80 hover:bg-white/10'
                }`}
              >
                {btn.text}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="rounded-2xl border border-white/15 bg-[#060c1f] px-3 pb-2 pt-2">
        <div className="flex items-center gap-2">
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
              placeholder={isUserTyping ? "You're typing..." : placeholderText || 'Send a message... (type / for commands)'}
              className={`w-full border-none bg-transparent px-1 py-2 text-sm text-white outline-none placeholder:text-white/45 ${isUserTyping ? '' : 'typing-cursor'}`}
              aria-label="Send message"
            />
          </div>
        </div>

        <div className="mt-1 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white/55">
            <button
              type="button"
              className="rounded-lg p-1.5 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Attach file"
            >
              <Paperclip className="h-4 w-4" />
            </button>
            <button
              type="button"
              className="rounded-lg p-1.5 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Voice input"
            >
              <Mic className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={onSendMessage}
            disabled={!inputValue.trim()}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-all duration-200 hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Send message"
          >
            <ArrowUp className="h-4 w-4" strokeWidth={2.5} aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
};
