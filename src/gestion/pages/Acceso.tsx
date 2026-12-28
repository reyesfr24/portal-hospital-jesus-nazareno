import { Navigate } from "react-router";
import emblema from "../../assets/logos/redondo-negativo.png";
import Button from "../components/Button";
import Logo from "../components/Logo";
import { useSesion } from "../context/SesionContext";

export default function Acceso() {
  const { rol, entrar } = useSesion();
  if (rol) return <Navigate to="/" replace />;

  return (
    <main className="grid min-h-screen bg-white dark:bg-gray-900 lg:grid-cols-2">
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <Logo className="-ml-4 mb-8 h-20 w-auto max-w-full object-contain object-left lg:hidden" />
          <h1 className="text-title-sm font-semibold text-gray-800 dark:text-white/90">Panel de gestión</h1>
          <p className="mb-8 mt-2 text-sm text-gray-500 dark:text-gray-400">
            Entra con tu cuenta de la residencia para publicar actividades y menús.
          </p>
          <Button className="w-full" startIcon={<IconoMicrosoft />} onClick={() => entrar("administrador")}>
            Entrar con Microsoft
          </Button>
          <p className="mt-4 rounded-lg bg-warning-50 px-4 py-3 text-theme-xs text-warning-700 dark:bg-warning-500/15 dark:text-warning-300">
            Versión de prueba: el botón todavía no comprueba tu cuenta y los datos son inventados.
          </p>
        </div>
      </div>
      <div className="hidden items-center justify-center bg-brand-500 lg:flex">
        <img src={emblema} alt="" className="w-2/3 max-w-md" />
      </div>
    </main>
  );
}

function IconoMicrosoft() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#f25022" d="M0 0h8.5v8.5H0z" />
      <path fill="#7fba00" d="M9.5 0H18v8.5H9.5z" />
      <path fill="#00a4ef" d="M0 9.5h8.5V18H0z" />
      <path fill="#ffb900" d="M9.5 9.5H18V18H9.5z" />
    </svg>
  );
}
