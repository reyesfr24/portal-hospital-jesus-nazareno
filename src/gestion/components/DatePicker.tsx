import { useEffect, useRef, useState } from "react";
import flatpickr from "flatpickr";
import { Spanish } from "flatpickr/dist/l10n/es";
import "flatpickr/dist/flatpickr.css";
import Label from "./Label";
import { CalenderIcon } from "./iconos";

type PropsType = {
  id: string;
  /** Recibe la fecha como AAAA-MM-DD, o cadena vacía al limpiarla. */
  onChange: (fecha: string) => void;
  defaultDate?: string;
  label?: string;
  required?: boolean;
  placeholder?: string;
};

export default function DatePicker({
  id,
  onChange,
  label,
  defaultDate,
  placeholder,
  required,
}: PropsType) {
  const inputRef = useRef<HTMLInputElement>(null);
  const instanceRef = useRef<flatpickr.Instance | null>(null);
  const onChangeRef = useRef(onChange);
  const initialDateRef = useRef(defaultDate);
  const [hasValue, setHasValue] = useState(!!defaultDate);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    if (!inputRef.current) return;
    const instance = flatpickr(inputRef.current, {
      static: true,
      disableMobile: true,
      monthSelectorType: "static",
      dateFormat: "Y-m-d",
      locale: Spanish,
      defaultDate: initialDateRef.current,
      // El valor se guarda como AAAA-MM-DD y se muestra como DD-MM-AAAA.
      formatDate: (date) => flatpickr.formatDate(date, "d-m-Y"),
      onChange: (dates) => {
        setHasValue(dates.length > 0);
        onChangeRef.current(dates[0] ? flatpickr.formatDate(dates[0], "Y-m-d") : "");
      },
    });
    instanceRef.current = instance;

    return () => {
      instance.destroy();
      instanceRef.current = null;
    };
  }, []);

  const handleClear = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    instanceRef.current?.clear();
  };

  return (
    <div>
      {label && <Label htmlFor={id} required={required}>{label}</Label>}

      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          placeholder={placeholder}
          className="h-11 w-full rounded-lg border appearance-none px-4 py-2.5 text-sm shadow-theme-xs placeholder:text-gray-400 focus:outline-hidden focus:ring-3 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 bg-transparent text-gray-800 border-gray-300 focus:border-brand-300 focus:ring-brand-500/20 dark:border-gray-700 dark:focus:border-brand-800"
        />

        {hasValue ? (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300 transition-colors"
            title="Limpiar fecha"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="size-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        ) : (
          <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
            <CalenderIcon className="size-6" />
          </span>
        )}
      </div>
    </div>
  );
}
