import { render, fireEvent } from '@testing-library/react'
import Sidebar from '../Sidebar'

describe('Sidebar', () => {
  const mockSetActiveSection = jest.fn()

  beforeEach(() => {
    mockSetActiveSection.mockClear()
  })

  it('renders journal title with emoji', () => {
    const { getByText } = render(
      <Sidebar 
        activeSection="calendar"
        setActiveSection={mockSetActiveSection}
        themeColor="default"
        themeMode="light"
      />
    )
    expect(getByText('Journal')).toBeInTheDocument()
    expect(getByText('📒')).toBeInTheDocument()
  })

  it('renders navigation items', () => {
    const { getByText } = render(
      <Sidebar 
        activeSection="calendar"
        setActiveSection={mockSetActiveSection}
        themeColor="default"
        themeMode="light"
      />
    )
    expect(getByText('Calendar')).toBeInTheDocument()
    expect(getByText('Settings')).toBeInTheDocument()
  })

  it('calls setActiveSection when calendar clicked', () => {
    const { getByText } = render(
      <Sidebar 
        activeSection="settings"
        setActiveSection={mockSetActiveSection}
        themeColor="default"
        themeMode="light"
      />
    )
    fireEvent.click(getByText('Calendar'))
    expect(mockSetActiveSection).toHaveBeenCalledWith('calendar')
  })

  it('calls setActiveSection when settings clicked', () => {
    const { getByText } = render(
      <Sidebar 
        activeSection="calendar"
        setActiveSection={mockSetActiveSection}
        themeColor="default"
        themeMode="light"
      />
    )
    fireEvent.click(getByText('Settings'))
    expect(mockSetActiveSection).toHaveBeenCalledWith('settings')
  })

  it('applies correct styling classes', () => {
    const { container } = render(
      <Sidebar 
        activeSection="calendar"
        setActiveSection={mockSetActiveSection}
        themeColor="default"
        themeMode="light"
      />
    )
    const sidebar = container.firstChild
    expect(sidebar).toHaveClass('w-48', 'p-3', 'border-r')
  })
})
