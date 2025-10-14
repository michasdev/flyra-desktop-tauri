import { Button } from '@shared/components/ui/button'
import { Input } from '@shared/components/ui/input'
import { Label } from '@shared/components/ui/label'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CreateTeamSchema, TCreateTeam } from '@team/validators/createTeam.schema'
import { UsersMultiSelect } from '@team/components/users-multi-select'
import { useState } from 'react'
import { useTeamStore } from '@team/stores/team.store'

export default function CreateTeamForm({ onCreated }: { onCreated?: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<TCreateTeam>({
    resolver: zodResolver(CreateTeamSchema)
  })

  const [users, setUsers] = useState<any[]>([])
  const { setTeam } = useTeamStore()

  const onSubmit = (data: TCreateTeam) => {
    // setTeam({ ...data, users, organizationName: user?.organizationName || '' }) // a store do user não o nome da org
    setTeam({ ...data, users, organizationName: "Corpo de Bombeiros" })
    if (onCreated) onCreated()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md flex flex-col gap-3">
      <span>
        <Label htmlFor="team-name">Nome da Equipe</Label>
        <Input id="team-name" type="text" {...register('name')} />
        {errors.name && <span>{errors.name.message}</span>}
      </span>
      <span>
        <Label htmlFor="team-description">Descrição da Equipe</Label>
        <Input id="team-description" type="text" {...register('description')} />
        {errors.description && <span>{errors.description.message}</span>}
      </span>
      <span>
        <Label htmlFor="team-region">Região da Equipe</Label>
        <Input id="team-region" type="text" {...register('region')} />
        {errors.region && <span>{errors.region.message}</span>}
      </span>
      <span>
        <Label>Usuários da Equipe</Label>
        <UsersMultiSelect id={users} onChange={setUsers} />
      </span>
      <Button className="mt-4">Criar Equipe</Button>
    </form>
  )
}
