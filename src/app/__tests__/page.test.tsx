import { render, fireEvent, waitFor } from '@testing-library/react'
import React from 'react'
import Home from '../page'

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  clear: jest.fn(),
}
global.localStorage = localStorageMock as any

describe('Home', () => {
  beforeEach(() => {
    localStorageMock.getItem.mockClear()
    localStorageMock.setItem.mockClear()
    document.documentElement.classList.remove('dark', 'pink')
  })

  it('renders without crashing', async () => {
    localStorageMock.getItem.mockReturnValue(null)
    const { getByText } = render(<Home />)
    await waitFor(() => {
      expect(getByText('Journal')).toBeInTheDocument()
    })
  })

  it('defaults to light mode and default color when no saved theme', async () => {
    localStorageMock.getItem.mockReturnValue(null)

    render(<Home />)
    
    await waitFor(() => {
      expect(document.documentElement.classList.contains('dark')).toBe(false)
      expect(document.documentElement.classList.contains('pink')).toBe(false)
    })
  })

  it('changes active section when navigation clicked', async () => {
    localStorageMock.getItem.mockReturnValue(null)
    const { getAllByText, getByText } = render(<Home />)
    
    await waitFor(() => {
      expect(getAllByText('Calendar')[0]).toBeInTheDocument()
    })

    // Should start with calendar view
    expect(getByText('Your calendar view will go here.')).toBeInTheDocument()

    // Click settings
    fireEvent.click(getAllByText('Settings')[0])
    
    // Should show settings view
    expect(getByText('Mode')).toBeInTheDocument()
  })

  it('applies correct styling classes', async () => {
    localStorageMock.getItem.mockReturnValue(null)
    
    const { container } = render(<Home />)
    
    await waitFor(() => {
      const mainDiv = container.firstChild
      expect(mainDiv).toHaveClass('flex', 'min-h-screen')
    })
  })
})
