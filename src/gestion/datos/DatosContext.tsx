import { createContext, useCallback, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import type { Actividad, Codigo, Comunicado, Menu } from "./tipos";

// DEMO: datos inventados que viven en memoria y se pierden al recargar.
// Se sustituyen por las llamadas al backend cuando exista.
const ACTIVIDADES: Actividad[] = [
  { id: "a1", titulo: "Taller de villancicos", descripcion: "Mañana de música en el salón con panderetas y zambombas.", fecha: "2026-12-22", fotos: [] },
  { id: "a2", titulo: "Montaje del belén", descripcion: "Entre todos hemos montado el belén de la entrada.", fecha: "2026-12-15", fotos: [] },
  { id: "a3", titulo: "Gimnasia en el jardín", descripcion: "Sesión suave al aire libre aprovechando el buen tiempo.", fecha: "2026-12-04", fotos: [] },
  { id: "a4", titulo: "Taller de memoria", descripcion: "Juegos de palabras y refranes.", fecha: "2026-11-26", fotos: [] },
];

const MENUS: Menu[] = [
  { id: "m1", semana: "2026-12-28", archivo: "menu-28-diciembre.pdf" },
  { id: "m2", semana: "2026-12-21", archivo: "menu-21-diciembre.pdf" },
  { id: "m3", semana: "2026-12-14", archivo: "menu-14-diciembre.docx" },
  { id: "m4", semana: "2026-12-07", archivo: "menu-7-diciembre.jpg" },
  { id: "m5", semana: "2026-11-30", archivo: "menu-30-noviembre.pdf" },
];

const COMUNICADOS: Comunicado[] = [
  { id: "c1", titulo: "Horario de visitas en Navidad", texto: "Los días 24 y 31 de diciembre las visitas serán solo por la mañana.", fecha: "2026-12-18" },
  { id: "c2", titulo: "Campaña de vacunación", texto: "La próxima semana se administrará la vacuna de la gripe.", fecha: "2026-11-10" },
];

const CODIGOS: Codigo[] = [
  { id: "r1", residente: "Residente de ejemplo 1", codigo: "K7MP-4XTR", activo: true },
  { id: "r2", residente: "Residente de ejemplo 2", codigo: "W3HN-9QFD", activo: true },
  { id: "r3", residente: "Residente de ejemplo 3", codigo: "T6VB-2JYC", activo: false },
];

type Estado<T> = [T, Dispatch<SetStateAction<T>>];

type DatosContextType = {
  actividades: Estado<Actividad[]>;
  menus: Estado<Menu[]>;
  comunicados: Estado<Comunicado[]>;
  codigos: Estado<Codigo[]>;
  avisar: (texto: string) => void;
};

const DatosContext = createContext<DatosContextType | undefined>(undefined);

export function DatosProvider({ children }: { children: ReactNode }) {
  const actividades = useState(ACTIVIDADES);
  const menus = useState(MENUS);
  const comunicados = useState(COMUNICADOS);
  const codigos = useState(CODIGOS);
  const [aviso, setAviso] = useState<{ texto: string } | null>(null);
  const avisar = useCallback((texto: string) => setAviso({ texto }), []);

  useEffect(() => {
    if (!aviso) return;
    const timer = setTimeout(() => setAviso(null), 4000);
    return () => clearTimeout(timer);
  }, [aviso]);

  return (
    <DatosContext.Provider value={{ actividades, menus, comunicados, codigos, avisar }}>
      {children}
      <div role="status" className="pointer-events-none fixed inset-x-4 bottom-6 z-999999 flex justify-center">
        {aviso && (
          <p className="rounded-xl bg-gray-800 px-5 py-3 text-sm font-medium text-white shadow-theme-lg dark:bg-white dark:text-gray-800">
            {aviso.texto}
          </p>
        )}
      </div>
    </DatosContext.Provider>
  );
}

export function useDatos() {
  const context = useContext(DatosContext);
  if (!context) throw new Error("useDatos debe usarse dentro de DatosProvider");
  return context;
}
