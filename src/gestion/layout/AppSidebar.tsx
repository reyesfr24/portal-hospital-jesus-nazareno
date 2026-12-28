import type { ReactNode } from "react";
import { NavLink, Link } from "react-router";
import { CalenderIcon, GridIcon, LockIcon, MailIcon, PageIcon, PuntosIcon } from "../components/iconos";
import Logo from "../components/Logo";
import SidebarTooltip from "../components/SidebarTooltip";
import { useSesion } from "../context/SesionContext";
import { useSidebar } from "../context/SidebarContext";

const NAV: { nombre: string; icono: ReactNode; ruta: string; soloAdministrador?: boolean }[] = [
  { nombre: "Inicio", icono: <GridIcon />, ruta: "/" },
  { nombre: "Actividades", icono: <CalenderIcon />, ruta: "/actividades" },
  { nombre: "Menús", icono: <PageIcon />, ruta: "/menus" },
  { nombre: "Comunicados", icono: <MailIcon />, ruta: "/comunicados", soloAdministrador: true },
  { nombre: "Códigos de acceso", icono: <LockIcon />, ruta: "/codigos", soloAdministrador: true },
];

export default function AppSidebar() {
  const { isExpanded, isMobileOpen, closeMobileSidebar } = useSidebar();
  const { rol } = useSesion();
  const ancho = isExpanded || isMobileOpen;

  return (
    <aside
      className={`fixed left-0 top-16 z-50 flex h-[calc(100dvh-4rem)] flex-col border-r border-gray-200 bg-white px-5 transition-all duration-300 ease-in-out dark:border-gray-800 dark:bg-gray-900 lg:top-0 lg:h-screen lg:px-4 lg:translate-x-0 ${
        ancho ? "w-[290px] lg:w-[232px]" : "w-[72px]"
      } ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      <Link to="/" onClick={closeMobileSidebar} className="hidden h-[76px] shrink-0 items-center justify-center lg:flex">
        <Logo soloEmblema={!ancho} className={ancho ? "h-11 w-auto" : "size-[38px]"} />
      </Link>

      <nav aria-label="Secciones" className="overflow-y-auto py-6 no-scrollbar lg:pt-0">
        <div aria-hidden="true" className={`mb-4 flex h-6 items-center text-gray-400 lg:mb-3 lg:h-5 ${ancho ? "" : "justify-center"}`}>
          {ancho ? <span className="text-xs uppercase lg:text-[10px]">Navegación</span> : <PuntosIcon className="size-5" />}
        </div>
        <ul className="flex flex-col gap-4 lg:gap-3">
          {NAV.filter((item) => !item.soloAdministrador || rol === "administrador").map((item) => (
            <li key={item.ruta}>
              <SidebarTooltip label={item.nombre} enabled={!ancho}>
                <NavLink
                  to={item.ruta}
                  end={item.ruta === "/"}
                  onClick={closeMobileSidebar}
                  aria-label={item.nombre}
                  className={({ isActive }) =>
                    `menu-item group min-h-10 lg:min-h-8 lg:gap-2.5 lg:px-2.5 lg:py-1.5 lg:text-[11.2px] ${isActive ? "menu-item-active" : "menu-item-inactive"} ${ancho ? "" : "justify-center"}`
                  }
                >
                  <span className="menu-item-icon-size shrink-0">{item.icono}</span>
                  {ancho && <span className="whitespace-nowrap">{item.nombre}</span>}
                </NavLink>
              </SidebarTooltip>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
