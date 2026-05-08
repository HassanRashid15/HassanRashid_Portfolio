import React from 'react';
import { Expand, Trash2, X } from 'lucide-react';

interface ChatbotHeaderProps {
  onClose: () => void;
  onClear: () => void;
  onExpand?: () => void;
  isExpanded?: boolean;
  isTyping?: boolean;
}

export const ChatbotHeader: React.FC<ChatbotHeaderProps> = ({
  onClose,
  onClear,
  onExpand,
  isExpanded = false,
  isTyping = false,
}) => {
  return (
    <div className="flex items-center justify-between rounded-t-[26px] border-b border-white/10 px-4 py-3 text-white">
      <div className="flex items-center gap-2">
        <span className="text-sm text-white/90">.</span>
        <p className="text-sm font-medium text-white/90">
          {isTyping ? "Assistant is thinking..." : "Assistant built by Hassan"}
        </p>
      </div>
      <div className="flex items-center gap-1">
        <button
          onClick={onClear}
          className="rounded-md p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Clear chat"
          type="button"
        >
          <Trash2 className="h-4 w-4" />
        </button>
        <button
          onClick={onExpand}
          className={`rounded-md p-1.5 transition-colors hover:bg-white/10 hover:text-white ${
            isExpanded ? 'text-white' : 'text-white/70'
          }`}
          aria-label="Expand chat"
          type="button"
        >
          <Expand className="h-4 w-4" />
        </button>
        <button
          onClick={onClose}
          className="rounded-md p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
          aria-label="Close chat"
          type="button"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
