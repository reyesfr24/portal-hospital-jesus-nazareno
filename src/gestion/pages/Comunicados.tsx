import { useState, type FormEvent } from "react";
import Button from "../components/Button";
import ConfirmarModal from "../components/ConfirmarModal";
import { PencilIcon, PlusIcon, TrashBinIcon } from "../components/iconos";
import Input from "../components/InputField";
import Label from "../components/Label";
import Listado from "../components/Listado";
import { Modal } from "../components/Modal";
import { Cabecera } from "../components/Pagina";
import TextArea from "../components/TextArea";
import { useNuevo } from "../components/useNuevo";
import { useDatos } from "../datos/DatosContext";
import type { Comunicado } from "../datos/tipos";
import { fechaLarga, hoy, recientesPrimero } from "../datos/utiles";

export default function Comunicados() {
  const { comunicados: [comunicados, setComunicados], avisar } = useDatos();
  const nuevo = useNuevo();
  const [editar, setEditar] = useState<Comunicado | null>(null);
  const [borrar, setBorrar] = useState<string | null>(null);

  const cerrar = () => {
    setEditar(null);
    if (nuevo.abierto) nuevo.cerrar();
  };

  return (
    <>
      <Cabecera
        titulo="Comunicados"
        descripcion="Avisos para todas las familias."
        accion={<Button size="sm" startIcon={<PlusIcon />} onClick={nuevo.abrir}>Nuevo comunicado</Button>}
      />
      <Listado
        filas={recientesPrimero(comunicados)}
        buscar="Buscar comunicado"
        vacio="Todavía no hay comunicados."
        texto={(c) => `${c.titulo} ${c.texto}`}
        columnas={[
          {
            titulo: "Comunicado",
            celda: (c) => (
              <>
                <span className="block font-medium text-gray-800 dark:text-white/90">{c.titulo}</span>
                <span className="line-clamp-1">{c.texto}</span>
              </>
            ),
          },
          { titulo: "Fecha", celda: (c) => fechaLarga(c.fecha), className: "hidden whitespace-nowrap sm:table-cell" },
        ]}
        acciones={(c) => [
          { label: "Editar", icon: <PencilIcon className="size-4" />, onClick: () => setEditar(c) },
          { label: "Eliminar", icon: <TrashBinIcon className="size-4" />, variant: "danger", onClick: () => setBorrar(c.id) },
        ]}
      />
      <Modal
        isOpen={nuevo.abierto || editar !== null}
        onClose={cerrar}
        label={editar ? "Editar comunicado" : "Nuevo comunicado"}
        className="max-w-lg p-6 sm:p-8"
      >
        <ComunicadoForm
          actual={editar}
          onGuardar={(titulo, texto) => {
            setComunicados((lista) =>
              editar
                ? lista.map((c) => (c.id === editar.id ? { ...c, titulo, texto } : c))
                : [...lista, { id: crypto.randomUUID(), titulo, texto, fecha: hoy() }],
            );
            avisar(editar ? "Cambios guardados" : "Comunicado publicado");
            cerrar();
          }}
        />
      </Modal>
      <ConfirmarModal
        abierto={borrar !== null}
        titulo="Eliminar comunicado"
        texto="Las familias dejarán de verlo."
        boton="Eliminar"
        onCerrar={() => setBorrar(null)}
        onConfirmar={() => {
          setComunicados((lista) => lista.filter((c) => c.id !== borrar));
          avisar("Comunicado eliminado");
        }}
      />
    </>
  );
}

function ComunicadoForm({ actual, onGuardar }: { actual: Comunicado | null; onGuardar: (titulo: string, texto: string) => void }) {
  const [titulo, setTitulo] = useState(actual?.titulo ?? "");
  const [texto, setTexto] = useState(actual?.texto ?? "");
  const [error, setError] = useState("");

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (titulo.trim() && texto.trim()) onGuardar(titulo.trim(), texto.trim());
    else setError("Rellena el título y el texto.");
  };

  return (
    <form onSubmit={enviar} noValidate className="space-y-5">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">{actual ? "Editar comunicado" : "Nuevo comunicado"}</h2>
      <div>
        <Label htmlFor="titulo" required>Título</Label>
        <Input id="titulo" required maxLength={100} value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      </div>
      <div>
        <Label htmlFor="texto" required>Texto</Label>
        <TextArea id="texto" required rows={6} value={texto} onChange={setTexto} />
      </div>
      {error && <p role="alert" className="text-sm text-error-600 dark:text-error-400">{error}</p>}
      <Button type="submit" size="sm" className="w-full">{actual ? "Guardar cambios" : "Publicar"}</Button>
    </form>
  );
}
