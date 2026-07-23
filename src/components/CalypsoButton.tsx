'use client';

import { motion } from 'framer-motion';
import { forwardRef } from 'react';
import '@/styles/calypso-button.css';

interface CalypsoButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

const CalypsoButton = forwardRef<HTMLElement, CalypsoButtonProps>(
  ({ children, href, onClick, className = '', disabled = false }, ref) => {
    const Component = href ? motion.a : motion.button;
    
    return (
      <Component
        ref={ref as any}
        href={href}
        onClick={onClick}
        disabled={disabled}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`button--calypso !w-full sm:!w-auto !px-14 !py-2.5 !rounded-full !font-semibold transition-all duration-200 !text-center !text-base ${className}`}
      >
        <span>{children}</span>
      </Component>
    );
  }
);

CalypsoButton.displayName = 'CalypsoButton';

export default CalypsoButton;
