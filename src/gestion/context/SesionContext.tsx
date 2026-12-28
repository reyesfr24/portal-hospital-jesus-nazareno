import { createContext, useContext, useState, type ReactNode } from "react";

export type Rol = "administrador" | "editor";

export const NOMBRE_ROL: Record<Rol, string> = {
  administrador: "Administrador",
  editor: "Editor",
};

type SesionContextType = {
  rol: Rol | null;
  entrar: (rol: Rol) => void;
  salir: () => void;
};

const SesionContext = createContext<SesionContextType | undefined>(undefined);
const CLAVE = "gestion-rol-demo";

// DEMO: no protege nada, solo permite ver el panel con cada rol.
// Se sustituye por el acceso con Microsoft 365 cuando exista el backend.
export function SesionProvider({ children }: { children: ReactNode }) {
  const [rol, setRol] = useState<Rol | null>(() => {
    const guardado = sessionStorage.getItem(CLAVE);
    return guardado === "administrador" || guardado === "editor" ? guardado : null;
  });

  const entrar = (nuevo: Rol) => {
    sessionStorage.setItem(CLAVE, nuevo);
    setRol(nuevo);
  };
  const salir = () => {
    sessionStorage.removeItem(CLAVE);
    setRol(null);
  };

  return <SesionContext.Provider value={{ rol, entrar, salir }}>{children}</SesionContext.Provider>;
}

export function useSesion() {
  const context = useContext(SesionContext);
  if (!context) throw new Error("useSesion debe usarse dentro de SesionProvider");
  return context;
}
