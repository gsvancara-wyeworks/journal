import { render } from '@testing-library/react'
import Emoji from '../Emoji'

describe('Emoji', () => {
  it('renders emoji with default size', () => {
    const { container } = render(<Emoji name="journal" />)
    const span = container.querySelector('span')
    expect(span).toHaveTextContent('📒')
    expect(span).toHaveClass('text-base')
    expect(span).toHaveAttribute('role', 'img')
    expect(span).toHaveAttribute('aria-label', 'journal')
  })

  it('renders emoji with small size', () => {
    const { container } = render(<Emoji name="calendar" size="sm" />)
    const span = container.querySelector('span')
    expect(span).toHaveTextContent('📅')
    expect(span).toHaveClass('text-sm')
  })

  it('renders emoji with large size', () => {
    const { container } = render(<Emoji name="settings" size="lg" />)
    const span = container.querySelector('span')
    expect(span).toHaveTextContent('⚙️')
    expect(span).toHaveClass('text-lg')
  })

  it('applies custom className', () => {
    const { container } = render(<Emoji name="sun" className="mr-2" />)
    const span = container.querySelector('span')
    expect(span).toHaveClass('mr-2')
  })

  it('renders all available emojis', () => {
    const emojis = ['journal', 'calendar', 'settings', 'sun', 'moon']
    emojis.forEach(name => {
      const { container } = render(<Emoji name={name} />)
      const span = container.querySelector('span')
      expect(span).toBeInTheDocument()
    })
  })
})
