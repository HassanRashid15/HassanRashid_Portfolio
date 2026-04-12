import React from 'react';
import { User, MessageCircle } from 'lucide-react';
import { Message, ActionButton } from './types';
import { NAV_LOGO_SRC } from './constants';

interface MessageBubbleProps {
  message: Message;
  actionButtons: ActionButton[];
  onActionButtonClick: (action: string) => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ 
  message, 
  actionButtons, 
  onActionButtonClick 
}) => {
  return (
    <div className={`mb-4 flex gap-2 ${message.isUser ? 'justify-end' : 'justify-start'}`}>
      {!message.isUser && (
        <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-200 p-0.5 shadow-sm">
          <img
            src={NAV_LOGO_SRC}
            alt=""
            width={30}
            height={30}
            className="h-full w-full object-contain"
            onError={(e) => {
              e.currentTarget.src = '';
              e.currentTarget.style.display = 'none';
              e.currentTarget.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <MessageCircle className="h-full w-full text-blue-600 hidden" strokeWidth={2} />
        </div>
      )}
      <div
        className={`min-w-0 max-w-[calc(100%-2.5rem)] rounded-2xl px-4 py-3 sm:max-w-[75%] ${message.isUser
            ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-none'
            : 'bg-white text-gray-800 shadow-sm rounded-bl-none border border-gray-200'
          }`}
      >
        {/* Format text with line breaks */}
        {message.text.split('\n').map((line, idx) => (
          <p key={idx} className={idx > 0 ? 'mt-2' : ''}>
            {line}
          </p>
        ))}

        {/* Action Buttons for bot messages */}
        {!message.isUser && message.responseType && (
          <div className="mt-3 space-y-2">
            {actionButtons.map((button, idx) => (
              <button
                key={idx}
                onClick={() => onActionButtonClick(button.action)}
                className={`w-full text-sm py-2 px-3 rounded-lg transition-all duration-200 ${button.isWhatsApp
                    ? 'bg-green-500 hover:bg-green-600 text-white'
                    : button.isEndConversation
                      ? 'bg-gray-200 hover:bg-gray-300 text-gray-800'
                      : 'bg-blue-50 hover:bg-blue-100 text-blue-700'
                  }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  {button.isWhatsApp && (
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                    </svg>
                  )}
                  {button.isEndConversation && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  )}
                  <span>{button.text}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
      {message.isUser && (
        <div
          className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 text-white shadow-sm ring-2 ring-blue-400/40"
          aria-hidden
        >
          <User className="h-4 w-4" strokeWidth={2.25} />
        </div>
      )}
    </div>
  );
};
