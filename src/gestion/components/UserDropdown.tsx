import { useState } from "react";
import { NOMBRE_ROL, useSesion, type Rol } from "../context/SesionContext";
import { Dropdown } from "./Dropdown";
import { ChevronDownIcon } from "./iconos";

const OPCION =
  "w-full rounded-lg px-3 py-2 text-left text-theme-sm lg:text-xs font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-white/5";

export default function UserDropdown() {
  const [abierto, setAbierto] = useState(false);
  const { rol, entrar, salir } = useSesion();
  if (!rol) return null;
  const otro: Rol = rol === "administrador" ? "editor" : "administrador";

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setAbierto(!abierto)}
        aria-expanded={abierto}
        className="dropdown-toggle flex items-center gap-1 text-theme-sm lg:text-[11.2px] font-medium text-gray-700 dark:text-gray-300"
      >
        {NOMBRE_ROL[rol]}
        <ChevronDownIcon className={`size-5 lg:size-4 transition-transform duration-200 ${abierto ? "rotate-180" : ""}`} />
      </button>

      <Dropdown isOpen={abierto} onClose={() => setAbierto(false)} className="mt-4 w-[240px] p-3 lg:w-[200px] lg:p-2.5">
        <p className="mb-2 border-b border-gray-200 px-3 pb-3 text-theme-xs text-gray-500 dark:border-gray-800 dark:text-gray-400">
          Usuario de prueba
        </p>
        <button
          type="button"
          className={OPCION}
          onClick={() => {
            entrar(otro);
            setAbierto(false);
          }}
        >
          Ver como {NOMBRE_ROL[otro]}
        </button>
        <button type="button" className={OPCION} onClick={salir}>
          Cerrar sesión
        </button>
      </Dropdown>
    </div>
  );
}
