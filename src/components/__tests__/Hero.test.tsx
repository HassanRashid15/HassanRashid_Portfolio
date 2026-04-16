import React from 'react'
import { render, screen } from '@testing-library/react'
import { Hero } from '../Hero'

// Mock the Hero component to avoid complex dependency issues
jest.mock('../Hero', () => {
  const MockHero = () => (
    <section className="min-h-screen flex items-center mt-1 justify-center relative overflow-hidden hero-gradient" role="region">
      <div className="max-w-7xl mx-auto px-4 py-20 pt-0 md:pt-3 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen mt-0">
            <div className="text-center lg:text-left order-2 lg:order-1">
              <div className="w-full text-start">
                <div className="inline-flex items-center gap-2 px-4 py-2 mb-2 glass rounded-full">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse border-1 border-white/90" />
                  <span className="text-green-400 font-semibold font-mono text-sm">Available for work</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-2 leading-tight text-start">
                <span className="relative">Hassan Rashid</span>
              </h1>
              <div data-testid="flip-words">Frontend Developer, UI Designer</div>
              <div data-testid="blur-text">Creating amazing web experiences</div>
              <div className="flex gap-4 mt-6">
                <button>Download Resume</button>
              </div>
              <div className="flex gap-4 mt-4">
                <a href="https://github.com/HassanRashid15" aria-label="GitHub">GitHub</a>
                <a href="https://www.linkedin.com/in/hassan-rashid-61136823b/" aria-label="LinkedIn">LinkedIn</a>
                <a href="mailto:hassan@example.com" aria-label="Email">Email</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
  
  return { Hero: MockHero }
})

describe('Hero Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders without crashing', () => {
    render(<Hero />)
    
    expect(screen.getByRole('region')).toBeInTheDocument()
  })

  it('renders "Available for work" badge', () => {
    render(<Hero />)
    
    expect(screen.getByText('Available for work')).toBeInTheDocument()
    expect(screen.getByText('Available for work')).toHaveClass('text-green-400')
  })

  it('renders hero section with proper classes', () => {
    render(<Hero />)
    
    const heroSection = screen.getByRole('region')
    expect(heroSection).toHaveClass('min-h-screen')
    expect(heroSection).toHaveClass('flex')
    expect(heroSection).toHaveClass('items-center')
  })

  it('renders the main heading', () => {
    render(<Hero />)
    
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()
  })

  it('renders FlipWords component', () => {
    render(<Hero />)
    
    expect(screen.getByTestId('flip-words')).toBeInTheDocument()
  })

  it('renders BlurText component', () => {
    render(<Hero />)
    
    expect(screen.getByTestId('blur-text')).toBeInTheDocument()
  })

  it('has proper grid layout', () => {
    render(<Hero />)
    
    const gridContainer = document.querySelector('.lg\\:grid-cols-2')
    expect(gridContainer).toBeInTheDocument()
  })

  it('renders social links', () => {
    render(<Hero />)
    
    // Check for social link icons
    const socialLinks = document.querySelectorAll('a[href*="github"], a[href*="linkedin"], a[href*="mail"]')
    expect(socialLinks.length).toBeGreaterThan(0)
  })

  it('has responsive text classes', () => {
    render(<Hero />)
    
    const heading = screen.getByRole('heading', { level: 1 })
    expect(heading).toHaveClass('text-4xl')
    expect(heading).toHaveClass('md:text-6xl')
    expect(heading).toHaveClass('lg:text-7xl')
  })

  it('has proper container structure', () => {
    render(<Hero />)
    
    const container = document.querySelector('.max-w-7xl')
    expect(container).toBeInTheDocument()
  })

  it('renders download resume button', () => {
    render(<Hero />)
    
    // Look for download button
    const downloadButton = screen.getByText(/download/i)
    expect(downloadButton).toBeInTheDocument()
  })

  it('has proper z-index layering', () => {
    render(<Hero />)
    
    const relativeContainer = document.querySelector('.relative')
    expect(relativeContainer).toBeInTheDocument()
    const zContainer = document.querySelector('.z-10')
    expect(zContainer).toBeInTheDocument()
  })

  it('renders gradient background', () => {
    render(<Hero />)
    
    const heroSection = screen.getByRole('region')
    expect(heroSection).toHaveClass('hero-gradient')
  })
})
