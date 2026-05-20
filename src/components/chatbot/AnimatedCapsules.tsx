import React from 'react';

interface AnimatedCapsulesProps {
  isVisible: boolean;
  onPrimaryClick: () => void;
  onSecondaryClick: () => void;
}

export const AnimatedCapsules: React.FC<AnimatedCapsulesProps> = ({
  isVisible,
  onPrimaryClick,
  onSecondaryClick,
}) => {
  if (!isVisible) {
    return null;
  }

  return (
    <>
    {/* <div className="flex shrink-0 justify-center gap-3 border-t border-white/8 bg-[#0d0d0d] px-4 py-3">
      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up { animation: slide-up 0.5s ease-out forwards; }
      `}</style>
      <button
        type="button"
        onClick={onPrimaryClick}
        className="animate-slide-up rounded-full bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-3 text-white font-medium shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
        style={{ animationDelay: '100ms' }}
      >
        <span className="flex items-center gap-2">
          <span className="text-lg" aria-hidden>⚡</span>
          Quick Actions
        </span>
      </button>
      <button
        type="button"
        onClick={onSecondaryClick}
        className="animate-slide-up rounded-full bg-gradient-to-r from-green-500 to-teal-600 px-6 py-3 text-white font-medium shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer"
        style={{ animationDelay: '200ms' }}
      >
        <span className="flex items-center gap-2">
          <span className="text-lg" aria-hidden>✨</span>
          More Options
        </span>
      </button>
    </div> */}
    </>
  );
};
