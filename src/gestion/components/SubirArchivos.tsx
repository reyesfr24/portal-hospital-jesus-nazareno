import { useState } from "react";

interface SubirArchivosProps {
  id: string;
  texto: string;
  ayuda: string;
  /** Extensiones admitidas, por ejemplo [".jpg", ".pdf"]. */
  extensiones: string[];
  multiple?: boolean;
  onArchivos: (archivos: File[]) => void;
}

/** Zona para arrastrar archivos o elegirlos con el explorador. */
export default function SubirArchivos({ id, texto, ayuda, extensiones, multiple = false, onArchivos }: SubirArchivosProps) {
  const [encima, setEncima] = useState(false);
  const [error, setError] = useState("");

  const recibir = (lista: FileList | null) => {
    const todos = Array.from(lista ?? []);
    if (todos.length === 0) return;
    const validos = todos.filter((f) => extensiones.some((ext) => f.name.toLowerCase().endsWith(ext)));
    setError(validos.length < todos.length ? `Solo se admiten archivos ${extensiones.join(", ")}.` : "");
    if (validos.length > 0) onArchivos(multiple ? validos : validos.slice(0, 1));
  };

  return (
    <div>
      <label
        htmlFor={id}
        onDragOver={(e) => {
          e.preventDefault();
          setEncima(true);
        }}
        onDragLeave={() => setEncima(false)}
        onDrop={(e) => {
          e.preventDefault();
          setEncima(false);
          recibir(e.dataTransfer.files);
        }}
        className={`flex cursor-pointer flex-col items-center rounded-xl border border-dashed px-6 py-8 text-center transition-colors focus-within:ring-3 focus-within:ring-brand-500/20 ${
          encima
            ? "border-brand-500 bg-brand-50 dark:bg-brand-500/15"
            : "border-gray-300 bg-gray-50 hover:border-brand-500 dark:border-gray-700 dark:bg-gray-900"
        }`}
      >
        <span className="text-sm font-medium text-brand-500 dark:text-brand-300">{texto}</span>
        <span className="mt-1 text-theme-xs text-gray-500 dark:text-gray-400">{ayuda}</span>
        <input
          id={id}
          type="file"
          multiple={multiple}
          accept={extensiones.join(",")}
          className="sr-only"
          onChange={(e) => {
            recibir(e.target.files);
            // Permite volver a elegir el mismo archivo.
            e.target.value = "";
          }}
        />
      </label>
      {error && <p role="alert" className="mt-1.5 text-theme-xs text-error-600 dark:text-error-400">{error}</p>}
    </div>
  );
}
