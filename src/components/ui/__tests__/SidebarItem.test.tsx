import { render, fireEvent } from '@testing-library/react'
import SidebarItem from '../SidebarItem'

describe('SidebarItem', () => {
  const mockOnClick = jest.fn()

  beforeEach(() => {
    mockOnClick.mockClear()
  })

  it('renders with string label', () => {
    const { getByText } = render(
      <SidebarItem 
        label="Test Item" 
        isActive={false} 
        onClick={mockOnClick}
        themeColor="default"
        themeMode="light"
      />
    )
    expect(getByText('Test Item')).toBeInTheDocument()
  })

  it('renders with ReactNode label', () => {
    const { getByText } = render(
      <SidebarItem 
        label={<span>React Node</span>} 
        isActive={false} 
        onClick={mockOnClick}
        themeColor="default"
        themeMode="light"
      />
    )
    expect(getByText('React Node')).toBeInTheDocument()
  })

  it('calls onClick when clicked', () => {
    const { getByRole } = render(
      <SidebarItem 
        label="Test" 
        isActive={false} 
        onClick={mockOnClick}
        themeColor="default"
        themeMode="light"
      />
    )
    fireEvent.click(getByRole('button'))
    expect(mockOnClick).toHaveBeenCalledTimes(1)
  })

  it('applies active class for default light theme', () => {
    const { getByRole } = render(
      <SidebarItem 
        label="Test" 
        isActive={true} 
        onClick={mockOnClick}
        themeColor="default"
        themeMode="light"
      />
    )
    expect(getByRole('button')).toHaveClass('bg-yellow-200')
  })

  it('applies active class for default dark theme', () => {
    const { getByRole } = render(
      <SidebarItem 
        label="Test" 
        isActive={true} 
        onClick={mockOnClick}
        themeColor="default"
        themeMode="dark"
      />
    )
    expect(getByRole('button')).toHaveClass('bg-gray-700')
  })

  it('applies active class for pink light theme', () => {
    const { getByRole } = render(
      <SidebarItem 
        label="Test" 
        isActive={true} 
        onClick={mockOnClick}
        themeColor="pink"
        themeMode="light"
      />
    )
    expect(getByRole('button')).toHaveClass('bg-pink-200')
  })

  it('applies active class for pink dark theme', () => {
    const { getByRole } = render(
      <SidebarItem 
        label="Test" 
        isActive={true} 
        onClick={mockOnClick}
        themeColor="pink"
        themeMode="dark"
      />
    )
    expect(getByRole('button')).toHaveClass('bg-pink-800')
  })

  it('applies active class for blue light theme', () => {
    const { getByRole } = render(
      <SidebarItem 
        label="Test" 
        isActive={true} 
        onClick={mockOnClick}
        themeColor="blue"
        themeMode="light"
      />
    )
    expect(getByRole('button')).toHaveClass('bg-blue-200')
  })

  it('applies active class for blue dark theme', () => {
    const { getByRole } = render(
      <SidebarItem 
        label="Test" 
        isActive={true} 
        onClick={mockOnClick}
        themeColor="blue"
        themeMode="dark"
      />
    )
    expect(getByRole('button')).toHaveClass('bg-blue-800')
  })

  it('applies active class for green light theme', () => {
    const { getByRole } = render(
      <SidebarItem 
        label="Test" 
        isActive={true} 
        onClick={mockOnClick}
        themeColor="green"
        themeMode="light"
      />
    )
    expect(getByRole('button')).toHaveClass('bg-green-200')
  })

  it('applies active class for green dark theme', () => {
    const { getByRole } = render(
      <SidebarItem 
        label="Test" 
        isActive={true} 
        onClick={mockOnClick}
        themeColor="green"
        themeMode="dark"
      />
    )
    expect(getByRole('button')).toHaveClass('bg-green-800')
  })

  it('does not apply active class when not active', () => {
    const { getByRole } = render(
      <SidebarItem 
        label="Test" 
        isActive={false} 
        onClick={mockOnClick}
        themeColor="default"
        themeMode="light"
      />
    )
    const button = getByRole('button')
    expect(button).not.toHaveClass('bg-yellow-200')
    expect(button).not.toHaveClass('bg-gray-700')
    expect(button).not.toHaveClass('bg-pink-200')
    expect(button).not.toHaveClass('bg-pink-800')
    expect(button).not.toHaveClass('bg-blue-200')
    expect(button).not.toHaveClass('bg-blue-800')
    expect(button).not.toHaveClass('bg-green-200')
    expect(button).not.toHaveClass('bg-green-800')
  })
})
