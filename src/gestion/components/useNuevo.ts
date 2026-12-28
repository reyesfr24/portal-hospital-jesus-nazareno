import { useSearchParams } from "react-router";

/** Abre el formulario de alta con `?nuevo` en la dirección, para poder enlazarlo desde Inicio. */
export function useNuevo() {
  const [params, setParams] = useSearchParams();
  return {
    abierto: params.has("nuevo"),
    abrir: () => setParams({ nuevo: "" }),
    cerrar: () => setParams({}, { replace: true }),
  };
}
