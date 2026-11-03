'use client';

import '@/styles/calypso-button.css';
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Mail, MapPin, Phone, Sparkles, CheckCircle, MessageCircle, Send, MessageSquare } from "lucide-react";
import { SchedulingCalendar } from "./SchedulingCalendar";
import { format } from "date-fns";
import { ScrollFloatText } from "@/components/ScrollFloatText";
import { PUBLIC_CONTACT_EMAIL } from "@/lib/public-contact";

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "-100px" });

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    hp_field: "", // honeypot — must stay empty (avoid "website"/"url" names — browsers autofill those)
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
        setFormData({ name: "", email: "", message: "", hp_field: "" });
        setCountdown(5); // Reset countdown for next time
      }, 100);
      return undefined;
    }
    return undefined;
  }, [showSuccess, countdown]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot tripped — pretend success path without opening calendar spam
    if (formData.hp_field.trim()) {
      setShowSuccess(true);
      setCountdown(5);
      return;
    }

    // Only show calendar if form is valid
    if (formData.name && formData.email && formData.message) {
      setShowCalendar(true);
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
    
    // Send emails via server-side API endpoint
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          dateTime: dateTime.toISOString(),
          hp_field: formData.hp_field,
        }),
      });

      const raw = await response.text();
      let result: { error?: string; success?: boolean } = {};
      try {
        result = raw ? JSON.parse(raw) : {};
      } catch {
        console.warn(
          response.ok
            ? "Invalid response from email service"
            : `Email service unavailable (${response.status})`,
        );
        return;
      }

      if (!response.ok) {
        console.warn(
          "Email dispatch failed:",
          result.error || `HTTP ${response.status}`,
        );
      }
    } catch (error) {
      console.warn("Error dispatching email via server-side handler:", error);
      // Fallback: Still show success modal to visitor even if email fails
    }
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
          <motion.div className="mb-8 mx-auto flex flex-col max-w-7xl mx-auto" variants={itemVariants}>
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
              className="text-2xl md:text-3xl text-white lg:text-4xl xl:text-5xl font-bold mb-4 md:mb-6 flex flex-wrap gap-x-2 text-balance"
              variants={itemVariants}
            >
              <ScrollFloatText
                segments={[
                  { text: "Get in" },
                  { text: "Touch", className: "text-gradient" },
                  { text: ".", className: "text-white" },
                ]}
              />
            </motion.h2>

            <p className="text-white/90 text-base md:text-lg">
              <ScrollReveal delay={0.2}>
                Have a project in mind or want to collaborate? I'd love to hear from you.
              </ScrollReveal>
            </p>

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
                  className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 rounded-tl-3xl"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />

                <div className="relative z-10 flex flex-col items-start py-0 px-2 md:p-12 justify-center h-full">
                  <motion.h3
                    className="text-xl text-white md:text-3xl font-bold mb-6 flex flex-wrap items-center gap-x-2 gap-y-1"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 }}
                  >
                    <Sparkles className="w-8 h-8 text-primary shrink-0" />
                    <ScrollFloatText
                      segments={[
                        { text: "Let's" },
                        { text: "Talk", className: "text-primary" },
                        { text: ".", className: "text-white" },
                      ]}
                    />
                  </motion.h3>

                  <p className="text-white/90 mb-8 text-lg">
                    <ScrollReveal delay={0.1}>
                      I'm currently available for freelance work and open to discussing new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </ScrollReveal>
                  </p>

                  <motion.div
                    className="space-y-6"
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                  >
                    {[
                      {
                        icon: Mail,
                        label: "Email",
                        value: PUBLIC_CONTACT_EMAIL,
                        href: `mailto:${PUBLIC_CONTACT_EMAIL}`,
                      },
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
                          setFormData({ name: "", email: "", message: "", hp_field: "" });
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
                    autoComplete="on"
                    data-form-type="contact"
                  >
                    {/* Add style tag to handle autofill background */}
                    <style>{`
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
                      {/* Honeypot — off-screen; obscure name so Chrome won't autofill / reCAPTCHA it */}
                      <div
                        aria-hidden="true"
                        className="absolute -left-[9999px] top-auto h-0 w-0 overflow-hidden opacity-0"
                      >
                        <label htmlFor="contact-hp-field">Leave blank</label>
                        <input
                          type="text"
                          id="contact-hp-field"
                          name="hp_field"
                          tabIndex={-1}
                          autoComplete="off"
                          autoCorrect="off"
                          spellCheck={false}
                          value={formData.hp_field}
                          onChange={handleChange}
                        />
                      </div>
                      {[
                        { id: "name", label: "Name", type: "text", placeholder: "John Doe", autoComplete: "name" },
                        { id: "email", label: "Email", type: "email", placeholder: "john@example.com", autoComplete: "email" },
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
                              autoComplete={field.autoComplete}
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
                            autoComplete="off"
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
                        className="button--calypso w-full !px-8 !py-4 !rounded-xl !font-semibold !text-sm"
                        variants={itemVariants}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <span>Send Message <Send className="w-5 h-5" /></span>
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
                  <MessageSquare className="w-8 h-8 text-green-700" />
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