import { Building2 } from "lucide-react";

export interface Convenio {
  name: string;
  logo?: string;
}

/** Tarjetas de pagadurías con convenio: logo de la entidad y su nombre completo debajo. */
const ConveniosGrid = ({ items }: { items: Convenio[] }) => (
  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
    {items.length > 0 ? (
      items.map((item) => (
        <div
          key={item.name}
          className="flex flex-col items-center justify-start gap-2 rounded-xl border border-slate-100 bg-white p-3 text-center shadow-sm hover:shadow-md hover:border-emerald-200 transition-all"
        >
          <div className="flex h-12 w-full items-center justify-center">
            {item.logo ? (
              <img
                src={item.logo}
                alt={`Logo ${item.name}`}
                loading="lazy"
                className="max-h-12 max-w-full object-contain"
              />
            ) : (
              <Building2 className="h-8 w-8 text-slate-300" />
            )}
          </div>
          <span className="text-xs font-medium leading-snug text-slate-600 text-center">{item.name}</span>
        </div>
      ))
    ) : (
      <div className="col-span-full py-8 text-center text-slate-400 italic">
        No se encontraron resultados en esta categoría
      </div>
    )}
  </div>
);

export default ConveniosGrid;
