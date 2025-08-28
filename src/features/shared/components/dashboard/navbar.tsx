import { Dock, DockIcon } from "@shared/components/ui/dock";
import { ModeToggle } from "@shared/components/dashboard/mode-toggle";
import { buttonVariants } from "@shared/components/ui/button";
import { Separator } from "@shared/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider
} from "@shared/components/ui/tooltip";
import { cn } from "@shared/lib/utils";
import { DATA } from './navbar-data'
import { NavLink } from "react-router-dom";
export default function Navbar() {
  return (
    <TooltipProvider>
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 mx-auto mb-4 flex origin-bottom h-full max-h-14">
        <div className="fixed bottom-0 inset-x-0 h-16 w-full bg-background to-transparent backdrop-blur-lg [-webkit-mask-image:linear-gradient(to_top,black,transparent)] dark:bg-background"></div>
        <Dock className="z-50 pointer-events-auto relative mx-auto flex min-h-full h-full items-center px-2 bg-background [box-shadow:0_0_0_1px_rgba(0,0,0,.03),0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.05)] transform-gpu dark:[border:1px_solid_rgba(255,255,255,.1)] dark:[box-shadow:0_-20px_80px_-20px_rgb(255_255_255/0.08)_inset] ">
          {DATA.navbar.map((item) => (
            <DockIcon key={item.href}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <NavLink
                    to={item.href}
                    className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-12 rounded-full hover:bg-card hover:dark:bg-card/60 max-h-[100%]"
                  )}
                >
                  <item.icon className="size-4" />
                </NavLink>
              </TooltipTrigger>
              <TooltipContent>
                <p>{item.label}</p>
              </TooltipContent>
            </Tooltip>
          </DockIcon>
        ))}
        <Separator orientation="vertical" className="h-full" />
        <DockIcon>
          <Tooltip>
            <TooltipTrigger asChild>
              <ModeToggle className="hover:bg-card hover:dark:bg-card/60 rounded-full size-12"/>
            </TooltipTrigger>
            <TooltipContent>
              <p>Tema</p>
            </TooltipContent>
          </Tooltip>
        </DockIcon>
      </Dock>
    </div>
    </TooltipProvider> 
  );
}
