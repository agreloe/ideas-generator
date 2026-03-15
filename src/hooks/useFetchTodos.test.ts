import { act, renderHook, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { useFetchTodos } from './useFetchTodos'
import * as api from '@/services/api'

vi.mock('@/services/api')

describe('useFetchTodos', () => {
  const mockTodos = [
    { id: 1, todo: 'First', completed: false, userId: 1 },
    { id: 2, todo: 'Second', completed: false, userId: 2 },
  ]

  afterEach(() => {
    vi.clearAllMocks()
  })

  it('returns initial state before trigger', () => {
    const { result } = renderHook(() => useFetchTodos())

    expect(result.current.data).toBeNull()
    expect(result.current.hasFetched).toBe(false)
    expect(result.current.loading).toBe(false)
    expect(result.current.error).toBeNull()
    expect(result.current.disabled).toBe(false)
  })

  it('sets loading then data when fetch succeeds', async () => {
    vi.mocked(api.fetchTodos).mockResolvedValue(mockTodos)

    const { result } = renderHook(() => useFetchTodos())

    act(() => {
      result.current.trigger()
    })

    expect(result.current.loading).toBe(true)
    expect(result.current.hasFetched).toBe(true)

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
      expect(result.current.data).toEqual(mockTodos)
      expect(result.current.error).toBeNull()
    })
  })

  it('sets error when fetch fails', async () => {
    vi.mocked(api.fetchTodos).mockRejectedValue(new Error('Network error'))

    const { result } = renderHook(() => useFetchTodos())

    act(() => {
      result.current.trigger()
    })

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
      expect(result.current.error).toBe('Failed to load random ideas.')
      expect(result.current.data).toBeNull()
    })
  })

  it('does not update state after unmount', async () => {
    let resolveFetch: (value: typeof mockTodos) => void
    const fetchPromise = new Promise<typeof mockTodos>((r) => {
      resolveFetch = r
    })
    vi.mocked(api.fetchTodos).mockReturnValue(fetchPromise)

    const { result, unmount } = renderHook(() => useFetchTodos())

    act(() => {
      result.current.trigger()
    })

    unmount()

    await act(async () => {
      resolveFetch!(mockTodos)
    })

    expect(api.fetchTodos).toHaveBeenCalledTimes(1)
  })

  it('uses latest result when trigger is called twice (stale response ignored)', async () => {
    vi.mocked(api.fetchTodos)
      .mockImplementationOnce(() => new Promise(() => {}))
      .mockImplementationOnce(() => Promise.resolve([{ id: 2, todo: 'Second', completed: false, userId: 2 }]))

    const { result } = renderHook(() => useFetchTodos())

    act(() => {
      result.current.trigger()
    })

    act(() => {
      result.current.trigger()
    })

    await waitFor(() => {
      expect(result.current.data).toEqual([{ id: 2, todo: 'Second', completed: false, userId: 2 }])
    })

    expect(api.fetchTodos).toHaveBeenCalledTimes(2)
  })
})
