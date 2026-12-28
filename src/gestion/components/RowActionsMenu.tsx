import { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router";

export interface Action {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  href?: string;
  variant?: "default" | "danger";
}

interface RowActionsMenuProps {
  actions: Action[];
}

export default function RowActionsMenu({ actions }: RowActionsMenuProps) {
  const [open, setOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Calcular posición del dropdown al abrir
  const handleOpen = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + window.scrollY + 4,
        left: rect.right + window.scrollX,
      });
    }
    setOpen((v) => !v);
  };

  // Cerrar al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        buttonRef.current?.contains(e.target as Node) ||
        dropdownRef.current?.contains(e.target as Node)
      ) return;
      setOpen(false);
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }
  }, [open]);

  // Cerrar al hacer scroll
  useEffect(() => {
    if (open) {
      const close = () => setOpen(false);
      window.addEventListener("scroll", close, true);
      return () => window.removeEventListener("scroll", close, true);
    }
  }, [open]);

  const dropdown = open ? (
    <div
      ref={dropdownRef}
      style={{ position: "absolute", top: coords.top, left: coords.left, transform: "translateX(-100%)" }}
      className="z-[9999] min-w-[148px] w-max rounded-xl border border-gray-100 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-900"
    >
      {actions.map((action, i) =>
        action.href ? (
          <Link
            key={i}
            to={action.href}
            onClick={() => setOpen(false)}
            className="flex w-full items-center gap-2.5 px-3.5 py-2 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            <span className="text-gray-400 dark:text-gray-500">{action.icon}</span>
            {action.label}
          </Link>
        ) : (
          <button
            key={i}
            type="button"
            onClick={() => { action.onClick?.(); setOpen(false); }}
            className={`flex w-full items-center gap-2.5 px-3.5 py-2 text-sm transition-colors ${
              action.variant === "danger"
                ? "text-error-600 hover:bg-error-50 dark:text-error-400 dark:hover:bg-error-500/10"
                : "text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800"
            }`}
          >
            <span className={action.variant === "danger" ? "text-error-400 dark:text-error-500" : "text-gray-400 dark:text-gray-500"}>
              {action.icon}
            </span>
            {action.label}
          </button>
        ),
      )}
    </div>
  ) : null;

  return (
    <div className="flex justify-center">
      <button
        ref={buttonRef}
        type="button"
        onClick={handleOpen}
        className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
        aria-label="Acciones"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <circle cx="8" cy="3" r="1.25" />
          <circle cx="8" cy="8" r="1.25" />
          <circle cx="8" cy="13" r="1.25" />
        </svg>
      </button>

      {createPortal(dropdown, document.body)}
    </div>
  );
}
