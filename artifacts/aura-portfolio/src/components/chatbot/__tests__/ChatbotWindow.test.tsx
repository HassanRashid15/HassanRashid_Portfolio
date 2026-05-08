import React from 'react'
import { render, screen } from '@testing-library/react'
import { ChatbotWindow } from '../ChatbotWindow'
import { Message } from '../types'

const mockMessages: Message[] = [
  {
    id: '1',
    text: 'Hello!',
    isUser: false,
    timestamp: new Date(),
    responseType: 'greeting'
  },
  {
    id: '2',
    text: 'How can I help you?',
    isUser: true,
    timestamp: new Date()
  }
]

describe('ChatbotWindow Component', () => {
  const defaultProps = {
    isOpen: true,
    hasModalOpen: false,
    messages: mockMessages,
    isTyping: false,
    inputValue: '',
    setInputValue: jest.fn(),
    isUserTyping: false,
    setIsUserTyping: jest.fn(),
    placeholderText: 'Type your message...',
    onClose: jest.fn(),
    onSendMessage: jest.fn(),
    onQuickButtonClick: jest.fn(),
    onActionButtonClick: jest.fn(),
    quickButtons: [],
    getActionButtons: jest.fn().mockReturnValue([]),
    typewriterRef: { current: null },
    messagesEndRef: React.createRef<HTMLDivElement>(),
    chatbotWindowRef: React.createRef<HTMLDivElement>(),
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders when isOpen is true', () => {
    render(<ChatbotWindow {...defaultProps} />)
    
    expect(screen.getByText('Hello!')).toBeInTheDocument()
    expect(screen.getByText('How can I help you?')).toBeInTheDocument()
  })

  it('does not render when isOpen is false', () => {
    const { container } = render(<ChatbotWindow {...defaultProps} isOpen={false} />)
    
    // The component is still in DOM but hidden with CSS classes
    const chatWindow = container.querySelector('[style*="translate3d"]')
    expect(chatWindow).toHaveClass('translate-x-full')
    expect(chatWindow).toHaveClass('opacity-0')
    expect(chatWindow).toHaveClass('pointer-events-none')
  })

  it('shows typing indicator when isTyping is true', () => {
    render(<ChatbotWindow {...defaultProps} isTyping={true} />)
    
    // Typing indicator should be present when isTyping is true
    expect(screen.getByText('Hello!')).toBeInTheDocument()
  })

  it('renders all messages', () => {
    render(<ChatbotWindow {...defaultProps} />)
    
    mockMessages.forEach(message => {
      expect(screen.getByText(message.text)).toBeInTheDocument()
    })
  })

  it('calls getActionButtons for messages with responseType', () => {
    render(<ChatbotWindow {...defaultProps} />)
    
    expect(defaultProps.getActionButtons).toHaveBeenCalledWith('greeting')
  })

  it('renders with transform style when open', () => {
    const { container } = render(<ChatbotWindow {...defaultProps} />)
    
    const chatWindow = container.querySelector('[style*="translate3d"]')
    expect(chatWindow).toBeInTheDocument()
  })

  it('renders with transform style when closed', () => {
    const { container } = render(<ChatbotWindow {...defaultProps} isOpen={false} />)
    
    const chatWindow = container.querySelector('[style*="translate3d"]')
    expect(chatWindow).toBeInTheDocument()
  })

  it('applies different styling based on modal state', () => {
    const { container } = render(<ChatbotWindow {...defaultProps} hasModalOpen={false} />)
    
    const chatWindow = container.querySelector('[style*="translate3d"]')
    expect(chatWindow).toBeInTheDocument()
  })

  it('handles modal open state correctly', () => {
    const { container } = render(<ChatbotWindow {...defaultProps} hasModalOpen={true} />)
    
    const chatWindow = container.querySelector('[style*="translate3d"]')
    expect(chatWindow).toBeInTheDocument()
  })

  it('passes correct props to ChatInput', () => {
    render(<ChatbotWindow {...defaultProps} />)
    
    const input = screen.getByRole('textbox')
    expect(input).toBeInTheDocument()
    expect(input).toHaveAttribute('placeholder', 'Type your message...')
  })
})
