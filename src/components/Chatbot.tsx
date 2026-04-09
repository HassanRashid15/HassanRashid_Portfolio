import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import emailjs from '@emailjs/browser';
import Typewriter from 'typewriter-effect';
import { User, ArrowRight } from 'lucide-react';

/** Same asset as the main site header logo */
const NAV_LOGO_SRC = '/Assets/projectImage/weblogo.png';

// Types
interface Message {
  id: string;
  text: string;
  isUser: boolean;
  responseType?: string;
  timestamp: Date;
}

interface QuickButton {
  text: string;
  action: string;
  isWhatsApp?: boolean;
}

interface ActionButton {
  text: string;
  action: string;
  isWhatsApp?: boolean;
  isEndConversation?: boolean;
}

const Chatbot: React.FC = memo(() => {
  // State
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState<boolean>(false);
  const [hasModalOpen, setHasModalOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<Message[]>([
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
  const [inputValue, setInputValue] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [typingText, setTypingText] = useState<string>('');
  const [isUserTyping, setIsUserTyping] = useState<boolean>(false);
  const [emailForm, setEmailForm] = useState({
    clientEmail: '',
    subject: 'Portfolio Inquiry',
    message: "Hi Hassan,\n\nI'm interested in your services...",
  });
  const [isSendingEmail, setIsSendingEmail] = useState<boolean>(false);

  // Typewriter ref for stopping animation
  const typewriterRef = useRef<any>(null);

  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatbotWindowRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Constants
  const WHATSAPP_PHONE = "923349878525";
  const EMAILJS_PUBLIC_KEY = "FY_OotUce1A8cX5ZG";
  const EMAILJS_SERVICE_ID = "service_8deos6v";
  const EMAILJS_TEMPLATE_ID = "template_qet9f3d";

  // Knowledge base
  const knowledgeBase = {
    greetings: [
      "Hello! 👋 How can I help you today?",
      "Hi there! What would you like to know?",
      "Hey! I'm here to help. What can I do for you?",
      "Greetings! How may I assist you?",
      "Hi! Feel free to ask about services, portfolio, or contact info!"
    ],
    thanks: [
      "You're welcome! 😊 Is there anything else I can help you with?",
      "My pleasure! Let me know if you have other questions.",
      "Happy to help! What else would you like to know?",
      "Glad I could assist! Feel free to ask more questions."
    ],
    goodbye: [
      "Goodbye! 👋 Feel free to reach out anytime!",
      "See you later! Don't hesitate to contact Hassan for your projects.",
      "Take care! Hassan is always available for your web development needs.",
      "Bye! Have a great day and remember Hassan for your next project!"
    ],
    how_are_you: [
      "I'm doing great, thanks for asking! 😊 Ready to help you with information about Hassan's services.",
      "I'm functioning perfectly! How can I assist you with Hassan's portfolio or services?",
      "All systems working! What would you like to know about Hassan's web development expertise?"
    ],
    small_talk: [
      "That's interesting! While I'm focused on helping with Hassan's services, portfolio, and contact information, I'd be happy to assist you with those topics. What would you like to know?",
      "I appreciate the conversation! I'm here to help with information about Hassan's web development services, projects, and how to contact him. What can I help you with?",
      "Great chat! I'm specifically designed to help with Hassan's professional information. Would you like to know about his services, see his portfolio, or get contact details?"
    ],
    who_is_hassan: [
      "Hassan Rashid is a passionate Frontend Web Developer specializing in creating modern, responsive web applications. He transforms ideas into beautiful, functional digital experiences using cutting-edge technologies like React, Next.js, and modern JavaScript.\n\nHis focus is on delivering high-quality, user-centric solutions that help businesses succeed online. Would you like to see his portfolio or know more about his services?",
      "Hassan Rashid is a skilled Frontend Developer with expertise in building modern web applications. He specializes in React, Next.js, and creating exceptional user experiences. His work combines technical excellence with creative design to deliver solutions that exceed client expectations.\n\nInterested in viewing his projects or learning about his services?",
      "Hassan Rashid is a dedicated Frontend Web Developer who crafts innovative digital solutions. With expertise in modern web technologies and a keen eye for design, he helps businesses establish strong online presence through custom web applications.\n\nWould you like to explore his portfolio or discuss how he can help with your project?"
    ],
    what_does_hassan_do: [
      "Hassan specializes in Frontend Web Development, creating modern and interactive web applications. His core services include:\n\n• Custom Web Application Development\n• React & Next.js Solutions\n• Responsive UI/UX Design\n• E-commerce Platforms\n• Progressive Web Apps\n• Website Optimization\n\nHe turns complex requirements into elegant, user-friendly solutions. Need help with a specific project?",
      "Hassan is a Frontend Developer who builds modern web experiences. He works with clients to create:\n\n• Dynamic Web Applications\n• Interactive User Interfaces\n• Mobile-Responsive Designs\n• Performance-Optimized Solutions\n• Custom Component Libraries\n\nHis goal is to deliver exceptional digital experiences that drive business results. What type of project are you working on?",
      "Hassan creates professional web applications as a Frontend Developer. His expertise covers:\n\n• Modern JavaScript Development\n• React & Next.js Applications\n• UI/UX Implementation\n• API Integration\n• Website Performance\n• Cross-Browser Compatibility\n\nHe helps businesses establish strong online presence through custom web solutions. How can he help with your project?"
    ],
    inappropriate: [
      "I'm here to help with professional inquiries about Hassan's web development services, portfolio, and contact information. Let's keep our conversation respectful and focused on how Hassan can assist with your web development needs.\n\nWhat would you like to know about his services or projects?",
      "I appreciate your interest in connecting! I'm designed to assist with professional questions about Hassan's web development work. Let's maintain a respectful conversation and focus on how I can help you with information about his services, portfolio, or contact details.\n\nWhat specific aspect of Hassan's work would you like to explore?",
      "I'm here to provide professional assistance with Hassan's web development services. Let's keep our conversation constructive and respectful. I'd be happy to help you learn about his expertise, view his portfolio, or discuss how he can assist with your web development projects.\n\nWhat would you like to know?"
    ],
    abusive: [
      "I understand you may have concerns, but I'm here to provide professional assistance. I'm designed to help with information about Hassan's web development services, portfolio, and contact information. Let's maintain a respectful conversation.\n\nIf you have specific questions about Hassan's work or services, I'm happy to help answer them professionally.",
      "I'm committed to maintaining a professional and respectful conversation. I'm here to assist with legitimate inquiries about Hassan's web development services and portfolio. If you have genuine questions about his work or need help with a project, I'm ready to assist.\n\nHow can I help you with information about Hassan's services?",
      "I'm here to provide professional assistance about Hassan's web development work. While I understand you may have questions, I'm designed to maintain respectful, professional conversations focused on his services, portfolio, and contact information.\n\nIf you have legitimate questions about Hassan's expertise or projects, I'm happy to help."
    ],
    services: {
      keywords: ["service", "skill", "technology", "tech", "what can you do", "expertise", "specialize"],
      response: "Hassan specializes in Frontend Development with expertise in:\n\n• React & Next.js\n• JavaScript (ES6+)\n• HTML5 & CSS3\n• UI/UX Design\n• Responsive Web Design\n• Modern Web Applications\n\nWould you like to know more about any specific technology?"
    },
    availability: {
      keywords: ["available", "hire", "freelance", "project", "work", "collaborate", "when"],
      response: "Hassan is available for freelance projects and collaborations! 🚀\n\nHe typically responds within 24-48 hours. For urgent inquiries, you can contact him directly via:\n\n• Email: hassanrashid0018@gmail.com\n• WhatsApp: +92-334-9878525\n\nWould you like to discuss a project?"
    },
    portfolio: {
      keywords: ["project", "portfolio", "work", "example", "showcase", "what have you built"],
      response: "Hassan has worked on various projects including:\n\n• DevStitch - Web Development Agency\n• Jokester - Live Comedy Platform\n• Docmed - Medical Appointment Booking\n• SocialConnect - Professional Networking\n\nCheck out the Projects page to see detailed case studies! Would you like to know more about any specific project?"
    },
    contact: {
      keywords: ["contact", "email", "phone", "reach", "get in touch", "how to contact"],
      response: "You can reach Hassan through:\n\n📧 Email: hassanrashid0018@gmail.com\n📱 Phone: +92-334-9878525\n💬 WhatsApp: Click the green button below!\n\nHe usually responds within 24-48 hours. For faster response, use WhatsApp! 😊"
    },
    default: "I'm not sure I understand. Could you rephrase that? You can ask me about:\n\n• Services & Skills\n• Availability\n• Portfolio Projects\n• Contact Information\n\nOr feel free to contact Hassan directly via WhatsApp for more specific questions!"
  };

  // Quick buttons
  const quickButtons: QuickButton[] = [
    { text: 'Services & Skills', action: 'services' },
    { text: 'Availability', action: 'availability' },
    { text: 'Portfolio Projects', action: 'portfolio' },
    { text: 'Contact Information', action: 'contact' },
  ];

  // Scroll to bottom of messages
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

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
    else if (message.match(/^(who is hassan|who\'s hassan|tell me about hassan|what is hassan)/)) {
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
    else if (message.match(/^(how are you|how are you doing|how\'s it going|what\'s up)/)) {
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
  }, [messages.length]);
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
          setIsOpen(false);
        }, 2000);
        break;
    }
  }, [addMessage, handleUserMessage]);

  // Handle quick button click
  const handleQuickButton = useCallback((action: string) => {
    const actionMessages: { [key: string]: string } = {
      'services': 'What services do you offer',
      'availability': 'Are you available for projects',
      'portfolio': 'Show me your portfolio projects',
      'contact': 'How can I contact you'
    };

    if (actionMessages[action]) {
      handleUserMessage(actionMessages[action]);
    }
  }, [handleUserMessage]);

  // Handle form submit
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSendingEmail(true);

    try {
      // Initialize EmailJS
      emailjs.init(EMAILJS_PUBLIC_KEY);

      // Send email
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        to_email: 'hassanrashid0018@gmail.com',
        from_email: emailForm.clientEmail,
        subject: emailForm.subject,
        message: emailForm.message,
        reply_to: emailForm.clientEmail,
        time: new Date().toLocaleString(),
        name: emailForm.clientEmail.split('@')[0]
      });

      // Success
      setIsEmailModalOpen(false);
      addMessage('✅ Email sent successfully! Hassan will get back to you soon.', false, 'email-success');
      
      // Reset form
      setEmailForm({
        clientEmail: '',
        subject: 'Portfolio Inquiry',
        message: "Hi Hassan,\n\nI'm interested in your services..."
      });
    } catch (error) {
      alert('Failed to send email. Please try WhatsApp instead.');
    } finally {
      setIsSendingEmail(false);
    }
  };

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
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, [isOpen, isEmailModalOpen]);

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

  return (
    <>
      {/* Chatbot Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 ${hasModalOpen ? '' : 'z-50'} w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 
          shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center 
          ${isOpen ? 'scale-90 rotate-90' : 'scale-100 rotate-0'}`}
        style={{ transform: "translate3d(0,0,0)" }}
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </button>

      {/* Chatbot Window */}
      <div
        ref={chatbotWindowRef}
        className={`fixed bottom-24 right-4 md:right-6 w-80 md:w-96 h-[500px] md:h-[550px] bg-background rounded-2xl shadow-2xl 
          transition-all duration-300 transform ${isOpen ? 'translate-x-0 opacity-100' : 'translate-x-32 opacity-0 pointer-events-none'} 
          flex flex-col ${hasModalOpen ? '' : 'z-50'} border border-gray-200`}
        style={{ transform: "translate3d(0,0,0)", backfaceVisibility: "hidden" }}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white/95 p-1.5 ring-2 ring-white/40">
                <img
                  src={NAV_LOGO_SRC}
                  alt=""
                  width={40}
                  height={40}
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="font-semibold">Hassan's Assistant</div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <p className="text-sm text-white/80">Online</p>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Close chat"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Messages Container */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`mb-4 flex gap-2 ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!message.isUser && (
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-sm ring-2 ring-violet-200">
                  <img
                    src={NAV_LOGO_SRC}
                    alt=""
                    width={28}
                    height={28}
                    className="h-full w-full object-contain"
                  />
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
                    {getActionButtons(message.responseType).map((button, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleActionButton(button.action)}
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
          ))}
          {/* Typing Indicator */}
          {isTyping && (
            <div className="mb-4 flex justify-start gap-2">
              <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white p-0.5 shadow-sm ring-2 ring-violet-200">
                <img
                  src={NAV_LOGO_SRC}
                  alt=""
                  width={28}
                  height={28}
                  className="h-full w-full object-contain"
                />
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
                        deleteSpeed: 30,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4">
          {/* Quick Suggestions */}
          <div className="mb-3">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              {getDynamicQuickButtons().map((btn, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickButton(btn.action)}
                  className={`flex-shrink-0 text-sm py-2 px-3 rounded-lg transition-colors duration-200 whitespace-nowrap ${
                    btn.isWhatsApp 
                      ? 'bg-green-50 hover:bg-green-100 text-green-700 border border-green-200' 
                      : 'bg-blue-50 hover:bg-blue-100 text-blue-700'
                  }`}
                >
                  {btn.text}
                </button>
              ))}
            </div>
          </div>
          <div className="flex space-x-2">
            <div className="flex-1">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (e.target.value.length > 0) {
                    setIsUserTyping(true);
                  } else {
                    setIsUserTyping(false);
                  }
                }}
                onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleUserMessage(inputValue)}
                placeholder={isUserTyping ? "You're typing..." : "Type your message..."}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 ${isUserTyping ? 'border-blue-500 bg-blue-100 shadow-sm shadow-blue-200' : 'border-gray-300'}`}
                aria-label="Send message"
              />
            </div>
            <button
              type="button"
              onClick={() => handleUserMessage(inputValue)}
              disabled={!inputValue.trim()}
              className="flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
              aria-label="Send message"
            >
              <ArrowRight className="h-5 w-5" strokeWidth={2.25} aria-hidden />
            </button>
          </div>
        </div>
      </div>
      {isEmailModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            {/* Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Send Email to Hassan</h2>
                <button
                  onClick={() => setIsEmailModalOpen(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  aria-label="Close email form"
                >
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleEmailSubmit} className="p-6">
              <div className="space-y-4">
                <div>
                  <label htmlFor="client-email" className="block text-sm font-medium text-gray-700 mb-1">
                    Your Email *
                  </label>
                  <input
                    type="email"
                    id="client-email"
                    required
                    value={emailForm.clientEmail}
                    onChange={(e) => setEmailForm({ ...emailForm, clientEmail: e.target.value })}
                    placeholder="your.email@example.com"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="email-subject" className="block text-sm font-medium text-gray-700 mb-1">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="email-subject"
                    required
                    value={emailForm.subject}
                    onChange={(e) => setEmailForm({ ...emailForm, subject: e.target.value })}
                    placeholder="Portfolio Inquiry"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="email-message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message *
                  </label>
                  <textarea
                    id="email-message"
                    required
                    rows={5}
                    value={emailForm.message}
                    onChange={(e) => setEmailForm({ ...emailForm, message: e.target.value })}
                    placeholder="Hi Hassan,\n\nI'm interested in your services..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSendingEmail}
                className="w-full mt-6 py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl 
                  hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 
                  flex items-center justify-center space-x-2"
              >
                {isSendingEmail ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                        d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <span>Send Email</span>
                  </>
                )}
              </button>

              <div className="mt-4 text-center">
                <button
                  type="button"
                  onClick={() => window.open(`https://wa.me/${WHATSAPP_PHONE}`, '_blank')}
                  className="text-sm text-green-600 hover:text-green-700 transition-colors flex items-center justify-center space-x-1 mx-auto"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.825 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488" />
                  </svg>
                  <span>Prefer WhatsApp? Chat directly</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
});

Chatbot.displayName = 'Chatbot';

export default Chatbot;