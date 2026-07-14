import { useState, useEffect, useRef, useCallback } from 'react';
import { Message, QuickButton, ActionButton, EmailForm } from '../types';
import { knowledgeBase, quickButtons, WHATSAPP_PHONE } from '../constants';

export const useChatbot = () => {
  const initialMessages: Message[] = [
    {
      id: '1',
      text: "Hi! 👋 I'm Hassan's assistant. How can I assist you today?",
      isUser: false,
      timestamp: new Date(),
    },
    {
      id: '2',
      text: "You can ask me about:",
      isUser: false,
      timestamp: new Date(),
    },
  ];

  // State
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState<boolean>(false);
  const [hasModalOpen, setHasModalOpen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isUserTyping, setIsUserTyping] = useState<boolean>(false);
  const [placeholderText, setPlaceholderText] = useState<string>('');
  const [currentPlaceholderIndex, setCurrentPlaceholderIndex] = useState<number>(0);
  const [emailForm, setEmailForm] = useState<EmailForm>({
    clientEmail: '',
    subject: 'Portfolio Inquiry',
    message: "Hi Hassan,\n\nI'm interested in your services...",
  });
  const [isSendingEmail, setIsSendingEmail] = useState<boolean>(false);

  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatbotWindowRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Generate unique ID for messages
  const generateMessageId = useCallback(() => Date.now().toString(), []);

  // Add message
  const addMessage = useCallback((text: string, isUser: boolean = false, responseType?: string) => {
    const newMessage: Message = {
      id: generateMessageId(),
      text,
      isUser,
      responseType,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  }, [generateMessageId]);

  const resetConversation = useCallback(() => {
    setMessages([
      {
        id: '1',
        text: "Hi! 👋 I'm Hassan's assistant. How can I assist you today?",
        isUser: false,
        timestamp: new Date(),
      },
      {
        id: '2',
        text: "You can ask me about:",
        isUser: false,
        timestamp: new Date(),
      },
    ]);
    setInputValue('');
    setIsTyping(false);
  }, []);

  // Get bot response
  const getBotResponse = (userMessage: string) => {
    const message = userMessage.toLowerCase().trim();
    let responseType = 'default';
    let response = '';

    // Check for abusive/inappropriate language first (highest priority)
    const abusiveWords = ['fuck', 'shit', 'asshole', 'bitch', 'damn', 'hell', 'stupid', 'idiot', 'moron', 'dumb', 'retard', 'crap'];
    const hasAbusive = abusiveWords.some(word => message.includes(word));
    
    if (hasAbusive) {
      response = knowledgeBase.abusive[Math.floor(Math.random() * knowledgeBase.abusive.length)];
      responseType = 'abusive';
    }
    // Check for inappropriate questions
    else if (message.match(/^(what are you wearing|are you single|do you have boyfriend|sexy|hot|date me|marry me)/)) {
      response = knowledgeBase.inappropriate[Math.floor(Math.random() * knowledgeBase.inappropriate.length)];
      responseType = 'inappropriate';
    }
    // Check for "who is hassan" questions
    else if (message.match(/^(who is hassan|who's hassan|tell me about hassan|what is hassan)/)) {
      response = knowledgeBase.who_is_hassan[Math.floor(Math.random() * knowledgeBase.who_is_hassan.length)];
      responseType = 'who_is_hassan';
    }
    // Check for "what does hassan do" questions
    else if (message.match(/^(what does hassan do|what does he do|what is his job|what is his profession)/)) {
      response = knowledgeBase.what_does_hassan_do[Math.floor(Math.random() * knowledgeBase.what_does_hassan_do.length)];
      responseType = 'what_does_hassan_do';
    }
    // Check for greetings
    else if (message.match(/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)/)) {
      response = knowledgeBase.greetings[Math.floor(Math.random() * knowledgeBase.greetings.length)];
      responseType = 'greeting';
    }
    // Check for thanks
    else if (message.match(/^(thanks|thank you|ty|thx|appreciate it)/)) {
      response = knowledgeBase.thanks[Math.floor(Math.random() * knowledgeBase.thanks.length)];
      responseType = 'thanks';
    }
    // Check for goodbye
    else if (message.match(/^(bye|goodbye|see you|see ya|farewell|take care)/)) {
      response = knowledgeBase.goodbye[Math.floor(Math.random() * knowledgeBase.goodbye.length)];
      responseType = 'goodbye';
    }
    // Check for "how are you"
    else if (message.match(/^(how are you|how are you doing|how's it going|what's up)/)) {
      response = knowledgeBase.how_are_you[Math.floor(Math.random() * knowledgeBase.how_are_you.length)];
      responseType = 'how_are_you';
    }
    // Check for services
    else if (knowledgeBase.services.keywords.some(keyword => message.includes(keyword))) {
      response = knowledgeBase.services.response;
      responseType = 'services';
    }
    // Check for availability
    else if (knowledgeBase.availability.keywords.some(keyword => message.includes(keyword))) {
      response = knowledgeBase.availability.response;
      responseType = 'availability';
    }
    // Check for portfolio
    else if (knowledgeBase.portfolio.keywords.some(keyword => message.includes(keyword))) {
      response = knowledgeBase.portfolio.response;
      responseType = 'portfolio';
    }
    // Check for contact
    else if (knowledgeBase.contact.keywords.some(keyword => message.includes(keyword))) {
      response = knowledgeBase.contact.response;
      responseType = 'contact';
    }
    // Handle small talk and other conversations
    else if (message.length > 3 && !knowledgeBase.services.keywords.some(k => message.includes(k)) && 
             !knowledgeBase.availability.keywords.some(k => message.includes(k)) &&
             !knowledgeBase.portfolio.keywords.some(k => message.includes(k)) &&
             !knowledgeBase.contact.keywords.some(k => message.includes(k))) {
      response = knowledgeBase.small_talk[Math.floor(Math.random() * knowledgeBase.small_talk.length)];
      responseType = 'small_talk';
    }
    // Default response
    else {
      response = knowledgeBase.default;
      responseType = 'default';
    }

    return { text: response, type: responseType };
  };

  // Get dynamic quick buttons based on conversation context
  const getDynamicQuickButtons = useCallback((): QuickButton[] => {
    // Always show contextual suggestions after the first exchange
    if (messages.length >= 3) {
      const lastBotMessage = messages.slice().reverse().find(m => !m.isUser);
      
      if (lastBotMessage?.responseType) {
        switch(lastBotMessage.responseType) {
          case 'services':
            return [
              { text: 'View Projects', action: 'view-projects' },
              { text: 'Get Quote', action: 'quote' },
              { text: 'Tech Stack', action: 'tech-stack' },
              { text: 'WhatsApp', action: 'whatsapp', isWhatsApp: true }
            ];
          case 'availability':
            return [
              { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true },
              { text: 'View Portfolio', action: 'view-projects' },
              { text: 'Timeline', action: 'timeline' },
              { text: 'Pricing', action: 'pricing' }
            ];
          case 'portfolio':
            return [
              { text: 'All Projects', action: 'view-projects' },
              { text: 'Case Studies', action: 'case-studies' },
              { text: 'Tech Used', action: 'tech-stack' },
              { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true }
            ];
          case 'contact':
            return [
              { text: 'WhatsApp', action: 'whatsapp', isWhatsApp: true },
              { text: 'Send Email', action: 'email' },
              { text: 'Call Me', action: 'call' },
              { text: 'Schedule Meeting', action: 'schedule' }
            ];
          case 'greeting':
            return [
              { text: 'Services', action: 'services' },
              { text: 'Portfolio', action: 'portfolio' },
              { text: 'Availability', action: 'availability' },
              { text: 'Contact', action: 'contact' }
            ];
          default:
            return quickButtons;
        }
      }
    }
    
    // Default suggestions for new conversations
    return quickButtons;
  }, [messages]);

  // Get action buttons
  const getActionButtons = useCallback((responseType: string): ActionButton[] => {
    const buttons: ActionButton[] = [];

    switch(responseType) {
      case 'services':
        buttons.push(
          { text: 'View Projects', action: 'view-projects' },
          { text: 'Get Quote', action: 'quote' },
          { text: 'Chat on WhatsApp', action: 'whatsapp', isWhatsApp: true }
        );
        break;
      case 'availability':
        buttons.push(
          { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true },
          { text: 'View Portfolio', action: 'view-projects' },
          { text: 'Contact Info', action: 'contact' }
        );
        break;
      case 'portfolio':
        buttons.push(
          { text: 'View All Projects', action: 'view-projects' },
          { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true },
          { text: 'Get Quote', action: 'quote' }
        );
        break;
      case 'contact':
        buttons.push(
          { text: 'Chat on WhatsApp', action: 'whatsapp', isWhatsApp: true },
          { text: 'Send Email', action: 'email' },
          { text: 'View Projects', action: 'view-projects' }
        );
        break;
      case 'email-success':
        buttons.push(
          { text: 'Chat on WhatsApp', action: 'whatsapp', isWhatsApp: true },
          { text: 'View Projects', action: 'view-projects' },
          { text: 'Ask More Questions', action: 'continue-chat' }
        );
        break;
      default:
        buttons.push(
          { text: 'Services', action: 'services' },
          { text: 'Portfolio', action: 'portfolio' },
          { text: 'Chat on WhatsApp', action: 'whatsapp', isWhatsApp: true }
        );
    }

    buttons.push({ text: 'End Conversation', action: 'end-conversation', isEndConversation: true });
    return buttons;
  }, []);

  // Handle user message
  const handleUserMessage = useCallback((message: string) => {
    if (!message.trim()) return;

    // Add user message
    addMessage(message, true);
    setInputValue('');

    // Show typing indicator
    setIsTyping(true);

    // Simulate bot thinking
    setTimeout(() => {
      setIsTyping(false);
      const botResponse = getBotResponse(message);
      addMessage(botResponse.text, false, botResponse.type);
    }, 800 + Math.random() * 700);
  }, [addMessage]);

  // Handle action button click
  const handleActionButton = useCallback((action: string) => {
    switch(action) {
      case 'whatsapp':
        window.open(`https://wa.me/${WHATSAPP_PHONE}?text=Hi! I'm interested in discussing a project. Let's talk!`, '_blank');
        break;
      case 'view-projects':
        if (window.location.pathname.includes('projects')) {
          addMessage('You\'re already on the Projects page! Check out the projects above. 🎨', false);
        } else {
          window.location.href = '/projects';
        }
        break;
      case 'email':
        setIsEmailModalOpen(true);
        break;
      case 'quote':
        handleUserMessage('I need a quote for a project');
        break;
      case 'services':
        handleUserMessage('What services do you offer');
        break;
      case 'portfolio':
        handleUserMessage('Show me your portfolio projects');
        break;
      case 'contact':
        handleUserMessage('How can I contact you');
        break;
      case 'end-conversation':
        addMessage('Thank you for chatting! Feel free to reach out anytime. 😊', false);
        setTimeout(() => {
          // Clear conversation and reset to initial state
          resetConversation();
          setIsOpen(false);
        }, 2000);
        break;
    }
  }, [addMessage, handleUserMessage, resetConversation]);

  // Handle quick button click
  const handleQuickButton = useCallback((action: string) => {
    const actionMessages: { [key: string]: string } = {
      'about_me': 'Who is Hassan and what does he do',
      'services': 'What services do you offer',
      'availability': 'Are you available for projects',
      'portfolio': 'Show me your portfolio projects',
      'contact': 'How can I contact you'
    };

    if (actionMessages[action]) {
      handleUserMessage(actionMessages[action]);
    }
  }, [handleUserMessage]);

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Detect modal open state
  useEffect(() => {
    const checkForModal = () => {
      const modalElements = document.querySelectorAll('[class*="z-["]');
      const hasHighZIndex = Array.from(modalElements).some(el => {
        const classes = el.className;
        return classes.includes('z-[10000]') || classes.includes('z-[9999]') || classes.includes('z-[1000]');
      });
      setHasModalOpen(hasHighZIndex);
    };

    // Check immediately and then periodically
    checkForModal();
    const interval = setInterval(checkForModal, 100);
    
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input when chatbot opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 300);
    }
  }, [isOpen]);

  // Close on escape key
  useEffect(() => {
    const currentTimer = closeTimerRef.current;
    
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isEmailModalOpen) {
          setIsEmailModalOpen(false);
        } else if (isOpen) {
          setIsOpen(false);
        }
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      if (currentTimer) {
        clearTimeout(currentTimer);
      }
    };
  }, [isOpen, isEmailModalOpen]);

  return {
    // State
    isOpen,
    setIsOpen,
    isEmailModalOpen,
    setIsEmailModalOpen,
    hasModalOpen,
    isExpanded,
    setIsExpanded,
    messages,
    inputValue,
    setInputValue,
    isTyping,
    isUserTyping,
    setIsUserTyping,
    placeholderText,
    setPlaceholderText,
    currentPlaceholderIndex,
    setCurrentPlaceholderIndex,
    emailForm,
    setEmailForm,
    isSendingEmail,
    setIsSendingEmail,
    
    // Refs
    messagesEndRef,
    inputRef,
    chatbotWindowRef,
    
    // Functions
    addMessage,
    getDynamicQuickButtons,
    getActionButtons,
    handleUserMessage,
    handleActionButton,
    handleQuickButton,
    scrollToBottom,
    resetConversation,
  };
};
