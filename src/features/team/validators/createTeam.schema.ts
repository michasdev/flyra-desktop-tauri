import { z } from 'zod'

export const CreateTeamSchema = z.object({
  name: z.string().min(2).max(100),
  region: z
    .string()
    .min(2)
    .max(2)
    .transform((val) => val.toUpperCase()),
  description: z.string().max(500).optional()
})

export type TCreateTeam = z.infer<typeof CreateTeamSchema>
