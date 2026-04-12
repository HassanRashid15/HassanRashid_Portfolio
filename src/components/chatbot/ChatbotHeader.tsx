import React from 'react';
import { MessageCircle } from 'lucide-react';
import { NAV_LOGO_SRC } from './constants';

interface ChatbotHeaderProps {
  onClose: () => void;
}

export const ChatbotHeader: React.FC<ChatbotHeaderProps> = ({ onClose }) => {
  return (
    <div className="p-4 text-white rounded-t-2xl" style={{backgroundColor: '#6e06f2', background: '#6e06f2 !important'}}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex w-14 h-14 shrink-0 items-center justify-center overflow-hidden rounded-full glass">
            <img
              src={NAV_LOGO_SRC}
              alt=""
              className="w-36 h-36 object-contain"
              onError={(e) => {
                e.currentTarget.src = '';
                e.currentTarget.style.display = 'none';
                e.currentTarget.nextElementSibling?.classList.remove('hidden');
              }}
            />
            <MessageCircle className="h-full w-full text-blue-600 hidden" strokeWidth={2} />
          </div>
          <div>
            <div className="font-semibold">Hassan's Assistant</div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <p className="text-sm text-white/80">Online</p>
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
          aria-label="Close chat"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  );
};
