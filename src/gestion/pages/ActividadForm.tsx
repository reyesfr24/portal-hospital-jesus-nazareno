import { useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router";
import Button from "../components/Button";
import DatePicker from "../components/DatePicker";
import Input from "../components/InputField";
import Label from "../components/Label";
import { Cabecera, Tarjeta } from "../components/Pagina";
import SubirArchivos from "../components/SubirArchivos";
import TextArea from "../components/TextArea";
import { useDatos } from "../datos/DatosContext";
import type { Foto } from "../datos/tipos";
import { hoy } from "../datos/utiles";
import NoEncontrada from "./NoEncontrada";

export default function ActividadForm() {
  const { id } = useParams();
  const { actividades: [actividades, setActividades], avisar } = useDatos();
  const navigate = useNavigate();
  const actual = actividades.find((a) => a.id === id);

  const [titulo, setTitulo] = useState(actual?.titulo ?? "");
  const [descripcion, setDescripcion] = useState(actual?.descripcion ?? "");
  const [fecha, setFecha] = useState(actual?.fecha ?? hoy());
  const [fotos, setFotos] = useState<Foto[]>(actual?.fotos ?? []);
  const [error, setError] = useState("");

  if (id && !actual) return <NoEncontrada />;

  const guardar = (e: FormEvent) => {
    e.preventDefault();
    if (!titulo.trim() || !descripcion.trim() || !fecha) {
      setError("Rellena el título, la descripción y la fecha.");
      return;
    }
    const nueva = { id: actual?.id ?? crypto.randomUUID(), titulo: titulo.trim(), descripcion: descripcion.trim(), fecha, fotos };
    setActividades((lista) => (actual ? lista.map((a) => (a.id === actual.id ? nueva : a)) : [...lista, nueva]));
    avisar(actual ? "Cambios guardados" : "Actividad publicada");
    navigate("/actividades");
  };

  return (
    <>
      <Cabecera
        titulo={actual ? "Editar actividad" : "Nueva actividad"}
        descripcion="Al publicarla, la verán todas las familias."
      />
      <Tarjeta className="p-5 sm:p-8">
        <form onSubmit={guardar} noValidate className="space-y-6">
          <div className="grid gap-6 md:grid-cols-[1fr_220px]">
            <div>
              <Label htmlFor="titulo" required>Título</Label>
              <Input id="titulo" required maxLength={100} placeholder="Taller de pintura" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
            </div>
            <DatePicker id="fecha" label="Fecha" required placeholder="Elige el día" defaultDate={fecha} onChange={setFecha} />
          </div>
          <div>
            <Label htmlFor="descripcion" required>Descripción</Label>
            <TextArea id="descripcion" required rows={4} placeholder="Cuenta qué hicisteis y cómo fue" value={descripcion} onChange={setDescripcion} />
          </div>
          <div>
            <Label htmlFor="fotos">Fotos</Label>
            <SubirArchivos
              id="fotos"
              multiple
              texto="Elegir fotos o arrastrarlas aquí"
              ayuda="Antes de subirlas, comprueba que quienes aparecen han dado su permiso."
              extensiones={[".jpg", ".jpeg", ".png", ".webp"]}
              onArchivos={(archivos) =>
                setFotos((lista) => [
                  ...lista,
                  ...archivos.map((f) => ({ id: crypto.randomUUID(), nombre: f.name, url: URL.createObjectURL(f) })),
                ])
              }
            />
            {fotos.length > 0 && (
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {fotos.map((foto) => (
                  <li key={foto.id} className="relative overflow-hidden rounded-xl">
                    <img src={foto.url} alt={foto.nombre} className="aspect-square w-full object-cover" />
                    <button
                      type="button"
                      aria-label={`Quitar ${foto.nombre}`}
                      onClick={() => setFotos((lista) => lista.filter((f) => f.id !== foto.id))}
                      className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-white text-lg leading-none text-gray-700 shadow-theme-md hover:bg-error-50 hover:text-error-600"
                    >
                      ×
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          {error && <p role="alert" className="text-sm text-error-600 dark:text-error-400">{error}</p>}
          <div className="flex justify-end gap-3">
            <Button size="sm" variant="outline" onClick={() => navigate("/actividades")}>Cancelar</Button>
            <Button size="sm" type="submit">{actual ? "Guardar cambios" : "Publicar"}</Button>
          </div>
        </form>
      </Tarjeta>
    </>
  );
}
