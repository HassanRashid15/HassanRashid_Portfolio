import React from 'react';

interface AnimatedCapsulesProps {
  isVisible: boolean;
}

export const AnimatedCapsules: React.FC<AnimatedCapsulesProps> = ({ isVisible }) => {
  return (
    <div
      className={`absolute bottom-0 left-0 right-0 flex justify-center gap-4 p-4 transition-all duration-500 ease-out ${
        isVisible 
          ? 'translate-y-0 opacity-100' 
          : 'translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div
        className={`rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 text-white font-medium shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer ${
          isVisible ? 'animate-slide-up' : ''
        }`}
        style={{
          animationDelay: '100ms',
        }}
      >
        <span className="flex items-center gap-2">
          <span className="text-lg">.</span>
          Quick Actions
        </span>
      </div>
      
      <div
        className={`rounded-full bg-gradient-to-r from-green-500 to-teal-600 px-6 py-3 text-white font-medium shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer ${
          isVisible ? 'animate-slide-up' : ''
        }`}
        style={{
          animationDelay: '200ms',
        }}
      >
        <span className="flex items-center gap-2">
          <span className="text-lg">.</span>
          More Options
        </span>
      </div>
      
      <style jsx>{`
        @keyframes slide-up {
          from {
            transform: translateY(100%);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .animate-slide-up {
          animation: slide-up 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};
