import * as React from 'react'
import { Check, ChevronsUpDown } from 'lucide-react'

import { cn } from '@shared/lib/utils.ts'
import { Button } from '@shared/components/ui/button.tsx'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from '@shared/components/ui/command.tsx'
import { Popover, PopoverContent, PopoverTrigger } from '@shared/components/ui/popover.tsx'
import { EUserRole } from '@user/models/role'

type User = {
  id: string
  name: string
  role: EUserRole
  isVerified?: Boolean
  email: string
}

const userOptions: User[] = [
  { id: '7fd7a5a9-b993-4117-b402-4a6486fb4c5c', name: 'Ana Souza', role: EUserRole.ORG_ADMIN, isVerified: true, email: 'ana.souza@flyra.tech' },
  { id: 'ca495ed1-464a-4dd6-b67f-32eae052d3a8', name: 'Bruno Oliveira', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'bruno.oliveira@flyra.tech' },
  { id: '40c3c91c-322e-4653-967f-d10f5c4f61bc', name: 'Carla Silva', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'carla.silva@flyra.tech' },
  { id: 'c2380a19-4566-48d9-95bc-fa0f9223bdde', name: 'Diego Santos', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'diego.santos@flyra.tech' },
  { id: 'f5d2fdbc-3466-4ee1-9c46-93ac9cdd37af', name: 'Eduarda Lima', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'eduarda.lima@flyra.tech' },
  { id: '3cba8588-7703-4714-8971-3e71eb9be3c2', name: 'Felipe Costa', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'felipe.costa@flyra.tech' },
  { id: '7658fd79-797e-4813-9a68-20bc6ed9512a', name: 'Gabriela Rocha', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'gabriela.rocha@flyra.tech' },
  { id: 'bf5cb95e-8257-43fb-8f87-da98ec07ea75', name: 'Henrique Alves', role: EUserRole.ORG_OBSERVER, isVerified: false, email: 'henrique.alves@flyra.tech' },
  { id: 'd251b6af-ed06-4572-b623-25bc30001c27', name: 'Isabela Martins', role: EUserRole.ORG_OBSERVER, isVerified: false, email: 'isabela.martins@flyra.tech' },
  { id: 'a1b2c3d4-e5f6-7a8b-9c0d-111111111111', name: 'João Pereira', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'joao.pereira@flyra.tech' },
  { id: 'b2c3d4e5-f6a7-8b9c-0d1e-222222222222', name: 'Katarina Silva', role: EUserRole.ORG_OBSERVER, isVerified: false, email: 'katarina.silva@flyra.tech' },
  { id: 'c3d4e5f6-a7b8-9c0d-1e2f-333333333333', name: 'Lucas Mendes', role: EUserRole.ORG_OPERATOR, isVerified: true, email: 'lucas.mendes@flyra.tech' },
  { id: 'd4e5f6a7-b8c9-0d1e-2f3a-444444444444', name: 'Mariana Alves', role: EUserRole.ORG_ADMIN, isVerified: true, email: 'mariana.alves@flyra.tech' },
  { id: 'e5f6a7b8-c9d0-1e2f-3a4b-555555555555', name: 'Rafael Gomes', role: EUserRole.ORG_OBSERVER, isVerified: false, email: 'rafael.gomes@flyra.tech' },
]

export function UsersMultiSelect({
  id,
  onChange
}: {
  id: User[]
  onChange: (users: User[]) => void
}) {
  const [open, setOpen] = React.useState(false)

  const toggleUser = (user: User) => {
    if (id.some((u) => u.id === user.id)) {
      onChange(id.filter((u) => u.id !== user.id))
    } else {
      onChange([...id, user])
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full h-fit justify-between whitespace-normal break-words"
        >
          <span className="flex-1 text-left">
            {id.length > 0 ? id.map((u) => u.name).join(', ') : 'Selecione os usuários...'}
          </span>
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0">
        <Command className="max-h-60 overflow-y-auto">
          <CommandInput className="border-0 outline-none" placeholder="Buscar usuário..." />
          <CommandList>
            <CommandEmpty>Nenhum usuário encontrado.</CommandEmpty>
            <CommandGroup>
              {userOptions.map((user) => (
                <CommandItem key={user.id} onSelect={() => toggleUser(user)}>
                  <Check
                    className={cn(
                      'mr-2 h-4 w-4',
                      id.some((u) => u.id === user.id) ? 'opacity-100' : 'opacity-0'
                    )}
                  />
                  {user.name}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
