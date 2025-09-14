import { render } from '@testing-library/react'
import Calendar from '../Calendar'

describe('Calendar', () => {
  it('renders calendar title with emoji', () => {
    const { getByText } = render(<Calendar />)
    expect(getByText('Calendar')).toBeInTheDocument()
    expect(getByText('📅')).toBeInTheDocument()
  })

  it('renders placeholder text', () => {
    const { getByText } = render(<Calendar />)
    expect(getByText('Your calendar view will go here.')).toBeInTheDocument()
  })

  it('applies correct heading styles', () => {
    const { getByText } = render(<Calendar />)
    const heading = getByText('Calendar').closest('h2')
    expect(heading).toHaveClass('text-xl', 'font-light')
  })
})
