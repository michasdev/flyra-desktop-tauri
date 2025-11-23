import { Button } from "@shared/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogTrigger } from "@shared/components/ui/dialog";
import { Separator } from "@shared/components/ui/separator";
import { DataTableTeam } from "@team/components/data-table-team";
import { UsersMultiSelect } from "@team/components/users-multi-select";
import { useTeamStore } from "@team/stores/team.store";
import { Plus, UserPlus } from 'lucide-react';
import { useState } from "react";
import { toast } from "sonner";

export default function TeamPage() {
  const teams = useTeamStore((state) => state.teams);
  const refresh = useTeamStore((s) => JSON.stringify(s.teams))
  const [users, setUsers] = useState<any[]>([])
  const { addUsersToTeam } = useTeamStore()

  return (
    <div className="flex w-full flex-col items-center mt-2">
      {teams.map((team, i) => {
        const teamData = [...team.users]
          .sort((a, b) =>
            (a.name ?? '').localeCompare(b.name ?? '', 'pt-BR', { sensitivity: 'base', ignorePunctuation: true })
          )
          .map((user) => ({
            id: user.id,
            header: user.name,
            type: user.role,
            status: user.isVerified ? 'Verificado' : 'Não Verificado',
            target: team.name,
            limit: '',
            reviewer: user.email,
          }));

        return (
          <div key={team.name} className="w-full flex flex-col items-center">
            {i > 0 && <Separator className="mb-6" />}
            <span className="flex justify-center items-center text-2xl w-full">
              <h2 className="text-lg font-semibold mb-1">{team.name}</h2>
              <Dialog>
                <DialogTrigger asChild>
                  <UserPlus className="absolute right-10 size-5 rounded-full cursor-pointer text-primary-foreground" />
                </DialogTrigger>
                <DialogContent>
                 <div className="p-4">
                   <h3 className="text-lg font-medium mb-3">Adicionar usuário à equipe <strong>{team.name}</strong></h3>
                   <UsersMultiSelect id={users} onChange={setUsers} />
                   <div className="mt-4 flex gap-2 justify-end">
                     <DialogClose asChild>
                       <Button variant="ghost">Cancelar</Button>
                     </DialogClose>
                     <DialogClose asChild>
                       <Button
                         variant="default"
                         onClick={() => {
                          addUsersToTeam(team.name, users);
                          toast.success(`Usuários adicionados à equipe ${team.name} com sucesso!`);
                          setUsers([]); 
                         }}
                       >
                          Salvar
                        </Button> 
                     </DialogClose>
                   </div>
                 </div>
               </DialogContent>
              </Dialog>
            </span>
              <div className="w-full">
                <DataTableTeam key={refresh} data={teamData} />
              </div>
          </div>
        );
      })}
    </div>
  )
}
