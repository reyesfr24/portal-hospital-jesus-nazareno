import type { ReactNode } from "react";
import { Link } from "react-router";
import { CalenderIcon, LockIcon, MailIcon, PageIcon } from "../components/iconos";
import { Cabecera, Tarjeta } from "../components/Pagina";
import { useSesion } from "../context/SesionContext";
import { useDatos } from "../datos/DatosContext";
import { fechaLarga, recientesPrimero } from "../datos/utiles";

const ACCESOS: { titulo: string; texto: string; ruta: string; icono: ReactNode; soloAdministrador?: boolean }[] = [
  { titulo: "Nueva actividad", texto: "Con sus fotos", ruta: "/actividades/nueva", icono: <CalenderIcon /> },
  { titulo: "Subir menú", texto: "El de la semana", ruta: "/menus?nuevo", icono: <PageIcon /> },
  { titulo: "Nuevo comunicado", texto: "Para todas las familias", ruta: "/comunicados?nuevo", icono: <MailIcon />, soloAdministrador: true },
  { titulo: "Nuevo código", texto: "Para un residente", ruta: "/codigos?nuevo", icono: <LockIcon />, soloAdministrador: true },
];

export default function Inicio() {
  const { rol } = useSesion();
  const { actividades: [actividades], menus: [menus], comunicados: [comunicados] } = useDatos();
  const esAdministrador = rol === "administrador";

  const ultimo = recientesPrimero([
    ...actividades.map((a) => ({ id: a.id, tipo: "Actividad", titulo: a.titulo, fecha: a.fecha })),
    ...menus.map((m) => ({ id: m.id, tipo: "Menú", titulo: `Semana del ${fechaLarga(m.semana)}`, fecha: m.semana })),
    ...(esAdministrador ? comunicados.map((c) => ({ id: c.id, tipo: "Comunicado", titulo: c.titulo, fecha: c.fecha })) : []),
  ]).slice(0, 5);

  return (
    <>
      <Cabecera titulo="Inicio" descripcion="¿Qué quieres publicar hoy?" />
      <ul className={`mb-8 grid gap-4 sm:grid-cols-2 ${esAdministrador ? "xl:grid-cols-4" : ""}`}>
        {ACCESOS.filter((a) => !a.soloAdministrador || esAdministrador).map((a) => (
          <li key={a.ruta}>
            <Link
              to={a.ruta}
              className="flex h-full items-center gap-4 rounded-2xl border border-gray-200 bg-white p-5 xl:flex-col xl:items-start transition-colors hover:border-brand-500 hover:bg-brand-25 dark:border-gray-800 dark:bg-white/[0.03] dark:hover:border-brand-400"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-500 dark:bg-brand-500/30 dark:text-brand-300">
                {a.icono}
              </span>
              <span>
                <span className="block font-semibold text-gray-800 dark:text-white/90">{a.titulo}</span>
                <span className="text-sm text-gray-500 dark:text-gray-400">{a.texto}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <h2 className="mb-3 text-lg font-semibold text-gray-800 dark:text-white/90">Lo último publicado</h2>
      <Tarjeta>
        <ul className="divide-y divide-gray-100 dark:divide-gray-800">
          {ultimo.map((p) => (
            <li key={p.id} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-center sm:gap-4">
              <span className="w-28 shrink-0 text-theme-xs font-medium text-brand-500 dark:text-brand-300">{p.tipo}</span>
              <span className="flex-1 text-sm font-medium text-gray-800 dark:text-white/90">{p.titulo}</span>
              <span className="text-theme-xs text-gray-500 dark:text-gray-400">{fechaLarga(p.fecha)}</span>
            </li>
          ))}
        </ul>
      </Tarjeta>
    </>
  );
}
