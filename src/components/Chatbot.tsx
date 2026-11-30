'use client';

import React, { useEffect, useRef, memo, useState } from 'react';
import {
  ChatbotToggle,
  ChatbotWindow,
  EmailModal,
  useChatbot,
  usePlaceholderEffect,
} from './chatbot/index';
import { useVoiceRecording } from './chatbot/hooks/useVoiceRecording';
import { extractTextFromFile } from '@/lib/document-extractor';
import { toast } from '@/components/ui/sonner';

const Chatbot: React.FC = memo(() => {
  // Typewriter ref for stopping animation
  const typewriterRef = useRef<{ stop: () => void } | null>(null);

  // File upload state
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [emailSubmitError, setEmailSubmitError] = useState<string | null>(null);

  // Voice recording hook
  const { isRecording, transcript, toggleRecording, clearTranscript, shouldAutoSend } = useVoiceRecording();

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

  // Update input value when transcript changes
  useEffect(() => {
    if (transcript) {
      setInputValue(transcript);
    }
  }, [transcript, setInputValue]);

  // Auto-send message when recording stops and shouldAutoSend is true
  useEffect(() => {
    if (!isRecording && shouldAutoSend && transcript.trim()) {
      const timer = setTimeout(() => {
        handleUserMessage(transcript.trim());
        clearTranscript();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isRecording, shouldAutoSend, transcript, handleUserMessage, clearTranscript]);

  // Handle expand toggle
  const handleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  // Handle file upload
  const handleFileUpload = async (file: File) => {
    setIsProcessingFile(true);
    addMessage('📄 Processing your document...', false, 'file-processing');

    try {
      const extractedText = await extractTextFromFile(file);

      if (extractedText.length > 0) {
        // Single user message with extract — bot replies using document-aware logic
        handleUserMessage(
          `I've uploaded a document (${file.name}). Here's the extracted content:\n\n${extractedText}`
        );
      } else {
        addMessage('⚠️ No text could be extracted from the document. Please try a clearer image or a different file.', false, 'file-error');
      }
    } catch (error) {
      console.error('File processing error:', error);
      const msg =
        error instanceof Error
          ? error.message
          : 'Failed to process the document. Please try again with a PDF or image file (max 5MB).';
      addMessage(`❌ ${msg}`, false, 'file-error');
    } finally {
      setIsProcessingFile(false);
    }
  };

  // Handle form submit — server route keeps Brevo key off the client
  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSendingEmail(true);
    setEmailSubmitError(null);

    try {
      const response = await fetch('/api/chatbot-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientEmail: emailForm.clientEmail,
          subject: emailForm.subject,
          message: emailForm.message,
          hp_field: emailForm.hp_field,
        }),
      });

      const raw = await response.text();
      let result: { error?: string; success?: boolean } = {};
      try {
        result = raw ? JSON.parse(raw) : {};
      } catch {
        throw new Error(
          response.ok
            ? 'Invalid response from email service'
            : `Email service unavailable (${response.status})`,
        );
      }

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send email');
      }

      setIsEmailModalOpen(false);
      setEmailSubmitError(null);
      addMessage('✅ Email sent successfully! Hassan will get back to you soon.', false, 'email-success');
      toast.success('Email sent', {
        description: 'Hassan will get back to you soon.',
      });

      setEmailForm({
        clientEmail: '',
        subject: 'Portfolio Inquiry',
        message: "Hi Hassan,\n\nI'm interested in your services...",
        hp_field: '',
      });
    } catch (error) {
      console.error('Email sending error:', error);
      const message =
        error instanceof Error
          ? error.message
          : 'Failed to send email. Please try WhatsApp instead.';
      setEmailSubmitError(message);
      toast.error('Could not send email', {
        description: 'Try again or use WhatsApp from the form.',
      });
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
        onVoiceNote={toggleRecording}
        isRecording={isRecording}
        onFileUpload={handleFileUpload}
      />

      {/* Email Modal */}
      <EmailModal
        isOpen={isEmailModalOpen}
        onClose={() => {
          setIsEmailModalOpen(false);
          setEmailSubmitError(null);
        }}
        emailForm={emailForm}
        setEmailForm={setEmailForm}
        isSendingEmail={isSendingEmail}
        submitError={emailSubmitError}
        onSubmit={handleEmailSubmit}
      />
    </>
  );
});

Chatbot.displayName = 'Chatbot';

export default Chatbot;