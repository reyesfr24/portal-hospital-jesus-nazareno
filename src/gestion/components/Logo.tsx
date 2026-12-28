import emblema from "../../assets/logos/logo-positivo.png";
import logo from "../../assets/logos/logo-transparente-alargado.png";

// En modo oscuro los logos se pasan a blanco. El emblema tiene fondo blanco:
// se invierte y se funde con lo que tiene detrás para que no se vea el cuadrado.
const OSCURO = "dark:brightness-0 dark:invert";
const OSCURO_EMBLEMA = "dark:mix-blend-screen dark:brightness-125 dark:grayscale dark:invert";

/** Logo de la residencia. `soloEmblema` muestra solo la corona, para el menú plegado. */
export default function Logo({ soloEmblema = false, className = "" }: { soloEmblema?: boolean; className?: string }) {
  return (
    <img
      src={soloEmblema ? emblema : logo}
      alt="Hospital de Jesús Nazareno"
      className={`${soloEmblema ? OSCURO_EMBLEMA : OSCURO} ${className}`}
    />
  );
}
