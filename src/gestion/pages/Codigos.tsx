import { useState, type FormEvent } from "react";
import Badge from "../components/Badge";
import Button from "../components/Button";
import ConfirmarModal from "../components/ConfirmarModal";
import { CheckCircleIcon, CopyIcon, LockIcon, PlusIcon } from "../components/iconos";
import Input from "../components/InputField";
import Label from "../components/Label";
import Listado from "../components/Listado";
import { Modal } from "../components/Modal";
import { Cabecera } from "../components/Pagina";
import { useNuevo } from "../components/useNuevo";
import { useDatos } from "../datos/DatosContext";
import type { Codigo } from "../datos/tipos";
import { generarCodigo } from "../datos/utiles";

export default function Codigos() {
  const { codigos: [codigos, setCodigos], avisar } = useDatos();
  const nuevo = useNuevo();
  const [retirar, setRetirar] = useState<string | null>(null);

  const cambiarEstado = (id: string | null, activo: boolean) =>
    setCodigos((lista) => lista.map((c) => (c.id === id ? { ...c, activo } : c)));

  const copiar = async (c: Codigo) => {
    try {
      await navigator.clipboard.writeText(c.codigo);
      avisar("Código copiado");
    } catch {
      avisar("No se ha podido copiar. Selecciónalo en la tabla.");
    }
  };

  return (
    <>
      <Cabecera
        titulo="Códigos de acceso"
        descripcion="Un código por residente, para que su familia entre en la zona privada."
        accion={<Button size="sm" startIcon={<PlusIcon />} onClick={nuevo.abrir}>Nuevo código</Button>}
      />
      <Listado
        filas={[...codigos].sort((a, b) => a.residente.localeCompare(b.residente, "es"))}
        buscar="Buscar residente"
        vacio="Todavía no hay códigos."
        texto={(c) => `${c.residente} ${c.codigo}`}
        columnas={[
          { titulo: "Residente", celda: (c) => <span className="font-medium text-gray-800 dark:text-white/90">{c.residente}</span> },
          {
            titulo: "Código",
            celda: (c) => (
              <>
                <span className={`whitespace-nowrap tabular-nums tracking-wide ${c.activo ? "" : "line-through"}`}>{c.codigo}</span>
                {!c.activo && <span className="block text-theme-xs sm:hidden">Retirado</span>}
              </>
            ),
          },
          {
            titulo: "Estado",
            className: "hidden sm:table-cell",
            celda: (c) => <Badge size="sm" color={c.activo ? "success" : "light"}>{c.activo ? "Activo" : "Retirado"}</Badge>,
          },
        ]}
        acciones={(c) =>
          c.activo
            ? [
                { label: "Copiar código", icon: <CopyIcon className="size-4" />, onClick: () => void copiar(c) },
                { label: "Retirar", icon: <LockIcon className="size-4" />, variant: "danger", onClick: () => setRetirar(c.id) },
              ]
            : [
                {
                  label: "Reactivar",
                  icon: <CheckCircleIcon className="size-4" />,
                  onClick: () => {
                    cambiarEstado(c.id, true);
                    avisar("Código reactivado");
                  },
                },
              ]
        }
      />
      <Modal isOpen={nuevo.abierto} onClose={nuevo.cerrar} label="Nuevo código" className="max-w-md p-6 sm:p-8">
        <CodigoForm
          onGuardar={(residente) => {
            setCodigos((lista) => [...lista, { id: crypto.randomUUID(), residente, codigo: generarCodigo(), activo: true }]);
            avisar("Código creado");
            nuevo.cerrar();
          }}
        />
      </Modal>
      <ConfirmarModal
        abierto={retirar !== null}
        titulo="Retirar código"
        texto="La familia dejará de poder entrar con él. Podrás reactivarlo cuando quieras."
        boton="Retirar"
        onCerrar={() => setRetirar(null)}
        onConfirmar={() => {
          cambiarEstado(retirar, false);
          avisar("Código retirado");
        }}
      />
    </>
  );
}

function CodigoForm({ onGuardar }: { onGuardar: (residente: string) => void }) {
  const [residente, setResidente] = useState("");
  const [error, setError] = useState("");

  const enviar = (e: FormEvent) => {
    e.preventDefault();
    if (residente.trim()) onGuardar(residente.trim());
    else setError("Escribe el nombre del residente.");
  };

  return (
    <form onSubmit={enviar} noValidate className="space-y-5">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">Nuevo código</h2>
      <div>
        <Label htmlFor="residente" required>Residente</Label>
        <Input id="residente" required maxLength={80} placeholder="Nombre y apellidos" value={residente} onChange={(e) => setResidente(e.target.value)} />
      </div>
      {error && <p role="alert" className="text-sm text-error-600 dark:text-error-400">{error}</p>}
      <Button type="submit" size="sm" className="w-full">Generar código</Button>
    </form>
  );
}
