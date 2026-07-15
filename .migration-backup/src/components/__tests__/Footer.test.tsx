import React from 'react'
import { render, screen } from '@testing-library/react'
import { Footer } from '../Footer'

describe('Footer Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders without crashing', () => {
    render(<Footer />)
    
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders social links', () => {
    render(<Footer />)
    
    expect(screen.getByLabelText('GitHub')).toBeInTheDocument()
    expect(screen.getByLabelText('LinkedIn')).toBeInTheDocument()
    expect(screen.getByLabelText('X')).toBeInTheDocument()
  })

  it('renders copyright information', () => {
    render(<Footer />)
    
    const currentYear = new Date().getFullYear()
    expect(screen.getByText(new RegExp(`${currentYear} All Rights Reserved`))).toBeInTheDocument()
  })

  it('renders author name', () => {
    render(<Footer />)
    
    expect(screen.getByText('HRTECH.')).toBeInTheDocument()
  })

  it('has correct external link attributes', () => {
    render(<Footer />)
    
    const githubLink = screen.getByLabelText('GitHub')
    expect(githubLink).toHaveAttribute('target', '_blank')
    expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer')
    expect(githubLink).toHaveAttribute('href', 'https://github.com/HassanRashid15?tab=repositories')
  })

  it('renders heart icon with animation', () => {
    render(<Footer />)
    
    // Look for the heart icon by its class name
    const heartIcon = document.querySelector('.lucide-heart')
    expect(heartIcon).toBeInTheDocument()
  })

  it('has proper semantic structure', () => {
    render(<Footer />)
    
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders social icons with correct classes', () => {
    render(<Footer />)
    
    const socialIcons = document.querySelectorAll('.w-5.h-5')
    expect(socialIcons.length).toBeGreaterThan(0)
  })

  it('displays "Made with" text', () => {
    render(<Footer />)
    
    expect(screen.getByText(/Made with/)).toBeInTheDocument()
  })

  it('has responsive layout classes', () => {
    render(<Footer />)
    
    const footer = screen.getByRole('contentinfo')
    expect(footer).toHaveClass('py-8')
    expect(footer).toHaveClass('pb-4')
    expect(footer).toHaveClass('px-3')
    expect(footer).toHaveClass('md:px-0')
  })

  it('renders footer container with proper max-width', () => {
    render(<Footer />)
    
    const container = screen.getByRole('contentinfo').querySelector('.max-w-7xl')
    expect(container).toBeInTheDocument()
  })
})
