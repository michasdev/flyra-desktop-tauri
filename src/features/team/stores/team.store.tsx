import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { ITeamModel } from '@team/models/team'

type TeamStore = {
  teams: ITeamModel[]
  setTeam: (team: ITeamModel) => void
}

export const useTeamStore = create<TeamStore>()(
  persist(
    (set) => ({
      teams: [
        {
          name: 'Jaraguá',
          organizationName: 'Corpo de Bombeiros',
          region: 'SP',
          description: 'Equipe de Resposta Rápida',
          users: [
            { id: 'user1', name: 'User One' },
            { id: 'user2', name: 'User Two' },
            { id: 'user3', name: 'User Three' }
          ]
        },
        {
          name: 'Pirituba',
          organizationName: 'Corpo de Bombeiros',
          region: 'SP',
          description: 'Equipe de Salvamento Urbano',
          users: [
            { id: 'user4', name: 'User Four' },
            { id: 'user5', name: 'User Five' }
          ]
        },
        {
          name: 'Amazonas',
          organizationName: 'Corpo de Bombeiros',
          region: 'AM',
          description: 'Equipe de Resgate Florestal',
          users: [
            { id: 'user6', name: 'User Six' },
            { id: 'user7', name: 'User Seven' },
            { id: 'user8', name: 'User Eight' }
          ]
        }
      ],
      setTeam: (team) => set((state) => ({ teams: [...state.teams, team] }))
    }),
    {
      name: 'team-store',
      storage: createJSONStorage(() => localStorage)
    }
  )
)
