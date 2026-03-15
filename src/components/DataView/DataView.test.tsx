import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import DataView from './DataView'

const defaultProps = {
  loadingMessage: 'Loading...',
  emptyMessage: 'No items.',
  renderItem: (item: { id: number; text: string }) => item.text,
  keyExtractor: (item: { id: number; text: string }) => item.id,
}

describe('DataView', () => {
  it('renders loading state', () => {
    render(
      <DataView<{ id: number; todo: string }>
        items={null}
        loading={true}
        error={null}
        hasFetched={false}
        loadingMessage="Loading fun ideas..."
        emptyMessage="No fun ideas available."
        renderItem={(item) => item.todo}
        keyExtractor={(item) => item.id}
      />,
    )

    expect(screen.getByRole('status')).toHaveTextContent('Loading fun ideas...')
  })

  it('renders error state', () => {
    render(
      <DataView
        items={null}
        loading={false}
        error="Failed to load random ideas."
        hasFetched={true}
        {...defaultProps}
      />,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Failed to load random ideas.')
  })

  it('renders nothing before the first fetch', () => {
    const { container } = render(
      <DataView items={null} loading={false} error={null} hasFetched={false} {...defaultProps} />,
    )

    expect(container.firstChild).toBeNull()
  })

  it('renders empty message when there are no items', () => {
    render(
      <DataView items={[]} loading={false} error={null} hasFetched={true} {...defaultProps} />,
    )

    expect(screen.getByText('No items.')).toBeInTheDocument()
  })

  it('renders items as a list using renderItem and keyExtractor', () => {
    const items = [
      { id: 1, text: 'Research a topic interested in' },
      { id: 2, text: 'Shop at support local farmers market' },
    ]
    render(
      <DataView
        items={items}
        loading={false}
        error={null}
        hasFetched={true}
        loadingMessage="Loading..."
        emptyMessage="No items."
        renderItem={(item) => item.text}
        keyExtractor={(item) => item.id}
      />,
    )

    expect(screen.getByRole('list')).toBeInTheDocument()
    expect(screen.getByText('Research a topic interested in')).toBeInTheDocument()
    expect(screen.getByText('Shop at support local farmers market')).toBeInTheDocument()
  })
})
