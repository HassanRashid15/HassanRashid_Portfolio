import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MessageBubble } from '../MessageBubble'
import { Message, ActionButton } from '../types'

const mockMessage: Message = {
  id: '1',
  text: 'Hello, how can I help you?',
  isUser: false,
  timestamp: new Date(),
  responseType: 'greeting'
}

const mockUserMessage: Message = {
  id: '2',
  text: 'I need help with my project',
  isUser: true,
  timestamp: new Date()
}

const mockActionButtons: ActionButton[] = [
  { text: 'View Projects', action: 'view_projects' },
  { text: 'Contact Me', action: 'contact' }
]

describe('MessageBubble Component', () => {
  const defaultProps = {
    message: mockMessage,
    actionButtons: mockActionButtons,
    onActionButtonClick: jest.fn()
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders bot message correctly', () => {
    render(<MessageBubble {...defaultProps} />)
    
    expect(screen.getByText('Hello, how can I help you?')).toBeInTheDocument()
  })

  it('renders user message correctly', () => {
    render(<MessageBubble {...defaultProps} message={mockUserMessage} />)
    
    expect(screen.getByText('I need help with my project')).toBeInTheDocument()
  })

  it('shows avatar for bot messages', () => {
    render(<MessageBubble {...defaultProps} />)
    
    const avatar = document.querySelector('img[alt=""]')
    expect(avatar).toBeInTheDocument()
  })

  it('does not show avatar for user messages', () => {
    render(<MessageBubble {...defaultProps} message={mockUserMessage} />)
    
    const avatar = document.querySelector('img[alt=""]')
    expect(avatar).not.toBeInTheDocument()
  })

  it('renders action buttons when provided', () => {
    render(<MessageBubble {...defaultProps} />)
    
    expect(screen.getByText('View Projects')).toBeInTheDocument()
    expect(screen.getByText('Contact Me')).toBeInTheDocument()
  })

  it('calls onActionButtonClick when action button is clicked', async () => {
    const user = userEvent.setup()
    render(<MessageBubble {...defaultProps} />)
    
    const actionButton = screen.getByText('View Projects')
    await user.click(actionButton)
    
    expect(defaultProps.onActionButtonClick).toHaveBeenCalledWith('view_projects')
  })

  it('applies correct styling for bot messages', () => {
    render(<MessageBubble {...defaultProps} />)
    
    const messageContainer = screen.getByText('Hello, how can I help you?').closest('div')
    expect(messageContainer).toHaveClass('bg-[#0b142b]')
    expect(messageContainer).toHaveClass('text-white/90')
  })

  it('applies correct styling for user messages', () => {
    render(<MessageBubble {...defaultProps} message={mockUserMessage} />)
    
    const messageContainer = screen.getByText('I need help with my project').closest('div')
    expect(messageContainer).toHaveClass('from-[#4f7cff]')
    expect(messageContainer).toHaveClass('to-[#4768db]')
    expect(messageContainer).toHaveClass('text-white')
  })

  it('justifies bot messages to the left', () => {
    render(<MessageBubble {...defaultProps} />)
    
    const messageWrapper = screen.getByText('Hello, how can I help you?').closest('.flex')
    expect(messageWrapper).toHaveClass('justify-start')
  })

  it('justifies user messages to the right', () => {
    render(<MessageBubble {...defaultProps} message={mockUserMessage} />)
    
    const messageWrapper = screen.getByText('I need help with my project').closest('.flex')
    expect(messageWrapper).toHaveClass('justify-end')
  })

  it('handles image error gracefully', () => {
    render(<MessageBubble {...defaultProps} />)
    
    const avatar = document.querySelector('img[alt=""]')
    if (avatar) {
      fireEvent.error(avatar)
      // Check if the MessageCircle icon becomes visible
      const messageIcon = document.querySelector('.lucide-message-circle')
      expect(messageIcon).toBeInTheDocument()
    }
  })

  it('has proper responsive max-width classes', () => {
    render(<MessageBubble {...defaultProps} />)
    
    const messageContainer = screen.getByText('Hello, how can I help you?').closest('div')
    expect(messageContainer).toHaveClass('max-w-[calc(100%-2.5rem)]')
    expect(messageContainer).toHaveClass('sm:max-w-[78%]')
  })

  it('has proper border styling for bot messages', () => {
    render(<MessageBubble {...defaultProps} />)
    
    const messageContainer = screen.getByText('Hello, how can I help you?').closest('div')
    expect(messageContainer).toHaveClass('border')
    expect(messageContainer).toHaveClass('border-white/10')
  })

  it('has proper border radius for different message types', () => {
    const { rerender } = render(<MessageBubble {...defaultProps} />)
    
    const botMessage = screen.getByText('Hello, how can I help you?').closest('div')
    expect(botMessage).toHaveClass('rounded-bl-none')
    
    rerender(<MessageBubble {...defaultProps} message={mockUserMessage} />)
    
    const userMessage = screen.getByText('I need help with my project').closest('div')
    expect(userMessage).toHaveClass('rounded-br-none')
  })
})
