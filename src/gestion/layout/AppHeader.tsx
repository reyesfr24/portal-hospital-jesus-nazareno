import { Link } from "react-router";
import Logo from "../components/Logo";
import { ThemeToggleButton } from "../components/ThemeToggleButton";
import UserDropdown from "../components/UserDropdown";
import { useSidebar } from "../context/SidebarContext";

const BOTON =
  "h-10 w-10 lg:h-8 lg:w-8 shrink-0 items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-white/5";

export default function AppHeader() {
  const { isExpanded, isMobileOpen, toggleSidebar, toggleMobileSidebar } = useSidebar();

  return (
    <header className="sticky top-0 z-60 flex h-16 items-center gap-3 border-b border-gray-200 bg-white px-3 dark:border-gray-800 dark:bg-gray-900 sm:px-6 lg:z-30 lg:px-5">
      <button
        type="button"
        onClick={toggleMobileSidebar}
        aria-label={isMobileOpen ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={isMobileOpen}
        className={`flex lg:hidden ${BOTON}`}
      >
        <IconoMenu abierto={isMobileOpen} />
      </button>
      <button
        type="button"
        onClick={toggleSidebar}
        aria-label={isExpanded ? "Plegar menú" : "Desplegar menú"}
        aria-expanded={isExpanded}
        className={`hidden border border-gray-200 dark:border-gray-800 lg:flex ${BOTON}`}
      >
        <IconoMenu />
      </button>

      <Link to="/" className="min-w-0 lg:hidden">
        <Logo className="h-11 w-auto max-w-full object-contain object-left" />
      </Link>

      <div className="ml-auto flex items-center gap-3 lg:gap-2.5">
        <span className="hidden sm:block">
          <ThemeToggleButton />
        </span>
        <UserDropdown />
      </div>
    </header>
  );
}

function IconoMenu({ abierto = false }: { abierto?: boolean }) {
  return (
    <svg className="size-5 lg:size-4" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d={abierto ? "M5 5l10 10M15 5L5 15" : "M3 5h14M3 10h9M3 15h14"} />
    </svg>
  );
}
