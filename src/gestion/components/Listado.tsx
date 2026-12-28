import { useState, type ReactNode } from "react";
import { contiene } from "../datos/utiles";
import Input from "./InputField";
import { Tarjeta } from "./Pagina";
import RowActionsMenu, { type Action } from "./RowActionsMenu";
import TablePagination from "./TablePagination";

const POR_PAGINA = 8;

interface ListadoProps<T> {
  filas: T[];
  columnas: { titulo: string; celda: (fila: T) => ReactNode; className?: string }[];
  acciones: (fila: T) => Action[];
  /** Texto en el que busca el cuadro de búsqueda. */
  texto: (fila: T) => string;
  buscar: string;
  vacio: string;
}

/** Tabla con búsqueda, paginación y menú de acciones por fila. */
export default function Listado<T extends { id: string }>({ filas, columnas, acciones, texto, buscar, vacio }: ListadoProps<T>) {
  const [busqueda, setBusqueda] = useState("");
  const [paginaPedida, setPagina] = useState(1);

  const encontradas = filas.filter((fila) => contiene(texto(fila), busqueda));
  const paginas = Math.max(1, Math.ceil(encontradas.length / POR_PAGINA));
  const pagina = Math.min(paginaPedida, paginas);
  const inicio = (pagina - 1) * POR_PAGINA;
  const visibles = encontradas.slice(inicio, inicio + POR_PAGINA);

  return (
    <Tarjeta className="overflow-hidden">
      <div className="p-4 sm:max-w-sm">
        <Input
          type="search"
          label={buscar}
          placeholder={buscar}
          value={busqueda}
          onChange={(e) => {
            setBusqueda(e.target.value);
            setPagina(1);
          }}
        />
      </div>
      <div className="overflow-x-auto custom-scrollbar">
        <table className="min-w-full text-left text-sm">
          <thead className="border-y border-gray-100 text-theme-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
            <tr>
              {columnas.map((c) => (
                <th key={c.titulo} scope="col" className={`px-5 py-3 font-medium ${c.className ?? ""}`}>
                  {c.titulo}
                </th>
              ))}
              <th scope="col" className="w-16 px-3 py-3">
                <span className="sr-only">Acciones</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-gray-600 dark:divide-gray-800 dark:text-gray-400">
            {visibles.map((fila) => (
              <tr key={fila.id}>
                {columnas.map((c) => (
                  <td key={c.titulo} className={`px-5 py-4 ${c.className ?? ""}`}>
                    {c.celda(fila)}
                  </td>
                ))}
                <td className="px-3 py-4">
                  <RowActionsMenu actions={acciones(fila)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {encontradas.length === 0 && (
        <p className="px-5 py-10 text-center text-sm text-gray-500 dark:text-gray-400">
          {filas.length === 0 ? vacio : "No hay resultados para esa búsqueda."}
        </p>
      )}
      {encontradas.length > POR_PAGINA && (
        <TablePagination
          currentPage={pagina}
          totalPages={paginas}
          firstItem={inicio + 1}
          lastItem={inicio + visibles.length}
          total={encontradas.length}
          onPageChange={setPagina}
        />
      )}
    </Tarjeta>
  );
}
