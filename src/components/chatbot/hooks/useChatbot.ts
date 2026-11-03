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
    hp_field: '',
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
    const hasWord = (term: string) => new RegExp(`\\b${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(message);
    const includesAny = (terms: string[]) => terms.some(term => message.includes(term));
    const hasAnyWord = (terms: string[]) => terms.some(term => hasWord(term));
    const previousIntent = messages.slice().reverse().find(m => !m.isUser)?.responseType || '';

    const scoreIntent = (keywords: string[]) =>
      keywords.reduce((score, keyword) => {
        if (keyword.includes(' ')) return message.includes(keyword) ? score + 2 : score;
        return hasWord(keyword) || message.includes(keyword) ? score + 1 : score;
      }, 0);

    const intentScores = {
      services: scoreIntent(knowledgeBase.services.keywords),
      availability: scoreIntent(knowledgeBase.availability.keywords),
      portfolio: scoreIntent(knowledgeBase.portfolio.keywords),
      contact: scoreIntent(knowledgeBase.contact.keywords),
      pricing: scoreIntent(knowledgeBase.pricing.keywords),
      timeline: scoreIntent(knowledgeBase.timeline.keywords),
      tech_stack: scoreIntent(knowledgeBase.tech_stack.keywords),
      case_studies: scoreIntent(knowledgeBase.case_studies.keywords),
      experience: scoreIntent(knowledgeBase.experience.keywords),
    };
    const bestIntent = Object.entries(intentScores).sort((a, b) => b[1] - a[1])[0];
    const hasPrimaryIntent = !!(bestIntent && bestIntent[1] > 0);

    const getIntentResponse = (intent: string) => {
      const map: Record<string, { text: string; type: string }> = {
        services: { text: knowledgeBase.services.response, type: 'services' },
        availability: { text: knowledgeBase.availability.response, type: 'availability' },
        portfolio: { text: knowledgeBase.portfolio.response, type: 'portfolio' },
        contact: { text: knowledgeBase.contact.response, type: 'contact' },
        pricing: { text: knowledgeBase.pricing.response, type: 'pricing' },
        timeline: { text: knowledgeBase.timeline.response, type: 'timeline' },
        tech_stack: { text: knowledgeBase.tech_stack.response, type: 'tech_stack' },
        case_studies: { text: knowledgeBase.case_studies.response, type: 'case_studies' },
        experience: { text: knowledgeBase.experience.response, type: 'experience' },
      };
      return map[intent];
    };

    const summarizeUploadedDocument = (raw: string) => {
      const cleaned = raw
        .replace(/i'?ve uploaded a document \([^)]+\)\.\s*here'?s the extracted content:\s*/i, '')
        .replace(/\s+/g, ' ')
        .trim();
      const snippet = cleaned.slice(0, 280) + (cleaned.length > 280 ? '…' : '');
      const lower = cleaned.toLowerCase();
      const hints: string[] = [];
      if (/(react|next\.?js|frontend|ui\/?ux|figma|tailwind)/i.test(lower)) {
        hints.push('This looks frontend/UI related — a strong match for Hassan’s React / Next.js focus.');
      }
      if (/(design|figma|photoshop|brand|landing)/i.test(lower)) {
        hints.push('Design/brand work noted — Hassan can turn Figma into pixel-perfect code.');
      }
      if (/(api|supabase|firebase|auth|dashboard|saas)/i.test(lower)) {
        hints.push('Integrations / SaaS signals found — he regularly ships API-backed dashboards and apps.');
      }
      if (/(budget|timeline|deadline|quote|hire)/i.test(lower)) {
        hints.push('I can also help outline pricing process, timeline, or a contact message for Hassan.');
      }
      return (
        `${knowledgeBase.document_upload.response}\n\n**From your file (preview):**\n“${snippet}”` +
        (hints.length ? `\n\n**Quick take:**\n• ${hints.join('\n• ')}` : '')
      );
    };

    const getTimeOfDayBucket = () => {
      const hour = new Date().getHours();
      if (hour >= 5 && hour < 12) return 'morning' as const;
      if (hour >= 12 && hour < 17) return 'afternoon' as const;
      if (hour >= 17 && hour < 22) return 'evening' as const;
      return 'night' as const;
    };

    const detectGreetingKind = () => {
      if (includesAny(['good morning']) || hasWord('morning')) return 'morning' as const;
      if (includesAny(['good afternoon']) || hasWord('afternoon')) return 'afternoon' as const;
      if (includesAny(['good evening']) || hasWord('evening')) return 'evening' as const;
      if (includesAny(['good night', 'goodnight'])) return 'night' as const;
      if (hasWord('hey') || hasWord('yo') || hasWord('sup')) return 'hey' as const;
      if (hasWord('hello') || hasWord('hola') || hasWord('greetings')) return 'hello' as const;
      if (hasWord('hi') || hasWord('hii') || hasWord('hiii') || hasWord('hiya')) return 'hi' as const;
      if (hasWord('salaam') || hasWord('salam') || includesAny(['assalam', 'asalam', 'as-salam'])) return 'hello' as const;
      return null;
    };

    const buildGreetingReply = (kind: NonNullable<ReturnType<typeof detectGreetingKind>>) => {
      const pool = knowledgeBase.greetings[kind] || knowledgeBase.greetings.general;
      return pickRandom(pool);
    };

    const shortGreetingPrefix = (kind: NonNullable<ReturnType<typeof detectGreetingKind>>) => {
      const prefixes: Record<string, string[]> = {
        morning: ['Good morning!', 'Morning!'],
        afternoon: ['Good afternoon!', 'Afternoon!'],
        evening: ['Good evening!', 'Evening!'],
        night: ['Hey!', 'Hi there!'],
        hey: ['Hey!', 'Hey there!'],
        hello: ['Hello!', 'Hello there!'],
        hi: ['Hi!', 'Hi there!'],
      };
      return pickRandom(prefixes[kind] || ['Hi!']);
    };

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
    const hasAbusive = abusiveWords.some(word => hasWord(word));

    const greetingKind = detectGreetingKind();
    const isPureGreeting =
      !!greetingKind &&
      !hasPrimaryIntent &&
      message.split(' ').filter(Boolean).length <= 6 &&
      !includesAny(['who is', 'what does', 'how can', 'tell me', 'show me', 'need', 'want', 'looking for']);

    if (hasAbusive) {
      response = pickRandom(knowledgeBase.abusive);
      responseType = 'abusive';
    }
    // Uploaded PDF / image text → acknowledge extract and relate to Hassan's services
    else if (
      includesAny(knowledgeBase.document_upload.keywords) ||
      (userMessage.length > 400 && includesAny(['extracted content', 'uploaded']))
    ) {
      response = summarizeUploadedDocument(userMessage);
      responseType = 'document_upload';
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
    // Greeting + real question → short matching greeting, then answer the question
    else if (greetingKind && hasPrimaryIntent) {
      const intentReply = getIntentResponse(bestIntent[0]);
      response = `${shortGreetingPrefix(greetingKind)} ${intentReply.text}`;
      responseType = intentReply.type;
    }
    // Pure / mostly-greeting messages → dynamic greeting matched to their words + time of day
    else if (isPureGreeting || (greetingKind && !hasPrimaryIntent && message.length < 40 && !includesAny(['who', 'what', 'how', 'when', 'where', 'why', 'which']))) {
      // Prefer the greeting they used; if it's a generic hi/hello/hey, bias toward current time of day sometimes
      const timeBucket = getTimeOfDayBucket();
      const useTimeAware =
        (greetingKind === 'hi' || greetingKind === 'hello' || greetingKind === 'hey') &&
        Math.random() > 0.45;
      response = buildGreetingReply(useTimeAware ? timeBucket : greetingKind);
      responseType = 'greeting';
    }
    // Check for "who is hassan" / about me
    else if (
      includesAny(['who is hassan', "who's hassan", 'tell me about hassan', 'about hassan', 'about me', 'who are you']) ||
      (hasWord('who') && (hasWord('hassan') || hasWord('you')))
    ) {
      response = pickRandom(knowledgeBase.who_is_hassan);
      responseType = 'who_is_hassan';
    }
    // Check for "what does hassan do" questions
    else if (
      includesAny(['what does hassan do', 'what does he do', 'what is his job', 'what is his profession']) ||
      ((hasWord('hassan') || hasWord('he')) && hasAnyWord(['job', 'profession']) ) ||
      (hasWord('hassan') && hasWord('do') && hasWord('what'))
    ) {
      response = pickRandom(knowledgeBase.what_does_hassan_do);
      responseType = 'what_does_hassan_do';
    }
    // Check for thanks
    else if (hasAnyWord(['thanks', 'ty', 'thx']) || includesAny(['thank you', 'appreciate'])) {
      response = pickRandom(knowledgeBase.thanks);
      responseType = 'thanks';
    }
    // Check for goodbye
    else if (hasAnyWord(['bye', 'goodbye', 'farewell']) || includesAny(['see you', 'see ya', 'take care'])) {
      response = pickRandom(knowledgeBase.goodbye);
      responseType = 'goodbye';
    }
    // Check for "how are you" / what's up
    else if (
      includesAny(['how are you', 'how are you doing', "how's it going", "hows it going", "what's up", 'whats up', 'how do you do'])
    ) {
      response = pickRandom(knowledgeBase.how_are_you);
      responseType = 'how_are_you';
    }
    else {
      const followUpPrompts = ['and', 'also', 'what about', 'more', 'details', 'explain', 'tell me more'];
      const isFollowUpPrompt = includesAny(followUpPrompts) && message.length < 40;

      const wantsFullSkills =
        includesAny(['full skill', 'full list', 'complete list', 'all skills', 'detailed skills']) ||
        (previousIntent === 'services' && includesAny(['full', 'complete', 'detailed', 'everything']));

      if (wantsFullSkills || (isFollowUpPrompt && previousIntent === 'services')) {
        response = knowledgeBase.servicesFull.response;
        responseType = 'services';
      } else if (isFollowUpPrompt && previousIntent) {
        if (previousIntent === 'portfolio') {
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
        } else if (previousIntent === 'tech_stack') {
          response = knowledgeBase.servicesFull.response;
          responseType = 'services';
        }
      }

      if (response) {
        return { text: response, type: responseType };
      }

      if (bestIntent && bestIntent[1] > 0) {
        const intentReply = getIntentResponse(bestIntent[0]);
        response = intentReply.text;
        responseType = intentReply.type;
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
          case 'how_are_you':
          case 'who_is_hassan':
          case 'what_does_hassan_do':
          case 'experience':
          case 'document_upload':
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
      case 'greeting':
      case 'how_are_you':
      case 'who_is_hassan':
      case 'what_does_hassan_do':
      case 'experience':
      case 'document_upload':
      case 'thanks':
      case 'small_talk':
        buttons.push(
          { text: 'Services', action: 'services' },
          { text: 'Portfolio', action: 'portfolio' },
          { text: 'Contact', action: 'contact' }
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
      case 'experience':
        handleUserMessage('Tell me about your experience and education');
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
