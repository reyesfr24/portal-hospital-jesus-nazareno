import Button from "./Button";
import { Modal } from "./Modal";

interface ConfirmarModalProps {
  abierto: boolean;
  titulo: string;
  texto: string;
  boton: string;
  onConfirmar: () => void;
  onCerrar: () => void;
}

export default function ConfirmarModal({ abierto, titulo, texto, boton, onConfirmar, onCerrar }: ConfirmarModalProps) {
  return (
    <Modal isOpen={abierto} onClose={onCerrar} label={titulo} showCloseButton={false} className="max-w-md p-6 sm:p-8">
      <h2 className="text-xl font-semibold text-gray-800 dark:text-white/90">{titulo}</h2>
      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{texto}</p>
      <div className="mt-6 flex justify-end gap-3">
        <Button size="sm" variant="outline" onClick={onCerrar}>
          Cancelar
        </Button>
        <Button
          size="sm"
          onClick={() => {
            onConfirmar();
            onCerrar();
          }}
        >
          {boton}
        </Button>
      </div>
    </Modal>
  );
}
