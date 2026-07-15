import { useEffect } from 'react';
import { placeholderSuggestions } from '../constants';

interface UsePlaceholderEffectProps {
  isUserTyping: boolean;
  isOpen: boolean;
  currentPlaceholderIndex: number;
  setCurrentPlaceholderIndex: (index: number) => void;
  setPlaceholderText: (text: string) => void;
}

export const usePlaceholderEffect = ({
  isUserTyping,
  isOpen,
  currentPlaceholderIndex,
  setCurrentPlaceholderIndex,
  setPlaceholderText,
}: UsePlaceholderEffectProps) => {
  useEffect(() => {
    if (isUserTyping || !isOpen) return;

    let suggestionIndex = currentPlaceholderIndex;
    let charIndex = 0;
    let isDeleting = false;
    let typeTimeout: NodeJS.Timeout;

    const type = () => {
      const currentSuggestion = placeholderSuggestions[suggestionIndex];
      
      if (!isDeleting && charIndex < currentSuggestion.length) {
        setPlaceholderText(currentSuggestion.substring(0, charIndex + 1));
        charIndex++;
        typeTimeout = setTimeout(type, 100);
      } else if (!isDeleting && charIndex === currentSuggestion.length) {
        typeTimeout = setTimeout(() => {
          isDeleting = true;
          type();
        }, 2000);
      } else if (isDeleting && charIndex > 0) {
        setPlaceholderText(currentSuggestion.substring(0, charIndex - 1));
        charIndex--;
        typeTimeout = setTimeout(type, 50);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        suggestionIndex = (suggestionIndex + 1) % placeholderSuggestions.length;
        setCurrentPlaceholderIndex(suggestionIndex);
        typeTimeout = setTimeout(type, 500);
      }
    };

    type();

    return () => clearTimeout(typeTimeout);
  }, [isUserTyping, isOpen, currentPlaceholderIndex, setCurrentPlaceholderIndex, setPlaceholderText]);
};
