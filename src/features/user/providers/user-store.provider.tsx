import { createContext, useRef, type ReactNode } from 'react'
import { userStore } from '@user/stores/user.store'

export const UserStoreContext = createContext<typeof userStore | undefined>(undefined)

export interface UserStoreProviderProps {
  children: ReactNode
}

export const UserStoreProvider = ({ children }: UserStoreProviderProps) => {
  const storeRef = useRef<typeof userStore>(userStore) // Inicializa corretamente

  return <UserStoreContext.Provider value={storeRef.current}>{children}</UserStoreContext.Provider>
}
