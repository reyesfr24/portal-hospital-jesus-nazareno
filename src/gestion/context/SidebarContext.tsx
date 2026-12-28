import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type SidebarContextType = {
  /** Menú ancho, con textos (escritorio). */
  isExpanded: boolean;
  /** Menú desplegado sobre la página (móvil y tablet). */
  isMobileOpen: boolean;
  toggleSidebar: () => void;
  toggleMobileSidebar: () => void;
  closeMobileSidebar: () => void;
};

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

// Mismo punto de corte que `lg`, el que usan las clases del menú y la cabecera.
const DESKTOP = "(min-width: 1024px)";

export function SidebarProvider({ children }: { children: ReactNode }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(DESKTOP);
    const onChange = () => setIsMobileOpen(false);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <SidebarContext.Provider
      value={{
        isExpanded,
        isMobileOpen,
        toggleSidebar: () => setIsExpanded((prev) => !prev),
        toggleMobileSidebar: () => setIsMobileOpen((prev) => !prev),
        closeMobileSidebar: () => setIsMobileOpen(false),
      }}
    >
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (!context) throw new Error("useSidebar debe usarse dentro de SidebarProvider");
  return context;
}
