import React from 'react';
import Typewriter from 'typewriter-effect';
import { MessageCircle } from 'lucide-react';
import { NAV_LOGO_SRC } from './constants';

interface TypingIndicatorProps {
  typewriterRef: React.MutableRefObject<any>;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({ typewriterRef }) => {
  return (
    <div className="mb-4 flex justify-start gap-2">
      <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-sm ring-2 ring-violet-200">
        <img
          src={NAV_LOGO_SRC}
          alt=""
          width={28}
          height={28}
          className="h-full w-full object-contain"
          onError={(e) => {
            e.currentTarget.src = '';
            e.currentTarget.style.display = 'none';
            e.currentTarget.nextElementSibling?.classList.remove('hidden');
          }}
        />
        <MessageCircle className="h-full w-full text-blue-600 hidden" strokeWidth={2} />
      </div>
      <div className="bg-background rounded-2xl rounded-bl-none px-4 py-3 shadow-sm border border-gray-200">
        <div className="flex items-center space-x-2">
          <div className="flex space-x-1">
            <div className="w-2 h-2 bg-primary rounded-full typing-dot"></div>
            <div className="w-2 h-2 bg-primary rounded-full typing-dot"></div>
            <div className="w-2 h-2 bg-primary rounded-full typing-dot"></div>
          </div>
          <div className="text-sm text-foreground">
            <Typewriter
              onInit={(typewriter) => {
                typewriterRef.current = typewriter;
                typewriter
                  .typeString('AI is thinking')
                  .pauseFor(1000)
                  .deleteAll()
                  .typeString('Generating response')
                  .pauseFor(1000)
                  .deleteAll()
                  .typeString('Processing your request')
                  .pauseFor(1000)
                  .deleteAll()
                  .typeString('Almost there')
                  .pauseFor(1000)
                  .deleteAll()
                  .typeString('AI is thinking')
                  .start();
              }}
              options={{
                loop: true,
                delay: 50,
                deleteSpeed: 10,
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
