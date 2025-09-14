import { render } from '@testing-library/react'
import MainContent from '../MainContent'

describe('MainContent', () => {
  const mockSetThemeColor = jest.fn()
  const mockSetThemeMode = jest.fn()

  beforeEach(() => {
    mockSetThemeColor.mockClear()
    mockSetThemeMode.mockClear()
  })

  it('renders Calendar when activeSection is calendar', () => {
    const { getByText } = render(
      <MainContent 
        activeSection="calendar"
        themeColor="default"
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(getByText('Calendar')).toBeInTheDocument()
    expect(getByText('Your calendar view will go here.')).toBeInTheDocument()
  })

  it('renders Settings when activeSection is settings', () => {
    const { getByText } = render(
      <MainContent 
        activeSection="settings"
        themeColor="default"
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(getByText('Settings')).toBeInTheDocument()
    expect(getByText('Mode')).toBeInTheDocument()
  })

  it('does not render Calendar when activeSection is settings', () => {
    const { queryByText } = render(
      <MainContent 
        activeSection="settings"
        themeColor="default"
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(queryByText('Your calendar view will go here.')).not.toBeInTheDocument()
  })

  it('does not render Settings when activeSection is calendar', () => {
    const { queryByText } = render(
      <MainContent 
        activeSection="calendar"
        themeColor="default"
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(queryByText('Mode')).not.toBeInTheDocument()
  })

  it('applies correct styling classes', () => {
    const { container } = render(
      <MainContent 
        activeSection="calendar"
        themeColor="default"
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    const mainContent = container.firstChild
    expect(mainContent).toHaveClass('flex-1', 'p-8')
  })
})
