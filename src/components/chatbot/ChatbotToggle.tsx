import React from 'react';
import { MessageCircle } from 'lucide-react';
import { NAV_LOGO_SRC } from './constants';

interface ChatbotToggleProps {
  isOpen: boolean;
  onToggle: () => void;
}

export const ChatbotToggle: React.FC<ChatbotToggleProps> = ({ isOpen, onToggle }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      {/* Tooltip */}
      <div className={`absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg whitespace-nowrap transition-all duration-300 opacity-0 pointer-events-none group-hover:opacity-100 ${
        isOpen ? 'hidden' : ''
      }`}>
        Chat with Hassan's Assistant
        <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
      </div>
      
      <button
        onClick={onToggle}
        className={`relative w-14 h-14 rounded-full glass
          shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center border-gray-200/50
          ${isOpen ? 'scale-90 rotate-90' : 'scale-100 rotate-0'}`}
        style={{ transform: "translate3d(0,0,0)" }}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {/* Pulsing Green Dot */}
        {!isOpen && (
          <span className="absolute top-0 -right-[9px] w-3 h-3 bg-green-500 rounded-full z-10">
            <span className="absolute inset-0 bg-green-500 rounded-full animate-ping"></span>
          </span>
        )}
        
        <img
          src={NAV_LOGO_SRC}
          alt="Chat"
          className="w-32 h-32 object-contain"
          onError={(e) => {
            e.currentTarget.src = '';
            e.currentTarget.style.display = 'none';
            e.currentTarget.nextElementSibling?.classList.remove('hidden');
          }}
        />
        <MessageCircle className="w-6 h-6 text-white hidden" strokeWidth={2} />
      </button>
    </div>
  );
};
