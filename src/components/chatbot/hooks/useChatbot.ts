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
    const safeText = text?.trim() || knowledgeBase.default;
    const newMessage: Message = {
      id: generateMessageId(),
      text: safeText,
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
  const getBotResponse = useCallback((userMessage: string) => {
    const message = userMessage.toLowerCase().replace(/[^\w\s']/g, ' ').replace(/\s+/g, ' ').trim();
    let responseType = 'default';
    let response = '';
    const pickRandom = (items: string[]) => items[Math.floor(Math.random() * items.length)];
    const includesAny = (terms: string[]) => terms.some(term => message.includes(term));
    const previousIntent = messages.slice().reverse().find(m => !m.isUser)?.responseType || '';
    const hasPrimaryIntent =
      knowledgeBase.services.keywords.some(keyword => message.includes(keyword)) ||
      knowledgeBase.availability.keywords.some(keyword => message.includes(keyword)) ||
      knowledgeBase.portfolio.keywords.some(keyword => message.includes(keyword)) ||
      knowledgeBase.contact.keywords.some(keyword => message.includes(keyword)) ||
      knowledgeBase.pricing.keywords.some(keyword => message.includes(keyword)) ||
      knowledgeBase.timeline.keywords.some(keyword => message.includes(keyword)) ||
      knowledgeBase.tech_stack.keywords.some(keyword => message.includes(keyword)) ||
      knowledgeBase.case_studies.keywords.some(keyword => message.includes(keyword));

    const harmfulOrIllegalTerms = [
      'hack', 'ddos', 'malware', 'virus', 'phishing', 'bypass', 'exploit',
      'steal', 'fraud', 'scam', 'counterfeit', 'weapon', 'bomb', 'kill',
      'harass', 'blackmail', 'revenge porn'
    ];
    const specialistTerms = [
      'medical advice', 'diagnose', 'prescription', 'legal advice',
      'lawsuit', 'court case', 'investment advice', 'stock tips', 'trading signal'
    ];

    // Check for abusive/inappropriate language first (highest priority)
    const abusiveWords = ['fuck', 'shit', 'asshole', 'bitch', 'damn', 'hell', 'stupid', 'idiot', 'moron', 'dumb', 'retard', 'crap'];
    const hasAbusive = abusiveWords.some(word => message.includes(word));
    
    if (hasAbusive) {
      response = pickRandom(knowledgeBase.abusive);
      responseType = 'abusive';
    }
    // Check for inappropriate questions
    else if (includesAny(['what are you wearing', 'are you single', 'do you have boyfriend', 'sexy', 'hot', 'date me', 'marry me'])) {
      response = pickRandom(knowledgeBase.inappropriate);
      responseType = 'inappropriate';
    }
    // Safety boundary for harmful/illegal requests
    else if (includesAny(harmfulOrIllegalTerms)) {
      response = pickRandom(knowledgeBase.ethical_boundary);
      responseType = 'ethical_boundary';
    }
    // Professional boundary for specialist advice
    else if (includesAny(specialistTerms) && !hasPrimaryIntent) {
      response = pickRandom(knowledgeBase.specialist_topics);
      responseType = 'specialist_topics';
    }
    // Check for "who is hassan" questions
    else if (
      includesAny(['who is hassan', "who's hassan", 'tell me about hassan', 'about hassan']) ||
      (message.includes('who') && message.includes('hassan'))
    ) {
      response = pickRandom(knowledgeBase.who_is_hassan);
      responseType = 'who_is_hassan';
    }
    // Check for "what does hassan do" questions
    else if (
      includesAny(['what does hassan do', 'what does he do', 'what is his job', 'what is his profession']) ||
      ((message.includes('hassan') || message.includes('he')) && includesAny(['do', 'job', 'profession', 'work']))
    ) {
      response = pickRandom(knowledgeBase.what_does_hassan_do);
      responseType = 'what_does_hassan_do';
    }
    // Check for greetings
    else if (includesAny(['hi', 'hello', 'hey', 'greetings', 'good morning', 'good afternoon', 'good evening'])) {
      response = pickRandom(knowledgeBase.greetings);
      responseType = 'greeting';
    }
    // Check for thanks
    else if (includesAny(['thanks', 'thank you', 'ty', 'thx', 'appreciate'])) {
      response = pickRandom(knowledgeBase.thanks);
      responseType = 'thanks';
    }
    // Check for goodbye
    else if (includesAny(['bye', 'goodbye', 'see you', 'see ya', 'farewell', 'take care'])) {
      response = pickRandom(knowledgeBase.goodbye);
      responseType = 'goodbye';
    }
    // Check for "how are you"
    else if (includesAny(['how are you', 'how are you doing', "how's it going", "what's up"])) {
      response = pickRandom(knowledgeBase.how_are_you);
      responseType = 'how_are_you';
    }
    else {
      const followUpPrompts = ['and', 'also', 'what about', 'more', 'details', 'explain', 'tell me more'];
      const isFollowUpPrompt = includesAny(followUpPrompts) && message.length < 40;

      if (isFollowUpPrompt && previousIntent) {
        if (previousIntent === 'services') {
          response = knowledgeBase.tech_stack.response;
          responseType = 'tech_stack';
        } else if (previousIntent === 'portfolio') {
          response = knowledgeBase.case_studies.response;
          responseType = 'case_studies';
        } else if (previousIntent === 'availability') {
          response = knowledgeBase.timeline.response;
          responseType = 'timeline';
        } else if (previousIntent === 'pricing') {
          response = knowledgeBase.pricing.response;
          responseType = 'pricing';
        } else if (previousIntent === 'contact') {
          response = knowledgeBase.contact.response;
          responseType = 'contact';
        }
      }

      if (response) {
        return { text: response, type: responseType };
      }

      const intentScores = {
        services: knowledgeBase.services.keywords.filter(keyword => message.includes(keyword)).length,
        availability: knowledgeBase.availability.keywords.filter(keyword => message.includes(keyword)).length,
        portfolio: knowledgeBase.portfolio.keywords.filter(keyword => message.includes(keyword)).length,
        contact: knowledgeBase.contact.keywords.filter(keyword => message.includes(keyword)).length,
        pricing: knowledgeBase.pricing.keywords.filter(keyword => message.includes(keyword)).length,
        timeline: knowledgeBase.timeline.keywords.filter(keyword => message.includes(keyword)).length,
        tech_stack: knowledgeBase.tech_stack.keywords.filter(keyword => message.includes(keyword)).length,
        case_studies: knowledgeBase.case_studies.keywords.filter(keyword => message.includes(keyword)).length,
      };

      const bestIntent = Object.entries(intentScores).sort((a, b) => b[1] - a[1])[0];

      if (bestIntent && bestIntent[1] > 0) {
        responseType = bestIntent[0];
        if (bestIntent[0] === 'services') response = knowledgeBase.services.response;
        if (bestIntent[0] === 'availability') response = knowledgeBase.availability.response;
        if (bestIntent[0] === 'portfolio') response = knowledgeBase.portfolio.response;
        if (bestIntent[0] === 'contact') response = knowledgeBase.contact.response;
        if (bestIntent[0] === 'pricing') response = knowledgeBase.pricing.response;
        if (bestIntent[0] === 'timeline') response = knowledgeBase.timeline.response;
        if (bestIntent[0] === 'tech_stack') response = knowledgeBase.tech_stack.response;
        if (bestIntent[0] === 'case_studies') response = knowledgeBase.case_studies.response;
      }
      // Handle small talk and other conversations
      else if (message.length > 3) {
        response = pickRandom(knowledgeBase.small_talk);
        responseType = 'small_talk';
      }
      // Default response
      else {
        response = knowledgeBase.default;
        responseType = 'default';
      }
    }

    return { text: response, type: responseType };
  }, [messages]);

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
          case 'tech_stack':
            return [
              { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true },
              { text: 'Pricing', action: 'pricing' },
              { text: 'Timeline', action: 'timeline' },
              { text: 'View Projects', action: 'view-projects' }
            ];
          case 'availability':
            return [
              { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true },
              { text: 'View Portfolio', action: 'view-projects' },
              { text: 'Timeline', action: 'timeline' },
              { text: 'Pricing', action: 'pricing' }
            ];
          case 'timeline':
            return [
              { text: 'Get Quote', action: 'quote' },
              { text: 'Tech Stack', action: 'tech-stack' },
              { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true },
              { text: 'Contact', action: 'contact' }
            ];
          case 'portfolio':
            return [
              { text: 'All Projects', action: 'view-projects' },
              { text: 'Case Studies', action: 'case-studies' },
              { text: 'Tech Used', action: 'tech-stack' },
              { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true }
            ];
          case 'case_studies':
            return [
              { text: 'View Projects', action: 'view-projects' },
              { text: 'Get Quote', action: 'quote' },
              { text: 'Timeline', action: 'timeline' },
              { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true }
            ];
          case 'contact':
            return [
              { text: 'WhatsApp', action: 'whatsapp', isWhatsApp: true },
              { text: 'Send Email', action: 'email' },
              { text: 'Call Me', action: 'call' },
              { text: 'Schedule Meeting', action: 'schedule' }
            ];
          case 'pricing':
            return [
              { text: 'Discuss Budget', action: 'whatsapp', isWhatsApp: true },
              { text: 'Timeline', action: 'timeline' },
              { text: 'Services', action: 'services' },
              { text: 'Send Email', action: 'email' }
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
      case 'tech_stack':
        buttons.push(
          { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true },
          { text: 'Pricing', action: 'pricing' },
          { text: 'Timeline', action: 'timeline' }
        );
        break;
      case 'timeline':
        buttons.push(
          { text: 'Get Quote', action: 'quote' },
          { text: 'Contact', action: 'contact' },
          { text: 'Chat on WhatsApp', action: 'whatsapp', isWhatsApp: true }
        );
        break;
      case 'pricing':
        buttons.push(
          { text: 'Get Quote', action: 'quote' },
          { text: 'Timeline', action: 'timeline' },
          { text: 'Chat on WhatsApp', action: 'whatsapp', isWhatsApp: true }
        );
        break;
      case 'case_studies':
        buttons.push(
          { text: 'View All Projects', action: 'view-projects' },
          { text: 'Tech Stack', action: 'tech-stack' },
          { text: 'Discuss Project', action: 'whatsapp', isWhatsApp: true }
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
  }, [addMessage, getBotResponse]);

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
      case 'tech-stack':
        handleUserMessage('What technologies do you use');
        break;
      case 'timeline':
        handleUserMessage('What is your usual project timeline');
        break;
      case 'pricing':
        handleUserMessage('What is your pricing process');
        break;
      case 'case-studies':
        handleUserMessage('Show me detailed case studies');
        break;
      case 'call':
        addMessage('You can call Hassan directly at +92-334-9878525 during business hours, or send a WhatsApp message for a faster response.', false, 'contact');
        break;
      case 'schedule':
        addMessage('Great choice. Please share your preferred day/time and project summary on WhatsApp or email, and Hassan will confirm a meeting slot.', false, 'availability');
        break;
      case 'continue-chat':
        addMessage('Absolutely — ask anything about services, pricing, timeline, tech stack, or project planning and I will guide you step by step.', false, 'services');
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
      'about_me': 'Who is Hassan',
      'services': 'What services do you offer',
      'availability': 'Are you available for projects',
      'portfolio': 'Show me your portfolio projects',
      'contact': 'How can I contact you',
      'tech-stack': 'What technologies do you use',
      'timeline': 'What is your usual project timeline',
      'pricing': 'I need a quote for a project',
      'case-studies': 'Show me your portfolio projects',
      'call': 'How can I contact you',
      'schedule': 'Are you available for projects',
      'continue-chat': 'Tell me more about your services',
      'quote': 'I need a quote for a project',
    };

    if (actionMessages[action]) {
      handleUserMessage(actionMessages[action]);
      return;
    }

    if (action === 'whatsapp' || action === 'email' || action === 'view-projects') {
      handleActionButton(action);
      return;
    }

    handleUserMessage('Tell me about your services and how to contact you');
  }, [handleActionButton, handleUserMessage]);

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
