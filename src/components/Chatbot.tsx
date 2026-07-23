'use client';

import React, { useEffect, useRef, memo } from 'react';
import {
  ChatbotToggle,
  ChatbotWindow,
  EmailModal,
  useChatbot,
  usePlaceholderEffect,
} from './chatbot/index';
import {
  BREVO_API_KEY,
  BREVO_SENDER_EMAIL,
  BREVO_SENDER_NAME,
} from './chatbot/constants';

const Chatbot: React.FC = memo(() => {
  // Typewriter ref for stopping animation
  const typewriterRef = useRef<{ stop: () => void } | null>(null);

  // Use custom hook for chatbot logic
  const {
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
    messagesEndRef,
    inputRef,
    chatbotWindowRef,
    addMessage,
    getDynamicQuickButtons,
    getActionButtons,
    handleUserMessage,
    handleActionButton,
    handleQuickButton,
    resetConversation,
  } = useChatbot();

  // Use placeholder effect hook
  usePlaceholderEffect({
    isUserTyping,
    isBotTyping: isTyping,
    isOpen,
    currentPlaceholderIndex,
    setCurrentPlaceholderIndex,
    setPlaceholderText,
  });

  // Handle expand toggle
  const handleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  // Handle form submit
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSendingEmail(true);

    try {
      // Send email using Brevo API
      const response = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': BREVO_API_KEY,
        },
        body: JSON.stringify({
          sender: {
            email: BREVO_SENDER_EMAIL,
            name: BREVO_SENDER_NAME,
          },
          to: [
            {
              email: BREVO_SENDER_EMAIL,
              name: 'Hassan Rashid',
            },
          ],
          replyTo: {
            email: emailForm.clientEmail,
          },
          subject: emailForm.subject,
          htmlContent: `
            <div style="font-family: 'Product Sans'; max-width: 600px; margin: 0 auto;">
              <h2 style="color: #333; margin-bottom: 20px;">New Portfolio Inquiry</h2>
              <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <p style="margin: 0 0 10px 0; color: #666;"><strong>From:</strong> ${emailForm.clientEmail}</p>
                <p style="margin: 0 0 10px 0; color: #666;"><strong>Subject:</strong> ${emailForm.subject}</p>
                <p style="margin: 0 0 10px 0; color: #666;"><strong>Date:</strong> ${new Date().toLocaleString()}</p>
              </div>
              <div style="background: white; padding: 20px; border-radius: 8px; border: 1px solid #eee;">
                <h3 style="color: #333; margin-top: 0;">Message:</h3>
                <div style="color: #555; line-height: 1.6; white-space: pre-wrap;">${emailForm.message}</div>
              </div>
              <div style="margin-top: 20px; padding: 15px; background: #12b76a; color: white; border-radius: 8px; text-align: center;">
                <p style="margin: 0; font-size: 14px;">Sent from Hassan Rashid's Portfolio Chatbot</p>
              </div>
            </div>
          `,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send email');
      }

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
      console.error('Email sending error:', error);
      alert('Failed to send email. Please try WhatsApp instead.');
    } finally {
      setIsSendingEmail(false);
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <ChatbotToggle 
        isOpen={isOpen} 
        onToggle={() => setIsOpen(!isOpen)} 
      />

      {/* Chatbot Window */}
      <ChatbotWindow
        isOpen={isOpen}
        hasModalOpen={hasModalOpen}
        messages={messages}
        isTyping={isTyping}
        inputValue={inputValue}
        setInputValue={setInputValue}
        isUserTyping={isUserTyping}
        setIsUserTyping={setIsUserTyping}
        placeholderText={placeholderText}
        onClose={() => setIsOpen(false)}
        onClear={resetConversation}
        onSendMessage={() => handleUserMessage(inputValue)}
        onQuickButtonClick={handleQuickButton}
        onActionButtonClick={handleActionButton}
        quickButtons={getDynamicQuickButtons()}
        getActionButtons={getActionButtons}
        typewriterRef={typewriterRef}
        messagesEndRef={messagesEndRef}
        chatbotWindowRef={chatbotWindowRef}
        isExpanded={isExpanded}
        onExpand={handleExpand}
      />

      {/* Email Modal */}
      <EmailModal
        isOpen={isEmailModalOpen}
        onClose={() => setIsEmailModalOpen(false)}
        emailForm={emailForm}
        setEmailForm={setEmailForm}
        isSendingEmail={isSendingEmail}
        onSubmit={handleEmailSubmit}
      />
    </>
  );
});

Chatbot.displayName = 'Chatbot';

export default Chatbot;