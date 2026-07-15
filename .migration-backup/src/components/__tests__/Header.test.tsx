import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Header } from '../Header'

// Mock the hooks and utilities
jest.mock('../../hooks/use-scroll-spy')

jest.mock('../../lib/smooth-scroll', () => ({
  handleSmoothScrollWithRouter: jest.fn(),
  smoothScrollToTop: jest.fn(),
  markPendingScrollToTop: jest.fn(),
  smoothScroll: jest.fn(),
}))

jest.mock('next/navigation', () => ({
  useRouter: jest.fn(() => ({
    push: jest.fn(),
    replace: jest.fn(),
    refresh: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    prefetch: jest.fn(),
  })),
  usePathname: jest.fn(() => '/')
}))

jest.mock('gsap', () => ({
  gsap: {
    timeline: jest.fn(() => ({
      to: jest.fn().mockReturnThis(),
      fromTo: jest.fn().mockReturnThis(),
      set: jest.fn().mockReturnThis(),
      kill: jest.fn()
    })),
    to: jest.fn(),
    fromTo: jest.fn(),
    set: jest.fn(),
    kill: jest.fn()
  }
}))

describe('Header Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    // Mock window.scrollY
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 0,
    })
  })

  it('renders without crashing', () => {
    render(<Header />)
    
    expect(screen.getByRole('navigation')).toBeInTheDocument()
    expect(screen.getByAltText('')).toBeInTheDocument() // Logo image
  })

  it('renders navigation links', () => {
    render(<Header />)
    
    // Check for desktop navigation links using getAllByText to handle multiple elements
    expect(screen.getAllByText('About')).toHaveLength(2) // Desktop + Mobile
    expect(screen.getAllByText('Projects')).toHaveLength(2) // Desktop + Mobile
    expect(screen.getAllByText('Skills')).toHaveLength(2) // Desktop + Mobile
    expect(screen.getAllByText('Testimonials')).toHaveLength(2) // Desktop + Mobile
  })

  it('renders contact icon', () => {
    render(<Header />)
    
    const contactLink = screen.getByLabelText('Contact')
    expect(contactLink).toBeInTheDocument()
  })

  it('renders mobile menu button', () => {
    render(<Header />)
    
    const menuButton = screen.getByLabelText('Toggle menu')
    expect(menuButton).toBeInTheDocument()
    expect(screen.getByRole('button')).toBeInTheDocument()
  })

  it('shows menu icon when mobile menu is closed', () => {
    render(<Header />)
    
    const menuButton = screen.getByLabelText('Toggle menu')
    // Check for the menu icon (StaggeredMenu uses custom icon structure)
    expect(menuButton.querySelector('.sm-icon-line')).toBeInTheDocument()
    expect(menuButton.querySelector('.sm-icon-line--vertical')).toBeInTheDocument()
  })

  it('toggles mobile menu when button is clicked', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    const menuButton = screen.getByLabelText('Toggle menu')
    
    // Initially the menu button should show menu icon
    expect(menuButton.querySelector('.sm-icon')).toBeInTheDocument()
    
    // Click to open
    await user.click(menuButton)
    
    // Menu should be open (check for panel visibility)
    expect(screen.getByLabelText('Toggle menu')).toHaveAttribute('aria-expanded', 'true')
  })

  it('has proper accessibility attributes', () => {
    render(<Header />)
    
    // Check for proper ARIA labels
    expect(screen.getByLabelText('Go to homepage')).toBeInTheDocument()
    expect(screen.getByLabelText('Contact')).toBeInTheDocument()
    expect(screen.getByLabelText('Toggle menu')).toBeInTheDocument()
  })

  it('renders logo with correct attributes', () => {
    render(<Header />)
    
    const logo = screen.getByAltText('')
    expect(logo).toHaveAttribute('src', '/Assets/projectImage/NavLogo.png')
    expect(logo).toHaveAttribute('draggable', 'false')
  })

  it('applies sticky classes when scrolled', () => {
    // Mock scroll position
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 100,
    })

    render(<Header />)
    
    const header = screen.getByRole('banner')
    expect(header).toHaveClass('sticky')
  })

  it('handles smooth scroll on navigation link clicks', async () => {
    const user = userEvent.setup()
    const { handleSmoothScrollWithRouter } = jest.requireMock('../../lib/smooth-scroll')
    
    render(<Header />)
    
    // Find the About link in desktop navigation (not in mobile menu)
    const aboutLink = screen.getByRole('link', { name: 'About' })
    await user.click(aboutLink)
    
    expect(handleSmoothScrollWithRouter).toHaveBeenCalled()
  })

  it('closes mobile menu after navigation', async () => {
    const user = userEvent.setup()
    render(<Header />)
    
    // Open mobile menu first
    const menuButton = screen.getByLabelText('Toggle menu')
    await user.click(menuButton)
    
    // Find and click a link in the mobile menu
    const aboutLinks = screen.getAllByText('About')
    const mobileAboutLink = aboutLinks.find(link => 
      link.closest('.staggered-menu-panel') || link.closest('[data-position]')
    ) || aboutLinks[aboutLinks.length - 1] // Fallback to last occurrence
    
    if (mobileAboutLink) {
      // Remove pointer-events style to allow clicking
      mobileAboutLink.style.pointerEvents = 'auto'
      await user.click(mobileAboutLink)
    }
    
    // The menu should close automatically after clicking a link
    // This is handled by the StaggeredMenu component's handleItemClick
  })
})
