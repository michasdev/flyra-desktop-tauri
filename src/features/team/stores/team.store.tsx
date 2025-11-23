import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { ITeamModel } from '@team/models/team'
import { EUserRole } from '@user/models/role'

type TeamStore = {
  teams: ITeamModel[]
  setTeam: (team: ITeamModel) => void
  removeUserFromTeam: (teamName: string, userId: string) => void
  updateUserRoleInTeam: (teamName: string, userId: string, newRole: EUserRole) => void
  addUsersToTeam: (teamName: string, newUsers: any[]) => void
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
            { id: '7fd7a5a9-b993-4117-b402-4a6486fb4c5c', name: 'Ana Souza', role: EUserRole.ORG_ADMIN, isVerified: true, email: 'ana.souza@flyra.tech' },
            { id: '46b83524-84df-490a-aa2b-9e5bde571dc1', name: 'Mariana Oliveira', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'mariana.oliveira@flyra.tech' },
            { id: '97a403e2-068e-4e14-a74d-0e866745351f', name: 'Carlos Souza', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'carlos.souza@flyra.tech' },
            { id: 'd2c9f8a1-3a1b-4f2e-9b6a-1e4f9b2a7c11', name: 'Thiago Mendes', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'thiago.mendes@flyra.tech' },
            { id: 'e8b4c6f2-5d7a-4c3b-8a2d-6f0a9e1d2b22', name: 'Beatriz Lima', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'beatriz.lima@flyra.tech' }
          ]
        },
        {
          name: 'Pirituba',
          organizationName: 'Corpo de Bombeiros',
          region: 'SP',
          description: 'Equipe de Salvamento Urbano',
          users: [
            { id: '97a403e2-068e-4e14-a74d-0e866745351f', name: 'Ana Pereira', role: EUserRole.ORG_ADMIN, isVerified: true, email: 'ana.pereira@flyra.tech' },
            { id: '47a86d11-50b9-4a19-868c-1127b6b2f35e', name: 'Rafael Costa', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'rafael.costa@flyra.tech' },
            { id: 'a3f7d2c4-9b2e-4d1f-8b3c-0f6d7e9a3344', name: 'Guilherme Santos', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'guilherme.santos@flyra.tech' },
            { id: 'b1d5e6f7-2c3a-4e5b-9f8a-7c6e4b2a5566', name: 'Larissa Rocha', role: EUserRole.ORG_OPERATOR, isVerified: false, email: 'larissa.rocha@flyra.tech' }
          ]
        },
        {
          name: 'Amazonas',
          organizationName: 'Corpo de Bombeiros',
          region: 'AM',
          description: 'Equipe de Resgate Florestal',
          users: [
            { id: 'b5ac9b1d-622f-41c1-89cc-5f9fad07a050', name: 'Lucas Almeida', role: EUserRole.ORG_ADMIN, isVerified: true, email: 'lucas.almeida@flyra.tech' },
            { id: '8016acfa-7323-47bd-949d-4d464990dfbe', name: 'Fernanda Santos', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'fernanda.santos@flyra.tech' },
            { id: 'f133180e-2661-4bb7-be26-94da02172730', name: 'Pedro Rodrigues', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'pedro.rodrigues@flyra.tech' },
            { id: 'c9a7e8b2-1f3d-4a6b-8e2c-5d7f9b0a7788', name: 'Mateus Carvalho', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'mateus.carvalho@flyra.tech' },
            { id: 'd4f2b9a8-6c1e-4d7a-9b3f-2a8c5e1b9900', name: 'Isabela Nunes', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'isabela.nunes@flyra.tech' }
          ]
        }
      ],
      setTeam: (team) => set((state) => ({ teams: [...state.teams, team] })),
      removeUserFromTeam: (teamName, userId) =>
        set((state) => ({
          teams: state.teams.map((team) =>
            team.name === teamName
              ? {
                  ...team,
                  users: team.users.filter((user) => user.id !== userId)
                }
              : team
          )
        })),
      updateUserRoleInTeam: (teamName, userId, newRole) =>
        set((state) => ({
          teams: state.teams.map((team) =>
            team.name === teamName
              ? {
                  ...team,
                  users: team.users.map((user) =>
                    user.id === userId
                      ? { ...user, role: newRole }
                      : user
                  )
                }
              : team
          )
        })),
        addUsersToTeam: (teamName, newUsers) =>
          set((state) => ({
            teams: state.teams.map((team) =>
              team.name === teamName
                ? {
                    ...team,
                    users: [
                      ...team.users.filter(
                        (existingUser) =>
                          !newUsers.some((u) => u.id === existingUser.id)
                      ),
                      ...newUsers
                    ]
                  }
                : team
          )
    }))
    }),{
      name: 'team-store',
      storage: createJSONStorage(() => localStorage)
    }
  )
)
