import React from 'react';
import { Maximize2, Minimize2, X, Sparkles } from 'lucide-react';

interface ChatbotHeaderProps {
  onClose: () => void;
  onClear?: () => void;
  onExpand?: () => void;
  isExpanded?: boolean;
  isTyping?: boolean;
  isRecording?: boolean;
}

export const ChatbotHeader: React.FC<ChatbotHeaderProps> = ({
  onClose,
  onClear,
  onExpand,
  isExpanded = false,
  isTyping = false,
  isRecording = false,
}) => {
  return (
    <div className="flex shrink-0 items-center justify-between rounded-t-[26px] border-b border-white/8 bg-[#0d0d0d] px-4 py-3 text-white">
      <style>{`
        @keyframes thinking-shimmer {
          0% { background-position: 200% 50%; }
          100% { background-position: -200% 50%; }
        }
      `}</style>
      <div className="flex items-center gap-2">
        <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--text-gradient)' }} strokeWidth={1.5} />
        <p className="text-sm text-white/90">
          <span className="font-semibold text-white">{isRecording ? 'Client' : 'Assistant'}</span>{' '}
          {isRecording ? (
            <span
              className="font-medium text-transparent animate-pulse"
              style={{
                backgroundImage: 'linear-gradient(110deg, var(--text-gradient) 30%, rgba(255,255,255,0.95) 50%, var(--text-gradient) 70%)',
                backgroundSize: '220% 100%',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                animation: 'thinking-shimmer 2s linear infinite',
              }}
            >
              is speaking...
            </span>
          ) : isTyping ? (
            <span
              className="font-medium text-transparent"
              style={{
                backgroundImage: 'linear-gradient(110deg, var(--text-gradient) 30%, rgba(255,255,255,0.95) 50%, var(--text-gradient) 70%)',
                backgroundSize: '220% 100%',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                animation: 'thinking-shimmer 2s linear infinite',
              }}
            >
              is thinking...
            </span>
          ) : (
            'built by Hassan'
          )}
        </p>
      </div>
      <div className="flex items-center gap-0.5">
        <button
          onClick={onExpand}
          className={`rounded-md p-1.5 transition-colors hover:bg-white/8 hover:text-white cursor-pointer ${
            isExpanded ? 'text-white' : 'text-white/50'
          }`}
          aria-label={isExpanded ? 'Collapse chat' : 'Expand chat'}
          type="button"
        >
          {isExpanded ? (
            <Minimize2 className="h-4 w-4" />
          ) : (
            <Maximize2 className="h-4 w-4" />
          )}
        </button>
        <button
          onClick={onClose}
          className="rounded-md p-1.5 text-white/50 transition-colors hover:bg-white/8 hover:text-white cursor-pointer"
          aria-label="Close chat"
          type="button"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};
