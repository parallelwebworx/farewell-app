import { useEffect, useRef, useState, useCallback } from 'react'

const WS_BASE = import.meta.env.VITE_WS_BASE_URL ?? 'ws://localhost:8000'

interface PresenceEvent {
  type: 'presence_update'
  user_name: string
  action: 'joined' | 'left'
}

export function usePresence(cardId: string, token: string) {
  const [activeUsers, setActiveUsers] = useState<string[]>([])
  const wsRef = useRef<WebSocket | null>(null)

  const connect = useCallback(() => {
    if (!cardId || !token) return
    const url = `${WS_BASE}/ws/card/${cardId}/?token=${token}`
    const ws = new WebSocket(url)
    wsRef.current = ws

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data) as PresenceEvent
        if (data.type === 'presence_update') {
          setActiveUsers((prev) => {
            if (data.action === 'joined') {
              return prev.includes(data.user_name) ? prev : [...prev, data.user_name]
            }
            return prev.filter((u) => u !== data.user_name)
          })
        }
      } catch {
        // ignore parse errors
      }
    }

    ws.onclose = () => {
      setTimeout(connect, 3000)
    }
  }, [cardId, token])

  useEffect(() => {
    connect()
    return () => {
      wsRef.current?.close()
    }
  }, [connect])

  return { activeUsers }
}
