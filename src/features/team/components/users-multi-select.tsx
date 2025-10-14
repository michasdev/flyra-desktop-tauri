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

type User = {
  id: string
  name: string
}

const userOptions: User[] = [
  { id: '1', name: 'Ana Souza' },
  { id: '2', name: 'Bruno Oliveira' },
  { id: '3', name: 'Carla Silva' },
  { id: '4', name: 'Diego Santos' },
  { id: '5', name: 'Eduarda Lima' },
  { id: '6', name: 'Felipe Costa' },
  { id: '7', name: 'Gabriela Rocha' },
  { id: '8', name: 'Henrique Alves' },
  { id: '9', name: 'Isabela Martins' }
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
