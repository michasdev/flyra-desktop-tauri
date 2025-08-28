import { create } from 'zustand'
import socket from '@shared/services/ws-client.service'
import { BroadcastMessage, TBroadcastTopic, TTopicDataMap } from '@shared/constants/types'

export type ConnectionStatus = 'connecting' | 'connected' | 'offline'

interface BroadcastStore {
  status: ConnectionStatus
  messages: Partial<Record<TBroadcastTopic, Record<string, BroadcastMessage>>>
  loading: Record<TBroadcastTopic, boolean>
  connect: () => void
  subscribe: <K extends TBroadcastTopic>(
    topics: K[] | K,
    cb: (msgs: Partial<Record<K, TTopicDataMap[K]>>) => void,
    droneId?: string
  ) => () => void
}
// @ts-ignore
export const useBroadcastStore = create<BroadcastStore>((set, get) => {
  // listeners keyed by subscription id
  const listeners = new Map<string, () => void>()
  // init connection status
  set({ status: 'offline', messages: {}, loading: {} as Record<TBroadcastTopic, boolean> })

  // socket event handlers
  socket.on('connect', () => set({ status: 'connected' }))
  socket.on('disconnect', () => set({ status: 'offline' }))
  socket.on('reconnect_attempt', () => set({ status: 'connecting' }))

  const handleMessage = (msg: BroadcastMessage) => {
    const { topic, droneId } = msg
    set((state) => ({
      messages: {
        ...state.messages,
        [topic]: {
          ...state.messages[topic],
          [droneId]: msg,
        },
      },
      loading: {
        ...state.loading,
        [topic]: false,
      },
    }))
  }

  socket.on('data', handleMessage)

  function connect() {
    if (get().status === 'offline') {
      set({ status: 'connecting' })
      socket.connect()
    }
  }

  function subscribe<K extends TBroadcastTopic>(
    topics: K[] | K,
    cb: (msgs: Partial<Record<K, TTopicDataMap[K]>>) => void,
    droneId?: string
  ) {
    const keys = Array.isArray(topics) ? topics : [topics]
    // initialize loading flags
    keys.forEach((t) => get().loading[t] === undefined && set((s) => ({
      loading: { ...s.loading, [t]: true }
    })))

    // callback on new messages
    const handler = (msg: BroadcastMessage) => {
      if (!keys.includes(msg.topic as K)) return
      if (droneId && msg.droneId !== droneId) return
      const current = get().messages as Record<any, any>
      // build data map for keys
      const dataMap = keys.reduce((acc, t) => {
        const topicMsgs = current[t as TBroadcastTopic] || {}
        if (droneId) {
          const m = topicMsgs[droneId]
          if (m) acc[t] = m.data
        } else {
           //if multiple drones, last by any? take all? here we send last for each drone
           // @ts-ignore
           acc[t] = Object.values(topicMsgs).map((m: BroadcastMessage) => m.data) as any
          }
        return acc
      }, {} as Partial<Record<K, TTopicDataMap[K]>>)
      cb(dataMap)
    }

    socket.on('data', handler)
    connect()

    // store unsubscribe
    const subKey = `${keys.join(',')}:${droneId || 'all'}`
    listeners.set(subKey, () => socket.off('data', handler))

    return () => {
      listeners.get(subKey)?.()
      listeners.delete(subKey)
    }
  }

  return { status: 'offline', messages: {}, loading: {}, connect, subscribe }
})