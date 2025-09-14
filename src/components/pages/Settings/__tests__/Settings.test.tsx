import { render, fireEvent } from '@testing-library/react'
import Settings from '../Settings'

describe('Settings', () => {
  const mockSetThemeColor = jest.fn()
  const mockSetThemeMode = jest.fn()

  beforeEach(() => {
    mockSetThemeColor.mockClear()
    mockSetThemeMode.mockClear()
  })

  it('renders settings title with emoji', () => {
    const { getByText } = render(
      <Settings 
        themeColor="default" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(getByText('Settings')).toBeInTheDocument()
    expect(getByText('⚙️')).toBeInTheDocument()
  })

  it('renders mode and color theme sections', () => {
    const { getByText } = render(
      <Settings 
        themeColor="default" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(getByText('Mode')).toBeInTheDocument()
    expect(getByText('Color Theme')).toBeInTheDocument()
  })

  it('calls setThemeMode when light button clicked', () => {
    const { getByText } = render(
      <Settings 
        themeColor="default" 
        setThemeColor={mockSetThemeColor}
        themeMode="dark"
        setThemeMode={mockSetThemeMode}
      />
    )
    fireEvent.click(getByText('☀️ Light'))
    expect(mockSetThemeMode).toHaveBeenCalledWith('light')
  })

  it('calls setThemeMode when dark button clicked', () => {
    const { getByText } = render(
      <Settings 
        themeColor="default" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    fireEvent.click(getByText('🌙 Dark'))
    expect(mockSetThemeMode).toHaveBeenCalledWith('dark')
  })

  it('calls setThemeColor when default button clicked', () => {
    const { getByText } = render(
      <Settings 
        themeColor="pink" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    fireEvent.click(getByText('🟡 Default'))
    expect(mockSetThemeColor).toHaveBeenCalledWith('default')
  })

  it('calls setThemeColor when pink button clicked', () => {
    const { getByText } = render(
      <Settings 
        themeColor="default" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    fireEvent.click(getByText('🌸 Pink'))
    expect(mockSetThemeColor).toHaveBeenCalledWith('pink')
  })

  it('calls setThemeColor when blue button clicked', () => {
    const { getByText } = render(
      <Settings 
        themeColor="default" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    fireEvent.click(getByText('🔵 Blue'))
    expect(mockSetThemeColor).toHaveBeenCalledWith('blue')
  })

  it('calls setThemeColor when green button clicked', () => {
    const { getByText } = render(
      <Settings 
        themeColor="default" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    fireEvent.click(getByText('🟢 Green'))
    expect(mockSetThemeColor).toHaveBeenCalledWith('green')
  })

  it('resets both settings when reset button clicked', () => {
    const { getByText } = render(
      <Settings 
        themeColor="pink" 
        setThemeColor={mockSetThemeColor}
        themeMode="dark"
        setThemeMode={mockSetThemeMode}
      />
    )
    fireEvent.click(getByText('🔄 Reset to Default'))
    expect(mockSetThemeMode).toHaveBeenCalledWith('light')
    expect(mockSetThemeColor).toHaveBeenCalledWith('default')
  })

  it('shows active state for current light mode', () => {
    const { getByText } = render(
      <Settings 
        themeColor="default" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(getByText('☀️ Light')).toHaveClass('bg-blue-200')
  })

  it('shows active state for current dark mode', () => {
    const { getByText } = render(
      <Settings 
        themeColor="default" 
        setThemeColor={mockSetThemeColor}
        themeMode="dark"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(getByText('🌙 Dark')).toHaveClass('bg-gray-700')
  })

  it('shows active state for current default color', () => {
    const { getByText } = render(
      <Settings 
        themeColor="default" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(getByText('🟡 Default')).toHaveClass('bg-yellow-200')
  })

  it('shows active state for current pink color', () => {
    const { getByText } = render(
      <Settings 
        themeColor="pink" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(getByText('🌸 Pink')).toHaveClass('bg-pink-300')
  })

  it('shows active state for current blue color', () => {
    const { getByText } = render(
      <Settings 
        themeColor="blue" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(getByText('🔵 Blue')).toHaveClass('bg-blue-300')
  })

  it('shows active state for current green color', () => {
    const { getByText } = render(
      <Settings 
        themeColor="green" 
        setThemeColor={mockSetThemeColor}
        themeMode="light"
        setThemeMode={mockSetThemeMode}
      />
    )
    expect(getByText('🟢 Green')).toHaveClass('bg-green-300')
  })
})
