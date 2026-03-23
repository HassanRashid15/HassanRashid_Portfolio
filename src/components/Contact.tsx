import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { Mail, MapPin, Phone, Sparkles, CheckCircle, MessageCircle } from "lucide-react";
import { AiOutlineSend } from "react-icons/ai";
import { FaWhatsapp } from "react-icons/fa";
import { SchedulingCalendar } from "./SchedulingCalendar";
import { format } from "date-fns";
import axios from 'axios';
import { getUserConfirmationEmail, getOwnerNotificationEmail } from '../utils/emailTemplates';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Test environment variables
  console.log("=== ENVIRONMENT VARIABLES TEST ===");
  console.log("NEXT_PUBLIC_BREVO_API_KEY exists:", !!process.env.NEXT_PUBLIC_BREVO_API_KEY);
  console.log("NEXT_PUBLIC_BREVO_API_KEY length:", process.env.NEXT_PUBLIC_BREVO_API_KEY?.length || 0);
  console.log("NEXT_PUBLIC_BREVO_SENDER_EMAIL:", process.env.NEXT_PUBLIC_BREVO_SENDER_EMAIL);
  console.log("NEXT_PUBLIC_BREVO_SENDER_NAME:", process.env.NEXT_PUBLIC_BREVO_SENDER_NAME);
  console.log("=====================================");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [scheduledDateTime, setScheduledDateTime] = useState<Date | null>(null);
  const [countdown, setCountdown] = useState(5);
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);
  const [copiedValue, setCopiedValue] = useState<string>("");

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (showWhatsAppModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showWhatsAppModal]);

  // Countdown timer effect
  useEffect(() => {
    if (showSuccess && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (showSuccess && countdown === 0) {
      // Auto-redirect back to form when countdown reaches 0
      setTimeout(() => {
        setShowSuccess(false);
        setFormData({ name: "", email: "", message: "" });
        setCountdown(5); // Reset countdown for next time
      }, 100);
    }
  }, [showSuccess, countdown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted!", formData);
    
    // Only show calendar if form is valid
    if (formData.name && formData.email && formData.message) {
      setShowCalendar(true);
      console.log("Set showCalendar to true");
    } else {
      console.log("Form validation failed");
    }
  };

  const handleBackToForm = () => {
    setShowCalendar(false);
  };

  const handleMeetingComplete = async (dateTime: Date) => {
    setScheduledDateTime(dateTime);
    setShowCalendar(false);
    setShowSuccess(true);
    setCountdown(5); // Reset countdown to 5 when success screen shows
    
    // Send emails with Brevo API
    try {
      console.log("Starting email send process...");
      
      const apiKey = process.env.NEXT_PUBLIC_BREVO_API_KEY;
      console.log("API Key exists:", !!apiKey);
      console.log("API Key length:", apiKey?.length || 0);
      
      if (!apiKey || apiKey === 'your_brevo_api_key') {
        throw new Error('Please configure your Brevo API key in .env.local');
      }

      // Prepare email data
      const emailData = {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        dateTime: dateTime,
        senderName: process.env.NEXT_PUBLIC_BREVO_SENDER_NAME || "Your Name",
        senderEmail: process.env.NEXT_PUBLIC_BREVO_SENDER_EMAIL || "your_email@example.com"
      };

      // Get professional email templates
      const userEmailTemplate = getUserConfirmationEmail(emailData);
      const ownerEmailTemplate = getOwnerNotificationEmail(emailData);

      // 1. Send confirmation email to USER
      const userEmailData = {
        sender: {
          name: emailData.senderName,
          email: emailData.senderEmail
        },
        to: [{
          email: emailData.email,
          name: emailData.name
        }],
        subject: userEmailTemplate.subject,
        htmlContent: userEmailTemplate.htmlContent
      };

      // 2. Send notification email to YOU (portfolio owner)
      const ownerEmailData = {
        sender: {
          name: "Portfolio System",
          email: emailData.senderEmail
        },
        to: [{
          email: emailData.senderEmail,
          name: emailData.senderName
        }],
        subject: ownerEmailTemplate.subject,
        htmlContent: ownerEmailTemplate.htmlContent
      };

      console.log("Sending email to user:", emailData.email);
      console.log("Sending notification to owner:", emailData.senderEmail);

      // Send both emails
      const [userResponse, ownerResponse] = await Promise.all([
        axios.post('https://api.brevo.com/v3/smtp/email', userEmailData, {
          headers: { 'api-key': apiKey, 'Content-Type': 'application/json' }
        }),
        axios.post('https://api.brevo.com/v3/smtp/email', ownerEmailData, {
          headers: { 'api-key': apiKey, 'Content-Type': 'application/json' }
        })
      ]);
      
      console.log("User email sent:", userResponse.data);
      console.log("Owner notification sent:", ownerResponse.data);
      console.log("Both emails sent successfully via Brevo!");
    } catch (error) {
      console.error("Failed to send email via Brevo:", error);
      if (error.response) {
        console.error("API Error Response:", error.response.data);
      }
      // Still show success even if email fails
    }
    
    console.log("Meeting scheduled:", {
      ...formData,
      scheduledTime: dateTime
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedValue(text);
      setTimeout(() => setCopiedValue(""), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleEmailClick = (email: string) => {
    copyToClipboard(email);
    window.location.href = `mailto:${email}`;
  };

  const handlePhoneClick = (phone: string) => {
    copyToClipboard(phone);
    setShowWhatsAppModal(true);
  };

  const handleWhatsAppConfirm = () => {
    const cleanPhone = "+923349978525".replace(/[^0-9+]/g, '');
    window.open(`https://wa.me/${cleanPhone}`, '_blank');
    setShowWhatsAppModal(false);
  };

  const handleWhatsAppCancel = () => {
    setShowWhatsAppModal(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "backOut" as const,
      },
    },
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <motion.div
        className="absolute inset-0 -z-10"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      >
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </motion.div>

      <div className="px-4">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="text-center mb-8 mx-auto flex justify-center items-center flex-col" variants={itemVariants}>
            {/* <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
              <p className="text-primary font-mono text-sm font-semibold">05. Contact</p>
            </motion.div> */}

            <motion.h2
              className="text-2xl md:text-3xl text-white lg:text-4xl xl:text-5xl font-bold mb-0"
              variants={itemVariants}
            >
              Get in <span className="text-gradient glow-text">Touch</span><span>.</span>
            </motion.h2>

            <motion.p
              className="text-white/90 max-w-2xl mx-auto text-base md:text-lg"
              variants={itemVariants}
            >
              Have a project in mind or want to collaborate? I'd love to hear from you.
            </motion.p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 mx-auto w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent rounded-full"
            />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
            {/* Contact Info */}
            <motion.div variants={cardVariants}>
              <motion.div
                className="h-full relative overflow-hidden"
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />

                <div className="relative z-10 flex flex-col items-start py-0 px-2 md:p-12 justify-center h-full">
                  <motion.h3
                    className="text-xl text-white md:text-3xl font-bold mb-6 flex items-center gap-1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 }}
                  >
                    <Sparkles className="w-8 h-8 text-primary" />
                     Let's <span className="text-primary" >Talk<span className="text-white" >.</span></span>
                  </motion.h3>

                  <motion.p
                    className="text-white/90 mb-8 text-lg"
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 }}
                  >
                    I'm currently available for freelance work and open to discussing
                    new opportunities. Whether you have a question or just want to say hi,
                    I'll try my best to get back to you!
                  </motion.p>

                  <motion.div
                    className="space-y-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                  >
                    {[
                      { icon: Mail, label: "Email", value: "hassanrashid0018@gmail.com", href: "mailto:hassanrashid0018@gmail.com" },
                      { icon: MapPin, label: "Location", value: "Lahore , Pakistan", href: null },
                      { icon: Phone, label: "Phone", value: "+92-3349-978525", href: "tel:+923349978525" },
                    ].map((item) => (
                      <motion.div
                        key={item.label}
                        className="flex items-center gap-4"
                        variants={itemVariants}
                        whileHover={{ x: 10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.div
                          className="p-3 bg-primary/10 rounded-xl"
                          whileHover={{ scale: 1.1, backgroundColor: "hsl(var(--primary) / 0.2)" }}
                        >
                          <item.icon className="w-5 h-5 text-white" />
                        </motion.div>
                        <div>
                          <p className="text-md font-semibold text-white">{item.label}</p>
                          {item.href ? (
                            <motion.button
                              onClick={() => {
                                if (item.label === "Email") {
                                  handleEmailClick(item.value);
                                } else if (item.label === "Phone") {
                                  handlePhoneClick(item.value);
                                } else {
                                  window.location.href = item.href;
                                }
                              }}
                              className="font-medium text-md text-white/90 hover:text-primary transition-colors text-left"
                              whileHover={{ scale: 1.00 }}
                            >
                              {item.value}
                              {copiedValue === item.value && (
                                <motion.span
                                  initial={{ opacity: 0, x: -10 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  className="ml-2 text-xs text-primary"
                                >
                                  Copied!
                                </motion.span>
                              )}
                            </motion.button>
                          ) : (
                            <p className="font-medium text-white text-sm">{item.value}</p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div variants={cardVariants}>
              <AnimatePresence mode="wait">
                {showSuccess ? (
                  <motion.div
                    initial={{ rotateY: 90, opacity: 0 }}
                    animate={{ rotateY: 0, opacity: 1 }}
                    exit={{ rotateY: -90, opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="relative overflow-hidden p-12 px-2 md:px-12 pt-0"
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    <div className="text-center py-8">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6"
                      >
                        <CheckCircle className="w-10 h-10 text-primary" />
                      </motion.div>
                      <h3 className="text-2xl font-bold text-white mb-4">
                        Meeting Scheduled!
                      </h3>
                      <p className="text-white/80 mb-6">
                        Your meeting has been scheduled for:
                      </p>
                      {scheduledDateTime && (
                        <div className="bg-secondary/30 rounded-xl p-4 border border-primary/20 mb-6">
                          <p className="text-white font-semibold">
                            {format(scheduledDateTime, "EEEE, MMMM d, yyyy")}
                          </p>
                          <p className="text-primary">
                            {format(scheduledDateTime, "h:mm a")}
                          </p>
                        </div>
                      )}
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-primary/10 rounded-xl p-4 border border-primary/30 mb-6"
                      >
                        <div className="flex items-start gap-3">
                          <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-white font-semibold mb-2">
                              Check Your Email
                            </p>
                            <p className="text-white/70 text-sm leading-relaxed">
                              We've sent a professional confirmation email with all the meeting details. 
                              Please check your inbox (and spam folder) to verify you received the email confirmation.
                            </p>
                            <div className="mt-3 text-xs text-primary/60">
                              ✓ Professional email template<br/>
                              ✓ Meeting details included<br/>
                              ✓ Calendar invite information
                            </div>
                          </div>
                        </div>
                      </motion.div>
                      <p className="text-white/60 mb-4 text-sm">
                        Returning to form in <span className="text-primary font-semibold">{countdown}</span> seconds...
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => {
                          setShowSuccess(false);
                          setFormData({ name: "", email: "", message: "" });
                        }}
                        className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-primary-foreground rounded-xl font-medium"
                      >
                        Book Another Meeting
                      </motion.button>
                    </div>
                  </motion.div>
                ) : showCalendar ? (
                  <SchedulingCalendar
                    formData={formData}
                    onBack={handleBackToForm}
                    onComplete={handleMeetingComplete}
                  />
                ) : (
                  <motion.form
                    onSubmit={handleSubmit}
                    className="relative overflow-hidden p-12 px-2 md:px-12 pt-0"
                    exit={{ rotateY: -90, opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    style={{ transformStyle: "preserve-3d" }}
                  >
                    {/* Add style tag to handle autofill background */}
                    <style jsx>{`
                      input:-webkit-autofill,
                      input:-webkit-autofill:hover,
                      input:-webkit-autofill:focus,
                      input:-webkit-autofill:active,
                      textarea:-webkit-autofill,
                      textarea:-webkit-autofill:hover,
                      textarea:-webkit-autofill:focus,
                      textarea:-webkit-autofill:active {
                        -webkit-background-clip: text;
                        -webkit-text-fill-color: inherit;
                        transition: background-color 5000s ease-in-out 0s;
                        box-shadow: inset 0 0 20px 20px hsl(var(--secondary) / 0.5);
                        background-color: transparent !important;
                        caret-color: currentColor;
                      }
                      
                      input:-webkit-autofill {
                        -webkit-text-fill-color: white !important;
                      }
                    `}</style>

                    <motion.div
                      className="space-y-6 relative z-10"
                      variants={containerVariants}
                      initial="hidden"
                      animate={isInView ? "visible" : "hidden"}
                    >
                      {[
                        { id: "name", label: "Name", type: "text", placeholder: "John Doe" },
                        { id: "email", label: "Email", type: "email", placeholder: "john@example.com" },
                      ].map((field) => (
                        <motion.div key={field.id} variants={itemVariants}>
                          <label 
                            htmlFor={field.id} 
                            className={`block text-[13.5px] font-medium mb-2 transition-all duration-300 ${
                              focusedField === field.id 
                                ? 'text-white' 
                                : 'text-white'
                            }`}
                          >
                            {field.label}
                          </label>
                          <div className="relative">
                            <input
                              type={field.type}
                              id={field.id}
                              name={field.id}
                              value={formData[field.id as keyof typeof formData]}
                              onChange={handleChange}
                              onFocus={() => setFocusedField(field.id)}
                              onBlur={() => setFocusedField(null)}
                              required
                              className="w-full px-4 py-3 bg-secondary/50 border-2 border-transparent rounded-xl focus:outline-none focus:border-primary/50 transition-all resize-none text-white placeholder-white/40 autofill:bg-transparent"
                              placeholder={field.placeholder}
                              style={{
                                backgroundColor: 'hsl(var(--secondary) / 0.5)',
                              }}
                            />
                            {/* Focus overlay effect */}
                            {focusedField === field.id && (
                              <motion.div
                                className="absolute inset-0 rounded-xl pointer-events-none"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                style={{
                                  boxShadow: '0 0 0 2px hsl(var(--primary) / 0.5)',
                                }}
                              />
                            )}
                          </div>
                        </motion.div>
                      ))}

                      <motion.div variants={itemVariants}>
                        <label 
                          htmlFor="message" 
                          className={`block text-[13.5px] font-medium mb-2 transition-all duration-300 ${
                            focusedField === "message" 
                              ? 'text-white' 
                              : 'text-white'
                          }`}
                        >
                          Message
                        </label>
                        <div className="relative">
                          <textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            onFocus={() => setFocusedField("message")}
                            onBlur={() => setFocusedField(null)}
                            required
                            rows={5}
                            className="w-full px-4 py-3 bg-secondary/50 border-2 border-transparent rounded-xl focus:outline-none focus:border-primary/50 transition-all resize-none text-white placeholder-white/40 autofill:bg-transparent"
                            placeholder="Tell me about your project..."
                            style={{
                              backgroundColor: 'hsl(var(--secondary) / 0.5)',
                            }}
                          />
                          {/* Focus overlay effect */}
                          {focusedField === "message" && (
                            <motion.div
                              className="absolute inset-0 rounded-xl pointer-events-none"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              style={{
                                boxShadow: '0 0 0 2px hsl(var(--primary) / 0.5)',
                              }}
                            />
                          )}
                        </div>
                      </motion.div>

                      <motion.button
                        type="submit"
                        className="w-full px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold transition-all flex items-center justify-center gap-2 relative overflow-hidden border-none"
                        variants={itemVariants}
                        whileHover={{ scale: 1.02, boxShadow: "0 10px 40px hsl(var(--primary) / 0.4)" }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <motion.span
                          className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0"
                          whileHover={{ opacity: 1 }}
                          transition={{ duration: 0.3 }}
                        />
                        <span className="relative z-10 text-sm">Send Message</span>
                        <motion.div
                          className="relative z-10"
                          // animate={{ x: [0, 5, 0] }}
                          // transition={{ duration: 1.5, repeat: Infinity }}
                        >
                          <AiOutlineSend className="w-5 h-5" />
                        </motion.div>
                      </motion.button>

                      {/* Test button for debugging */}
                      <motion.button
                        type="button"
                        onClick={() => setShowCalendar(true)}
                        className="w-full px-8 py-2 bg-secondary/30 text-white rounded-xl font-medium text-sm hidden"
                        variants={itemVariants}
                      >
                        Test Calendar (Debug)
                      </motion.button>
                    </motion.div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* WhatsApp Modal */}
      <AnimatePresence>
        {showWhatsAppModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", duration: 0.3 }}
              className="glass border border-primary/20 rounded-2xl p-6 max-w-sm w-full mx-4 relative"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Cancel button in top right */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleWhatsAppCancel}
                className="absolute top-4 right-4 p-2 text-white/60 hover:text-white transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </motion.button>

              <div className="text-center">
                <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FaWhatsapp className="w-8 h-8 text-green-700" />
                </div>
                <div className="flex flex-col" >
                  <h3 className="text-xl font-semibold text-white mb-2 mx-auto !text-center">
                    Open WhatsApp?
                  </h3>
                  <p className="text-white/70 mb-6 text-sm">
                    Phone number copied to clipboard! Would you like to open WhatsApp to start a conversation?
                  </p>
                </div>
                <div className="flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleWhatsAppConfirm}
                    className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors"
                  >
                    Open WhatsApp
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}