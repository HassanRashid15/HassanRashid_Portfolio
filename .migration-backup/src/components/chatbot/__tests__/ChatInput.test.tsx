import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ChatInput } from '../ChatInput'

const mockQuickButtons = [
  { text: 'Hello', action: 'hello', isWhatsApp: false },
  { text: 'WhatsApp', action: 'whatsapp', isWhatsApp: true },
]

describe('ChatInput Component', () => {
  const defaultProps = {
    inputValue: '',
    setInputValue: jest.fn(),
    isUserTyping: false,
    setIsUserTyping: jest.fn(),
    placeholderText: 'Type your message...',
    onSendMessage: jest.fn(),
    onQuickButtonClick: jest.fn(),
    quickButtons: mockQuickButtons,
    isWelcomeState: false,
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders input field and send button', () => {
    render(<ChatInput {...defaultProps} />)
    
    expect(screen.getByRole('textbox')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send message' })).toBeInTheDocument()
  })

  it('renders quick buttons', () => {
    render(<ChatInput {...defaultProps} />)
    
    expect(screen.getByText('Hello')).toBeInTheDocument()
    expect(screen.getByText('WhatsApp')).toBeInTheDocument()
  })

  it('calls setInputValue when typing in input', async () => {
    const user = userEvent.setup()
    render(<ChatInput {...defaultProps} />)
    
    const input = screen.getByRole('textbox')
    await user.type(input, 'Hello')
    
    // Check that setInputValue was called during typing
    expect(defaultProps.setInputValue).toHaveBeenCalled()
    expect(defaultProps.setInputValue).toHaveBeenCalledTimes(5) // H, e, l, l, o
  })

  it('calls setIsUserTyping when typing starts', async () => {
    const user = userEvent.setup()
    render(<ChatInput {...defaultProps} />)
    
    const input = screen.getByRole('textbox')
    await user.type(input, 'Hello')
    
    expect(defaultProps.setIsUserTyping).toHaveBeenCalledWith(true)
  })

  it('calls setIsUserTyping with false when input is cleared', async () => {
    const user = userEvent.setup()
    render(<ChatInput {...defaultProps} inputValue="Hello" />)
    
    const input = screen.getByRole('textbox')
    await user.clear(input)
    
    expect(defaultProps.setIsUserTyping).toHaveBeenCalledWith(false)
  })

  it('calls onSendMessage when Enter key is pressed', async () => {
    const user = userEvent.setup()
    render(<ChatInput {...defaultProps} inputValue="Hello" />)
    
    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.keyboard('{Enter}')
    
    expect(defaultProps.onSendMessage).toHaveBeenCalled()
  })

  it('does not call onSendMessage when Shift+Enter is pressed', async () => {
    const user = userEvent.setup()
    render(<ChatInput {...defaultProps} inputValue="Hello" />)
    
    const input = screen.getByRole('textbox')
    await user.click(input)
    await user.keyboard('{Shift>}{Enter}{/Shift}')
    
    expect(defaultProps.onSendMessage).not.toHaveBeenCalled()
  })

  it('calls onSendMessage when send button is clicked', async () => {
    const user = userEvent.setup()
    render(<ChatInput {...defaultProps} inputValue="Hello" />)
    
    const sendButton = screen.getByRole('button', { name: 'Send message' })
    await user.click(sendButton)
    
    expect(defaultProps.onSendMessage).toHaveBeenCalled()
  })

  it('disables send button when input is empty', () => {
    render(<ChatInput {...defaultProps} />)
    
    const sendButton = screen.getByRole('button', { name: 'Send message' })
    expect(sendButton).toBeDisabled()
  })

  it('enables send button when input has text', () => {
    render(<ChatInput {...defaultProps} inputValue="Hello" />)
    
    const sendButton = screen.getByRole('button', { name: 'Send message' })
    expect(sendButton).not.toBeDisabled()
  })

  it('calls onQuickButtonClick when quick button is clicked', async () => {
    const user = userEvent.setup()
    render(<ChatInput {...defaultProps} />)
    
    const quickButton = screen.getByText('Hello')
    await user.click(quickButton)
    
    expect(defaultProps.onQuickButtonClick).toHaveBeenCalledWith('hello')
  })

  it('shows typing indicator when user is typing', () => {
    render(<ChatInput {...defaultProps} isUserTyping={true} />)
    
    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('placeholder', "You're typing...")
  })

  it('shows default placeholder when user is not typing', () => {
    render(<ChatInput {...defaultProps} isUserTyping={false} />)
    
    const input = screen.getByRole('textbox')
    expect(input).toHaveAttribute('placeholder', 'Type your message...')
  })
})
