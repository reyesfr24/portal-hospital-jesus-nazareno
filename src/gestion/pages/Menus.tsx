import { useState, type FormEvent } from "react";
import Badge from "../components/Badge";
import Button from "../components/Button";
import ConfirmarModal from "../components/ConfirmarModal";
import DatePicker from "../components/DatePicker";
import { PlusIcon, TrashBinIcon } from "../components/iconos";
import Label from "../components/Label";
import Listado from "../components/Listado";
import { Modal } from "../components/Modal";
import { Cabecera } from "../components/Pagina";
import SubirArchivos from "../components/SubirArchivos";
import { useNuevo } from "../components/useNuevo";
import { useDatos } from "../datos/DatosContext";
import { fechaLarga } from "../datos/utiles";

/** Menús que ven las familias: los más recientes. */
const VISIBLES = 4;

export default function Menus() {
  const { menus: [menus, setMenus], avisar } = useDatos();
  const nuevo = useNuevo();
  const [borrar, setBorrar] = useState<string | null>(null);
  const ordenados = [...menus].sort((a, b) => b.semana.localeCompare(a.semana));
  const visibles = new Set(ordenados.slice(0, VISIBLES).map((m) => m.id));

  return (
    <>
      <Cabecera
        titulo="Menús semanales"
        descripcion="Las familias ven los cuatro más recientes."
        accion={<Button size="sm" startIcon={<PlusIcon />} onClick={nuevo.abrir}>Subir menú</Button>}
      />
      <Listado
        filas={ordenados}
        buscar="Buscar menú"
        vacio="Todavía no hay menús."
        texto={(m) => `${fechaLarga(m.semana)} ${m.archivo}`}
        columnas={[
          {
            titulo: "Semana del",
            celda: (m) => <span className="font-medium text-gray-800 dark:text-white/90">{fechaLarga(m.semana)}</span>,
          },
          { titulo: "Archivo", celda: (m) => m.archivo, className: "hidden md:table-cell" },
          {
            titulo: "Estado",
            celda: (m) => (visibles.has(m.id) ? <Badge size="sm" color="success">Visible</Badge> : <Badge size="sm" color="light">Archivado</Badge>),
          },
        ]}
        acciones={(m) => [
          { label: "Eliminar", icon: <TrashBinIcon className="size-4" />, variant: "danger", onClick: () => setBorrar(m.id) },
        ]}
      />
      <Modal isOpen={nuevo.abierto} onClose={nuevo.cerrar} label="Subir menú" className="max-w-lg p-6 sm:p-8">
        <MenuForm
          onGuardar={(semana, archivo) => {
            setMenus((lista) => [...lista, { id: crypto.randomUUID(), semana, archivo }]);
            avisar("Menú publicado");
            nuevo.cerrar();
          }}
        />
      </Modal>
      <ConfirmarModal
        abierto={borrar !== null}
        titulo="Eliminar menú"
        texto="Las familias dejarán de verlo."
        boton="Eliminar"
        onCerrar={() => setBorrar(null)}
        onConfirmar={() => {
          setMenus((lista) => lista.filter((m) => m.id !== borrar));
          avisar("Menú eliminado");
        }}
      />
    </>
  );
}

function MenuForm({ onGuardar }: { onGuardar: (semana: string, archivo: string) => void }) {
  const [semana, setSemana] = useState("");
  const [archivo, setArchivo] = useState("");
  const [error, setError] = useState("");

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (semana && archivo) onGuardar(semana, archivo);
    else setError("Elige el primer día de la semana y el archivo.");
  };

  return (
    <form onSubmit={enviar} noValidate className="space-y-5">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Subir menú</h2>
      <DatePicker id="semana" label="Primer día de la semana" required placeholder="Elige el lunes" onChange={setSemana} />
      <div>
        <Label htmlFor="archivo" required>Archivo</Label>
        <SubirArchivos
          id="archivo"
          texto={archivo || "Elegir archivo o arrastrarlo aquí"}
          ayuda="PDF, Word o imagen"
          extensiones={[".pdf", ".doc", ".docx", ".jpg", ".jpeg", ".png"]}
          onArchivos={([f]) => setArchivo(f.name)}
        />
      </div>
      {error && <p role="alert" className="text-sm text-error-600 dark:text-error-400">{error}</p>}
      <Button type="submit" size="sm" className="w-full">Publicar</Button>
    </form>
  );
}
