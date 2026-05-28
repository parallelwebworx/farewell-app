import { useEffect, useRef, useState, useCallback } from 'react'
import { Contribution } from '../api/cards'

const WS_BASE = import.meta.env.VITE_WS_BASE_URL ?? 'ws://localhost:8000'

export function useLivePreview(cardId: string, token: string, initialContributions: Contribution[] = []) {
  const [contributions, setContributions] = useState<Contribution[]>(initialContributions)
  const wsRef = useRef<WebSocket | null>(null)

  const connect = useCallback(() => {
    if (!cardId || !token) return
    const url = `${WS_BASE}/ws/card/${cardId}/?token=${token}`
    const ws = new WebSocket(url)
    wsRef.current = ws

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        if (data.type === 'preview_update' && Array.isArray(data.contributions)) {
          setContributions(data.contributions as Contribution[])
        }
      } catch {
        // ignore
      }
    }

    ws.onclose = () => {
      setTimeout(connect, 3000)
    }
  }, [cardId, token])

  useEffect(() => {
    connect()
    return () => wsRef.current?.close()
  }, [connect])

  useEffect(() => {
    setContributions(initialContributions)
  }, [initialContributions.length]) // eslint-disable-line react-hooks/exhaustive-deps

  return { contributions }
}
