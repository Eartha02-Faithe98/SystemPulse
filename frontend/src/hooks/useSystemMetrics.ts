import { useState, useEffect, useRef, useCallback } from 'react'
import type { SystemMetrics } from '../types/metrics'

const WS_URL = 'ws://localhost:8000/ws/system-realtime'
const MAX_DATA_POINTS = 60

export function useSystemMetrics() {
  const [latest, setLatest] = useState<SystemMetrics | null>(null)
  const [history, setHistory] = useState<SystemMetrics[]>([])
  const [connected, setConnected] = useState(false)
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isMounted = useRef(true)
  const watchedPidRef = useRef<number | null>(null)

  const connect = useCallback(() => {
    if (!isMounted.current) return

    const ws = new WebSocket(WS_URL)
    wsRef.current = ws

    ws.onopen = () => {
      if (!isMounted.current) return
      setConnected(true)
      // Re-send watched PID after reconnect
      if (watchedPidRef.current !== null) {
        ws.send(JSON.stringify({ action: 'watch', pid: watchedPidRef.current }))
      }
    }

    ws.onmessage = (event: MessageEvent) => {
      if (!isMounted.current) return
      const data: SystemMetrics = JSON.parse(event.data as string)
      setLatest(data)
      setHistory(prev => {
        const next = [...prev, data]
        return next.length > MAX_DATA_POINTS ? next.slice(-MAX_DATA_POINTS) : next
      })
    }

    ws.onclose = () => {
      if (!isMounted.current) return
      setConnected(false)
      reconnectTimer.current = setTimeout(connect, 3000)
    }

    ws.onerror = () => ws.close()
  }, [])

  const watchProcess = useCallback((pid: number | null) => {
    watchedPidRef.current = pid
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      const msg = pid !== null
        ? JSON.stringify({ action: 'watch', pid })
        : JSON.stringify({ action: 'unwatch' })
      wsRef.current.send(msg)
    }
  }, [])

  useEffect(() => {
    isMounted.current = true
    connect()
    return () => {
      isMounted.current = false
      if (reconnectTimer.current) clearTimeout(reconnectTimer.current)
      wsRef.current?.close()
    }
  }, [connect])

  return { latest, history, connected, watchProcess }
}
