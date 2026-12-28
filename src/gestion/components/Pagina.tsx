import type { ReactNode } from "react";

/** Título de página con su botón principal a la derecha. */
export function Cabecera({ titulo, descripcion, accion }: { titulo: string; descripcion: string; accion?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">{titulo}</h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{descripcion}</p>
      </div>
      {accion && <div className="shrink-0">{accion}</div>}
    </div>
  );
}

export function Tarjeta({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03] ${className}`}>
      {children}
    </div>
  );
}
