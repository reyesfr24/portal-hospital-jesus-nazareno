const aFecha = (iso: string) => new Date(`${iso}T00:00:00`);

export const fechaLarga = (iso: string) =>
  aFecha(iso).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });

export function hoy() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export const recientesPrimero = <T extends { fecha: string }>(lista: T[]) =>
  [...lista].sort((a, b) => b.fecha.localeCompare(a.fecha));

/** Compara textos sin distinguir mayúsculas ni tildes. */
export const contiene = (texto: string, busqueda: string) => {
  const limpiar = (s: string) => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
  return limpiar(texto).includes(limpiar(busqueda.trim()));
};

// 32 caracteres, sin los que se confunden al leerlos (0/O, 1/I).
const ALFABETO = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generarCodigo() {
  const letras = Array.from(crypto.getRandomValues(new Uint8Array(8)), (n) => ALFABETO[n % ALFABETO.length]).join("");
  return `${letras.slice(0, 4)}-${letras.slice(4)}`;
}
