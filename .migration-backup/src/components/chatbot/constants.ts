export const NAV_LOGO_SRC = '/Assets/projectImage/weblogo.png';
export const WHATSAPP_PHONE = "923349878525";

// Brevo (Sendinblue) email service constants
export const BREVO_API_KEY = "YOUR_BREVO_API_KEY"; // Replace with actual API key
export const BREVO_SENDER_EMAIL = "hassanrashid0018@gmail.com";
export const BREVO_SENDER_NAME = "Hassan Rashid";
export const BREVO_EMAIL_TEMPLATE = 1; // Template ID from Brevo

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
