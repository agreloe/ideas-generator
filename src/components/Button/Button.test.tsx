import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import Button from './Button'

describe('Button', () => {
  it('renders children when not loading', () => {
    render(
      <Button onClick={vi.fn()} disabled={false} loading={false} loadingLabel="Loading...">
        Generate fun ideas
      </Button>,
    )

    expect(screen.getByRole('button', { name: 'Generate fun ideas' })).toBeInTheDocument()
  })

  it('renders loadingLabel when loading', () => {
    render(
      <Button onClick={vi.fn()} disabled={true} loading={true} loadingLabel="Loading fun ideas...">
        Generate fun ideas
      </Button>,
    )

    expect(screen.getByRole('button', { name: 'Loading fun ideas...' })).toBeInTheDocument()
  })

  it('respects disabled prop', () => {
    render(
      <Button onClick={vi.fn()} disabled={true} loading={false}>
        Submit
      </Button>,
    )

    expect(screen.getByRole('button')).toBeDisabled()
  })

  it('calls onClick when enabled and clicked', () => {
    const onClick = vi.fn()
    render(
      <Button onClick={onClick} disabled={false} loading={false}>
        Submit
      </Button>,
    )

    fireEvent.click(screen.getByRole('button'))

    expect(onClick).toHaveBeenCalledTimes(1)
  })
})
