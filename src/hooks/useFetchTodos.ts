import { useCallback, useEffect, useRef, useState } from 'react'
import type { Todo } from '@/types/todo'
import { fetchTodos } from '@/services/api'

const DISABLE_DURATION_MS = 2000

export function useFetchTodos() {
  const [data, setData] = useState<Todo[] | null>(null)
  const [hasFetched, setHasFetched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [disabled, setDisabled] = useState(false)

  const abortControllerRef = useRef<AbortController | null>(null)
  const mountedRef = useRef(true)
  const disableTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
      if (abortControllerRef.current) abortControllerRef.current.abort()
      if (disableTimeoutRef.current) clearTimeout(disableTimeoutRef.current)
    }
  }, [])

  const trigger = useCallback(async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
    const controller = new AbortController()
    abortControllerRef.current = controller

    setHasFetched(true)
    setDisabled(true)
    setLoading(true)
    setError(null)

    if (disableTimeoutRef.current) {
      clearTimeout(disableTimeoutRef.current)
    }
    disableTimeoutRef.current = setTimeout(() => {
      disableTimeoutRef.current = null
      if (mountedRef.current) setDisabled(false)
    }, DISABLE_DURATION_MS)

    try {
      const result = await fetchTodos(controller.signal)
      if (!mountedRef.current) return
      setData(result)
    } catch (err) {
      if (!mountedRef.current) return
      if (err instanceof Error && err.name === 'AbortError') return
      setError('Failed to load random ideas.')
    } finally {
      if (disableTimeoutRef.current) {
        clearTimeout(disableTimeoutRef.current)
        disableTimeoutRef.current = null
      }
      if (mountedRef.current) {
        setLoading(false)
        setDisabled(false)
      }
    }
  }, [])

  return { data, hasFetched, loading, error, disabled, trigger }
}
