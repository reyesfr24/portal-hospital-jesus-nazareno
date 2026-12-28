import { Link } from "react-router";

export default function NoEncontrada() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-title-sm font-semibold text-gray-800 dark:text-white/90">Página no encontrada</h1>
      <p className="mt-2 text-gray-500 dark:text-gray-400">La dirección a la que intentas acceder no existe.</p>
      <Link to="/" className="mt-6 inline-block font-medium text-brand-500 underline underline-offset-4 dark:text-brand-300">
        Volver al inicio
      </Link>
    </div>
  );
}
