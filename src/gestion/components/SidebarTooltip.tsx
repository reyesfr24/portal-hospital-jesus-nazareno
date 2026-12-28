import { useState, useRef } from "react";
import { createPortal } from "react-dom";

interface SidebarTooltipProps {
  label: string;
  children: React.ReactNode;
  enabled?: boolean;
}

export default function SidebarTooltip({
  label,
  children,
  enabled = true,
}: SidebarTooltipProps) {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseEnter = () => {
    if (!enabled) return;
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setCoords({
        top: rect.top + rect.height / 2,
        left: rect.right + 14,
      });
    }
    setVisible(true);
  };

  const handleMouseLeave = () => setVisible(false);

  return (
    <div ref={ref} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {children}
      {visible && enabled && createPortal(
        <div
          style={{
            position: "fixed",
            top: coords.top,
            left: coords.left,
            transform: "translateY(-50%)",
            zIndex: 9999,
          }}
          className="pointer-events-none"
        >
          <div className="relative bg-white dark:bg-gray-800 border border-brand-500 dark:border-brand-400 text-gray-700 dark:text-gray-200 text-sm font-medium px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap">
            {/* Flecha: cuadrado rotado, mitad oculta bajo la burbuja */}
            <div className="absolute right-full top-1/2 translate-x-[4px] -translate-y-1/2 w-2 h-2 rotate-45 bg-white dark:bg-gray-800 border-l border-b border-brand-500 dark:border-brand-400" />
            {label}
          </div>
        </div>,
        document.body,
      )}
    </div>
  );
}
