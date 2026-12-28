import { useState } from "react";
import { useNavigate } from "react-router";
import Button from "../components/Button";
import ConfirmarModal from "../components/ConfirmarModal";
import { PencilIcon, PlusIcon, TrashBinIcon } from "../components/iconos";
import Listado from "../components/Listado";
import { Cabecera } from "../components/Pagina";
import { useDatos } from "../datos/DatosContext";
import { fechaLarga, recientesPrimero } from "../datos/utiles";

export default function Actividades() {
  const { actividades: [actividades, setActividades], avisar } = useDatos();
  const [borrar, setBorrar] = useState<string | null>(null);
  const navigate = useNavigate();

  return (
    <>
      <Cabecera
        titulo="Actividades"
        descripcion="Lo que ven las familias sobre el día a día de la residencia."
        accion={
          <Button size="sm" startIcon={<PlusIcon />} onClick={() => navigate("/actividades/nueva")}>
            Nueva actividad
          </Button>
        }
      />
      <Listado
        filas={recientesPrimero(actividades)}
        buscar="Buscar actividad"
        vacio="Todavía no hay actividades."
        texto={(a) => `${a.titulo} ${a.descripcion}`}
        columnas={[
          {
            titulo: "Actividad",
            celda: (a) => (
              <>
                <span className="block font-medium text-gray-800 dark:text-white/90">{a.titulo}</span>
                <span className="line-clamp-1">{a.descripcion}</span>
              </>
            ),
          },
          { titulo: "Fecha", celda: (a) => fechaLarga(a.fecha), className: "hidden whitespace-nowrap sm:table-cell" },
          { titulo: "Fotos", celda: (a) => a.fotos.length, className: "hidden md:table-cell" },
        ]}
        acciones={(a) => [
          { label: "Editar", icon: <PencilIcon className="size-4" />, href: `/actividades/${a.id}` },
          { label: "Eliminar", icon: <TrashBinIcon className="size-4" />, variant: "danger", onClick: () => setBorrar(a.id) },
        ]}
      />
      <ConfirmarModal
        abierto={borrar !== null}
        titulo="Eliminar actividad"
        texto="Las familias dejarán de verla, junto con sus fotos."
        boton="Eliminar"
        onCerrar={() => setBorrar(null)}
        onConfirmar={() => {
          setActividades((lista) => lista.filter((a) => a.id !== borrar));
          avisar("Actividad eliminada");
        }}
      />
    </>
  );
}
