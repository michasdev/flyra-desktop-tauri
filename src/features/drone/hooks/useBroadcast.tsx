import { useEffect, useState } from 'react'
import { useBroadcastStore, ConnectionStatus } from '@drone/stores/broadcast.store'
import { TBroadcastTopic, TTopicDataMap } from '@shared/constants/types'

// 1) Overload: single topic with droneId => returns single data or null
export function useBroadcast<K extends TBroadcastTopic>(
  topic: K,
  options: { droneId: string }
): {
  data: TTopicDataMap[K] | null
  status: ConnectionStatus
  loading: boolean
}

// 2) Overload: single topic without droneId => returns array of data or null
export function useBroadcast<K extends TBroadcastTopic>(
  topic: K,
  options?: { droneId?: undefined }
): {
  data: Array<TTopicDataMap[K]> | null
  status: ConnectionStatus
  loading: boolean
}

// 3) Overload: multiple topics => returns partial map of data
export function useBroadcast<
  K extends TBroadcastTopic,
  T extends K[]
>(
  topics: [...T],
  options?: { droneId?: string }
): {
  data: Partial<{ [P in T[number]]: 
    typeof options extends { droneId: string }
      ? TTopicDataMap[P]
      : Array<TTopicDataMap[P]> }>
  status: ConnectionStatus
  loading: boolean
}

// Implementation
export function useBroadcast(
  topicOrTopics: TBroadcastTopic | TBroadcastTopic[],
  options?: { droneId?: string }
) {
  const droneId = options?.droneId
  const topics = Array.isArray(topicOrTopics) ? topicOrTopics : [topicOrTopics]

  const status = useBroadcastStore((s) => s.status)
  const loadingMap = useBroadcastStore((s) => s.loading)
  const subscribe = useBroadcastStore((s) => s.subscribe)

  const [data, setData] = useState<any>({})

  useEffect(() => {
    const unsub = subscribe(topics, (msgs) => {
      console.log(msgs, 'data')
      setData(msgs)
    }, droneId)
    return () => unsub()
  }, [topics.join(','), droneId])

  const loading = topics.some((t) => loadingMap[t] ?? true)

  return { data, status, loading }
}