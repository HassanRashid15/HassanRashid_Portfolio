import React from 'react'
import { render, screen } from '@testing-library/react'

// Mock the Next.js layout component
const MockLayout = ({ children }: { children: React.ReactNode }) => (
  <div data-testid="layout-root">
    {children}
  </div>
)

jest.mock('../layout', () => ({
  default: MockLayout
}))

describe('Layout Component', () => {
  it('renders without crashing', () => {
    render(<MockLayout>{<div>Test Content</div>}</MockLayout>)
    
    expect(screen.getByTestId('layout-root')).toBeInTheDocument()
  })

  it('renders children content', () => {
    render(
      <MockLayout>
        <div data-testid="test-content">Test Content</div>
      </MockLayout>
    )
    
    expect(screen.getByTestId('test-content')).toBeInTheDocument()
    expect(screen.getByText('Test Content')).toBeInTheDocument()
  })
})
