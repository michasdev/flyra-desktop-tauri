export interface ITeamModel {
  name: string
  organizationName: string
  region: string
  description?: string
  logo?: string
  users: {
    id: string
    name: string
    role: string
    isVerified: boolean
    email: string
  }[]
}
