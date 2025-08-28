import {
  HomeIcon, 
  DroneIcon,
  History,
  AlertCircle
} from "lucide-react";

export const DATA = {
  navbar: [
    { href: "/home", icon: HomeIcon, label: "Início" },
    { href: "/drone", icon: DroneIcon, label: "Acessar Drone" },
    { href: "/history", icon: History, label: "Histórico" },
    { href: "/alerts", icon: AlertCircle, label: "Alertas" },
  ],

} as const;
