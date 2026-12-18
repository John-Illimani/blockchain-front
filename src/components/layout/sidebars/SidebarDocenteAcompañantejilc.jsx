import React from "react";
import {
  LayoutDashboard,
  Users,
  ClipboardList,
  TrendingUp,
  ShieldCheck,
  FileBarChart2,
  User,
  LogOut,
  Blocks
} from "lucide-react";
import { SidebarLayoutjilc } from "../sidebarLayoutjilc";

// Menú de Navegación del Docente Acompañante
const MENU_ITEMS_DOCENTE_ACOMPANANTE = [
  { 
    name: "Dashboard", 
    link: "/docente-acompanante/dashboard", 
    icon: LayoutDashboard 
  },
  { 
    name: "Mis estudiantes", 
    link: "/docente-acompanante/estudiantes", 
    icon: Users 
  },
  { 
    name: "ACTAS", 
    icon: ClipboardList,
    subItems: [
      { name: "Mis actas", link: "/docente-acompanante/ACTAS/actas" },
      { name: "Fichas", link: "/docente-acompanante/ACTAS/fichas" },
      { name: "Centralizadores", link: "/docente-acompanante/ACTAS/centralizadores" }
    ]
  },
  // { 
  //   name: "Seguimiento", 
  //   link: "/docente-acompanante/seguimiento", 
  //   icon: TrendingUp 
  // },
  // { 
  //   name: "Verificar integridad", 
  //   link: "/docente-acompanante/verificar-integridad", 
  //   icon: ShieldCheck 
  // },
   {
      name: "Integridad Blockchain",
      link: "/docente-acompanante/blockchain",
      icon: Blocks,
    },
  { 
    name: "Reportes", 
    link: "/docente-acompanante/reportes", 
    icon: FileBarChart2 
  },
  { 
    name: "Mi cuenta", 
    link: "/docente-acompanante/cuenta", 
    icon: User 
  }
];

export const SidebarDocenteAcompañantejilc = () => {
  return (
    <SidebarLayoutjilc
      menuItems={MENU_ITEMS_DOCENTE_ACOMPANANTE}
      roleTitle="Docente Acompañante"
    />
  );
};

export default SidebarDocenteAcompañantejilc;