import { e7 } from '@/lib/utils'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  name: string
}

interface UserStore {
  user: User | null
  favourites: string[] // array of saleIds
  setUser: (user: User | null) => void
  setFavourites: (ids: string[]) => void
  toggleFavourite: (id: string) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      user: {
        id: e7(),
        name: 'Guest',
      },
      favourites: [],
      setUser: (user) => set({ user }),
      setFavourites: (ids) => set({ favourites: ids }),
      toggleFavourite: (id) => {
        const current = get().favourites
        if (current.includes(id)) {
          set({ favourites: current.filter((favId) => favId !== id) })
        } else {
          set({ favourites: [...current, id] })
        }
      },
    }),
    {
      name: 'user-storage', // name of the item in storage
    },
  ),
)
