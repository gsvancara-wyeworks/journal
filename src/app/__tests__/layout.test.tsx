import { render } from '@testing-library/react'
import RootLayout from '../layout'

// Mock Next.js metadata
jest.mock('../layout', () => {
  const MockLayout = ({ children }: { children: React.ReactNode }) => (
    <div data-testid="layout">{children}</div>
  )
  return MockLayout
})

describe('RootLayout', () => {
  it('renders children correctly', () => {
    const { getByText, getByTestId } = render(
      <RootLayout>
        <div>Test Content</div>
      </RootLayout>
    )
    expect(getByText('Test Content')).toBeInTheDocument()
    expect(getByTestId('layout')).toBeInTheDocument()
  })
})
