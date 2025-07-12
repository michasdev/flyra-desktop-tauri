import { Button } from "@shared/components/ui/button";
import { CloudAlertIcon, WifiOff } from "lucide-react";

export default function UnknownDronePage() {
  return (
    <div className="h-full flex w-full justify-center">
      <div className="@container/main flex flex-1 flex-col gap-2 max-w-2xl h-full">
        <div className="flex flex-col flex-1 gap-4 p-0 md:gap-6 md:p-6 w-full justify-center items-center">
          {/* <PanelLoader /> */}
          <div className="flex w-full flex-1 flex-col gap-3 md:gap-6 justify-center items-center">
            <div className="flex flex-col gap-2 items-center">
              <CloudAlertIcon className="size-20 text-red-400" />
              <div className="flex justify-center gap-2 items-center">
                <div className="w-3 h-0.5 bg-red-400"></div>
                <div className="w-3 h-0.5 bg-muted-foreground"></div>
                <div className="w-3 h-0.5 bg-red-400"></div>
                <div className="w-3 h-0.5 bg-muted-foreground"></div>
                <WifiOff className="w-5 h-5 text-red-400 mx-2" />
                <div className="w-3 h-0.5 bg-muted-foreground"></div>
                <div className="w-3 h-0.5 bg-red-400"></div>
                <div className="w-3 h-0.5 bg-muted-foreground"></div>
                <div className="w-3 h-0.5 bg-red-400"></div>
              </div>
              <h1 className="text-3xl font-bold text-red-400 text-center">Drone não Encontrado ou Indisponível</h1>
              <p className="text-center">O drone pode estar offline, em manutenção ou ainda não foi configurado corretamente. Verifique a conexão e tente novamente.</p>
              <Button className="mt-3 px-5 h-7 rounded-full">Entrar em Contato</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
