import type { CSSProperties } from "react";
import { Building2 } from "lucide-react";

export interface Convenio {
  /** Nombre principal de la entidad */
  name: string;
  /** Texto pequeño debajo (nombre completo), solo donde aporta: CASUR y CREMIL */
  detail?: string;
  logo?: string;
  /** Palabras extra para el buscador; no se muestran (p. ej. "Medellín" para encontrar Educame) */
  keywords?: string;
}

/** Lista de convenios: logo a la izquierda (todos del mismo alto) y el nombre al lado en una "pastilla", en dos columnas. */
const ConveniosGrid = ({ items }: { items: Convenio[] }) => {
  if (items.length === 0) {
    return (
      <div className="py-8 text-center text-slate-500 italic">
        No se encontraron resultados en esta categoría
      </div>
    );
  }

  return (
    // En computador: dos columnas que se llenan de arriba hacia abajo (la izquierda primero)
    <ul
      className={items.length > 2 ? "grid md:grid-cols-2 md:grid-flow-col md:[grid-template-rows:repeat(var(--rows),auto)] md:gap-x-8" : "md:max-w-xl"}
      style={{ "--rows": Math.ceil(items.length / 2) } as CSSProperties}
    >
      {items.map((item) => (
        <li
          key={item.name}
          className="flex items-center gap-3 sm:gap-4 py-2.5"
        >
          <div className="flex h-10 w-[4.5rem] sm:w-24 md:w-28 shrink-0 items-center justify-center">
            {item.logo ? (
              <img
                src={item.logo}
                alt={`Logo ${item.name}`}
                loading="lazy"
                className="max-h-10 max-w-full object-contain"
              />
            ) : (
              <Building2 className="h-7 w-7 text-slate-300" />
            )}
          </div>
          <div className="min-w-0">
            {/* Nombre en una pastilla (no es clicable, solo resalta el nombre) */}
            <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-sm md:text-base font-semibold leading-snug text-emerald-900 shadow-sm">
              {item.name}
            </span>
            {item.detail && (
              <p className="mt-1 pl-1 text-xs md:text-sm leading-snug text-slate-500">{item.detail}</p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default ConveniosGrid;
