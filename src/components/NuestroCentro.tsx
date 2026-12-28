import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import bustoFrancisco from '../assets/images/centro/busto-francisco.webp';
import capilla from '../assets/images/centro/capilla.webp';
import centro1 from '../assets/images/centro/centro-1.webp';
import centro2 from '../assets/images/centro/centro-2.webp';
import centro3 from '../assets/images/centro/centro-3.webp';
import centro4 from '../assets/images/centro/centro-4.webp';
import centro5 from '../assets/images/centro/centro-5.webp';
import centro6 from '../assets/images/centro/centro-6.webp';
import centro7 from '../assets/images/centro/centro-7.webp';
import fuenteJardin from '../assets/images/centro/fuente-jardin.webp';
import padreJesus1 from '../assets/images/centro/padre-jesus-1.webp';
import padreJesus2 from '../assets/images/centro/padre-jesus-2.webp';

// `portrait`: las verticales se ven enteras; las horizontales llenan el marco.
const GALLERY: { src: string; alt: string; portrait?: boolean }[] = [
  { src: capilla, alt: 'Capilla del Hospital de Jesús Nazareno', portrait: true },
  { src: centro4, alt: 'Salón del centro' },
  { src: centro5, alt: 'Habitación doble' },
  { src: fuenteJardin, alt: 'Fuente del jardín principal', portrait: true },
  { src: centro7, alt: 'Sala común con mesas y sillas' },
  { src: padreJesus2, alt: 'Imagen del Padre Jesús', portrait: true },
  { src: centro6, alt: 'Habitación doble con ventana' },
  { src: centro1, alt: 'Pasillo de las instalaciones', portrait: true },
  { src: bustoFrancisco, alt: 'Busto de Don Francisco en el Hospital de Jesús Nazareno' },
  { src: padreJesus1, alt: 'Altar del Padre Jesús con flores y velas' },
  { src: centro2, alt: 'Pasillo interior con pasamanos' },
  { src: centro3, alt: 'Placa junto a la entrada de una sala' },
];

type GalleryImage = (typeof GALLERY)[number];

type ZoomOrigin = { x: number; y: number; scale: number; clipPath: string };
type Zoom = { image: GalleryImage; origin: ZoomOrigin };

const ZOOM_TRANSITION = { duration: 0.45, ease: [0.4, 0, 0.2, 1] } as const;

const SCROLL_KEYS = [' ', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'];

// Recorte final: por fuera de la foto, para que no se coma su sombra.
const NO_CLIP = 'inset(-80px -80px -80px -80px round 0px)';

// Posición, escala y recorte que debe tener la foto ampliada para coincidir
// exactamente con cómo se ve en el carrusel.
function getZoomOrigin(img: HTMLImageElement, portrait = false): ZoomOrigin {
  const box = img.getBoundingClientRect();
  const { naturalWidth: w, naturalHeight: h } = img;
  if (!w || !h) return { x: 0, y: 0, scale: 0.9, clipPath: NO_CLIP };

  const viewportWidth = document.documentElement.clientWidth;
  const sliderScale = (portrait ? Math.min : Math.max)(box.width / w, box.height / h);
  const zoomedScale = Math.min((viewportWidth * 0.95) / w, (window.innerHeight * 0.9) / h, 1);
  const scale = sliderScale / zoomedScale;

  // Parte de la foto que el marco del carrusel deja fuera por cada lado.
  const cropX = Math.max(0, (w * sliderScale - box.width) / 2) / scale;
  const cropY = Math.max(0, (h * sliderScale - box.height) / 2) / scale;
  const radius = portrait ? 0 : parseFloat(getComputedStyle(img).borderRadius) / scale || 0;

  return {
    x: box.left + box.width / 2 - viewportWidth / 2,
    y: box.top + box.height / 2 - window.innerHeight / 2,
    scale,
    clipPath: `inset(${cropY}px ${cropX}px ${cropY}px ${cropX}px round ${radius}px)`,
  };
}

// Vista ampliada: la foto crece desde su sitio en el carrusel y vuelve a él al cerrar.
function GalleryModal({
  zoom,
  onClose,
  onClosed,
}: {
  zoom: Zoom | null;
  onClose: () => void;
  onClosed: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const transition = reduceMotion ? { duration: 0 } : ZOOM_TRANSITION;

  useEffect(() => {
    if (!zoom) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (SCROLL_KEYS.includes(e.key) && !(e.target instanceof HTMLButtonElement && e.key === ' ')) e.preventDefault();
    };
    window.addEventListener('keydown', onKeyDown);
    // Se bloquea el desplazamiento sin ocultar la barra de scroll: al ocultarla cambia
    // el ancho de la página y todo el contenido da un salto.
    const preventScroll = (e: WheelEvent | TouchEvent) => {
      const isPinch = 'touches' in e && e.touches.length > 1;
      if (!isPinch && e.cancelable) e.preventDefault();
    };
    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
    };
  }, [zoom, onClose]);

  return (
    <AnimatePresence onExitComplete={onClosed}>
      {zoom && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
            className="absolute inset-0 bg-white/55 backdrop-blur-2xl"
            onClick={onClose}
          />

          <motion.div
            className="relative z-10 w-full h-full flex items-center justify-center cursor-zoom-out"
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={0.8}
            onDragEnd={(_, info) => {
              if (Math.abs(info.offset.y) > 100 || Math.abs(info.velocity.y) > 300) onClose();
            }}
            onClick={onClose}
          >
            <motion.img
              initial={zoom.origin}
              animate={{ x: 0, y: 0, scale: 1, clipPath: NO_CLIP }}
              exit={zoom.origin}
              src={zoom.image.src}
              alt={zoom.image.alt}
              transition={transition}
              draggable={false}
              className="w-auto h-auto max-w-[95%] max-h-[90vh] rounded-2xl shadow-2xl object-contain will-change-transform"
            />
          </motion.div>

          <motion.button
            type="button"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ delay: 0.1, duration: 0.2 }}
            className="absolute top-6 right-6 z-20 p-2.5 bg-black/5 text-text-dark rounded-full backdrop-blur-md hover:bg-black/10 transition-colors cursor-pointer"
            onClick={onClose}
            aria-label="Cerrar imagen"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}

// La foto nueva entra por el lado hacia el que se avanza y la anterior sale por el contrario.
const SLIDE = {
  enter: (direction: number) => ({ x: direction > 0 ? '100%' : '-100%' }),
  center: { x: 0 },
  exit: (direction: number) => ({ x: direction > 0 ? '-100%' : '100%' }),
};

const ARROW =
  'absolute top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/90 text-brand shadow-[0_4px_16px_rgba(0,0,0,0.2)] transition-colors duration-200 hover:bg-brand hover:text-white cursor-pointer';

function Slider({ zoomedSrc, onZoom }: { zoomedSrc: string | null; onZoom: (zoom: Zoom) => void }) {
  const [[index, direction], setSlide] = useState([0, 1]);
  const reduceMotion = useReducedMotion();
  const railRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const dragged = useRef(false);
  const image = GALLERY[index];

  const step = (delta: 1 | -1) =>
    setSlide(([current]) => [(current + delta + GALLERY.length) % GALLERY.length, delta]);
  const goTo = (next: number) =>
    setSlide(([current, dir]) => (next === current ? [current, dir] : [next, next > current ? 1 : -1]));

  const openZoom = () => {
    if (photoRef.current) onZoom({ image, origin: getZoomOrigin(photoRef.current, image.portrait) });
  };

  // Centra la miniatura activa moviendo solo la tira, nunca la página.
  useEffect(() => {
    const rail = railRef.current;
    const thumb = rail?.children[index] as HTMLElement | undefined;
    if (!rail || !thumb) return;
    rail.scrollTo({
      top: thumb.offsetTop - (rail.clientHeight - thumb.offsetHeight) / 2,
      left: thumb.offsetLeft - (rail.clientWidth - thumb.offsetWidth) / 2,
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
  }, [index, reduceMotion]);

  // Difumina solo el extremo de la tira por el que quedan miniaturas.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const update = () => {
      const vertical = rail.scrollHeight > rail.clientHeight + 1;
      const position = vertical ? rail.scrollTop : rail.scrollLeft;
      const max = vertical ? rail.scrollHeight - rail.clientHeight : rail.scrollWidth - rail.clientWidth;
      rail.style.setProperty('--fade-start', `${Math.min(position, 44)}px`);
      rail.style.setProperty('--fade-end', `${Math.min(Math.max(max - position, 0), 44)}px`);
    };
    update();

    const resizeObserver = new ResizeObserver(update);
    resizeObserver.observe(rail);
    rail.addEventListener('scroll', update, { passive: true });
    return () => {
      resizeObserver.disconnect();
      rail.removeEventListener('scroll', update);
    };
  }, []);

  // Precarga las fotos contiguas para que el deslizamiento no entre en blanco.
  useEffect(() => {
    [1, -1].forEach((delta) => {
      new Image().src = GALLERY[(index + delta + GALLERY.length) % GALLERY.length].src;
    });
  }, [index]);

  return (
    <div
      role="group"
      aria-roledescription="carrusel"
      aria-label="Fotos de nuestro centro"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      }}
      className="animate-on-scroll max-w-[1080px] mx-auto rounded-[29px] bg-[#F9F5FF] p-3 sm:p-5"
    >
      <div className="relative lg:pl-[132px]">
        {/* Imagen central */}
        <div className="relative aspect-[4/3] sm:aspect-[16/9] overflow-hidden rounded-[20px] bg-accent/40">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={image.src}
              custom={direction}
              variants={SLIDE}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: reduceMotion ? 0 : 0.55, ease: [0.4, 0, 0.2, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.6}
              onPointerDown={() => {
                dragged.current = false;
              }}
              onDragStart={() => {
                dragged.current = true;
              }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60 || info.velocity.x < -400) step(1);
                else if (info.offset.x > 60 || info.velocity.x > 400) step(-1);
              }}
              onClick={() => {
                if (!dragged.current) openZoom();
              }}
              className="absolute inset-0 overflow-hidden cursor-zoom-in"
            >
              {/* Fondo de las fotos verticales: la propia foto, desenfocada y teñida de lavanda */}
              {image.portrait && (
                <img
                  src={image.src}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl opacity-35"
                />
              )}
              <img
                ref={(node) => {
                  // La foto que sale se desmonta después de montarse la nueva: no debe borrar su ref.
                  if (node) photoRef.current = node;
                }}
                src={image.src}
                alt={image.alt}
                draggable={false}
                // Mientras está ampliada se oculta aquí, como si fuera la misma foto la que se mueve.
                className={`relative h-full w-full rounded-[20px] select-none ${image.portrait ? 'object-contain' : 'object-cover'} ${
                  zoomedSrc === image.src ? 'invisible' : ''
                }`}
              />
            </motion.div>
          </AnimatePresence>

          <button type="button" onClick={() => step(-1)} aria-label="Foto anterior" className={`${ARROW} left-3 sm:left-5`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" onClick={() => step(1)} aria-label="Foto siguiente" className={`${ARROW} right-3 sm:right-5`}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={openZoom}
            className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 z-10 inline-flex h-10 w-10 sm:h-auto sm:w-auto items-center justify-center gap-2 rounded-full bg-white/90 sm:px-4 sm:py-2 text-[0.8125rem] font-semibold text-brand shadow-[0_4px_16px_rgba(0,0,0,0.2)] transition-colors duration-200 hover:bg-brand hover:text-white cursor-pointer"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7" />
            </svg>
            <span className="sr-only sm:not-sr-only">Ampliar</span>
          </button>
          <p
            aria-live="polite"
            className="pointer-events-none absolute bottom-3 left-3 sm:bottom-5 sm:left-5 z-10 m-0 rounded-full bg-white/90 px-4 py-2 text-[0.8125rem] font-semibold text-brand shadow-[0_4px_16px_rgba(0,0,0,0.2)] tabular-nums"
          >
            {index + 1} / {GALLERY.length}
            <span className="sr-only">: {image.alt}</span>
          </p>
        </div>

        {/* Miniaturas: tira vertical a la izquierda en escritorio, horizontal debajo en móvil */}
        <div
          ref={railRef}
          className="gallery-rail relative mt-3 flex gap-3 overflow-auto p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:absolute lg:inset-y-0 lg:left-0 lg:mt-0 lg:w-[112px] lg:flex-col"
        >
          {GALLERY.map((item, i) => (
            <button
              key={item.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Ver foto ${i + 1}: ${item.alt}`}
              aria-current={i === index ? 'true' : undefined}
              className={`h-[66px] w-[88px] lg:h-[78px] lg:w-full shrink-0 overflow-hidden rounded-xl p-0 border-0 cursor-pointer transition-[opacity,box-shadow] duration-300 ${
                i === index ? 'opacity-100 shadow-[0_0_0_3px_#640679]' : 'opacity-70 hover:opacity-100'
              }`}
            >
              <img src={item.src} alt="" loading="lazy" draggable={false} className="block h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

const HL = ({ text }: { text: string }) => (
  <span className="text-brand bg-accent/25 rounded-[6px] px-2">
    {text}
  </span>
);

function HeaderBlock() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Requiere algo más de espacio libre que el resto de bloques
    // "animate-on-scroll" antes de disparar el efecto.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -150px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`header-reveal text-center ${visible ? 'visible' : ''}`}>
      <p className="m-0 mb-3.5 text-brand text-[0.7375rem] font-semibold tracking-[0.12em] uppercase">
        Conócenos
      </p>
      <h2 className="m-0 text-text-dark font-semibold text-[clamp(2.025rem,6vw,4.5rem)] leading-[1.05] tracking-[-0.02em]">
        <HL text="Nuestro Centro" />
      </h2>
      <div className="h-5" />
      <p className="m-0 mx-auto text-[#757575] text-[1.0125rem] leading-[1.75] max-w-[560px]">
        Un espacio pensado para el bienestar, la vida en comunidad y la fe, donde cada rincón acompaña el
        día a día de nuestros residentes.
      </p>
    </div>
  );
}

export default function NuestroCentro() {
  const [zoom, setZoom] = useState<Zoom | null>(null);
  const [zoomedSrc, setZoomedSrc] = useState<string | null>(null);

  const openModal = (next: Zoom) => {
    setZoom(next);
    setZoomedSrc(next.image.src);
  };
  const closeModal = useCallback(() => setZoom(null), []);

  return (
    <section id="centro" className="bg-white">
      <div className="px-[clamp(22px,4vw,43px)]">

        <div className="h-[clamp(72px,12vw,45px)]" />

        {/* Cabecera centrada */}
        <HeaderBlock />

        <div className="h-[clamp(43px,6vw,72px)]" />

        <Slider zoomedSrc={zoomedSrc} onZoom={openModal} />

        <div className="h-[clamp(72px,12vw,144px)]" />
      </div>

      <GalleryModal zoom={zoom} onClose={closeModal} onClosed={() => setZoomedSrc(null)} />
    </section>
  );
}
