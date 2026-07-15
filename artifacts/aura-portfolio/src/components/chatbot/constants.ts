export const NAV_LOGO_SRC = '/Assets/projectImage/weblogo.png';
export const WHATSAPP_PHONE = "923349878525";

// Brevo (Sendinblue) email service constants
export const BREVO_API_KEY = "YOUR_BREVO_API_KEY"; // Replace with actual API key
export const BREVO_SENDER_EMAIL = "hassanrashid0018@gmail.com";
export const BREVO_SENDER_NAME = "Hassan Rashid";
export const BREVO_EMAIL_TEMPLATE = 1; // Template ID from Brevo

export const PLACEHOLDER_PREFIX = 'Ask: ';

export const placeholderSuggestions = [
  "What services do you offer?",
  "Are you available for projects?",
  "Show me your portfolio",
  "How can I contact you?",
  "What technologies do you use?",
  "Do you work on freelance projects?",
  "What's your experience level?",
  "Can you help with my project?"
];

export const quickButtons = [
  { text: 'Services & Skills', action: 'services' },
  { text: 'Availability', action: 'availability' },
  { text: 'Portfolio Projects', action: 'portfolio' },
  { text: 'Contact Information', action: 'contact' },
];

export const knowledgeBase = {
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
    "That's a great question. I can best help with Hassan's services, project scope, portfolio details, timelines, and contact options. Tell me what you're planning and I will guide you professionally.",
    "Happy to help. I focus on Hassan's web development work, pricing direction, availability, and delivery process. Share your requirement and I will suggest the best next step.",
    "I can support general project questions in a professional way and then route you to the right portfolio details, services, or contact path. What do you need help with?"
  ],
  ethical_boundary: [
    "I can help with professional and ethical guidance, but I can't assist with harmful, illegal, or abusive requests. If your goal is a legitimate project, I can help you with services, scope, timeline, and contact options.",
    "I’m here to keep this conversation safe and professional. I can’t support harmful or unlawful instructions, but I can absolutely help with valid web project planning and next steps.",
    "I can’t provide support for unsafe or illegal activity. If you want help with a real project requirement, portfolio guidance, or collaboration details, I’m ready to assist."
  ],
  specialist_topics: [
    "I can give general guidance, but for medical, legal, or financial decisions you should consult a licensed professional. For web work, I can help with project scope, technologies, timeline, and execution.",
    "For sensitive topics like legal, medical, or investment advice, please consult a qualified expert. I can still help you professionally with web development planning and implementation options.",
    "I can provide high-level information, but not professional legal/medical/financial advice. If your need is project-related, I can guide you through services, deliverables, and next steps."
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
  pricing: {
    keywords: ["price", "pricing", "cost", "budget", "quote", "rate", "charges"],
    response: "Pricing depends on project scope, timeline, and complexity. Hassan shares clear estimates after understanding requirements.\n\nTypical process:\n\n• Quick requirement discussion\n• Scope and timeline alignment\n• Transparent quote with deliverables\n\nIf you share your project idea, I can help you prepare details before contacting him."
  },
  timeline: {
    keywords: ["timeline", "deadline", "how long", "duration", "delivery", "eta"],
    response: "Project timeline depends on scope and features. A typical process is:\n\n• Discovery and planning: 1-3 days\n• UI implementation: 3-10 days\n• Integrations and testing: 2-7 days\n• Final polish and delivery: 1-2 days\n\nFor an accurate timeline, share your requirements and expected launch date."
  },
  tech_stack: {
    keywords: ["tech stack", "stack", "technology", "framework", "react", "next", "javascript", "typescript"],
    response: "Hassan primarily works with modern frontend technologies:\n\n• React and Next.js\n• JavaScript / TypeScript\n• Tailwind CSS and modern UI systems\n• API integrations and performance optimization\n\nIf you share your existing stack, I can suggest the best-fit approach."
  },
  case_studies: {
    keywords: ["case study", "case studies", "examples", "show me work", "past work", "project details"],
    response: "Here are highlighted project categories Hassan has delivered:\n\n• Agency and business websites\n• Platform-style web applications\n• Appointment and workflow systems\n• Interactive UI-heavy products\n\nYou can open the Projects section for full details, or tell me your industry and I will point to the most relevant examples."
  },
  default: "I'm not sure I understand. Could you rephrase that? You can ask me about:\n\n• Services & Skills\n• Availability\n• Portfolio Projects\n• Contact Information\n\nOr feel free to contact Hassan directly via WhatsApp for more specific questions!"
};
