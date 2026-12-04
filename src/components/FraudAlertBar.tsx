import { useEffect, useRef } from "react";
import { AlertTriangle } from "lucide-react";

// Aviso de prevención de fraude (igual al de grupoctl.co, con los colores de TRUFI).
// Va fijo debajo del menú en todas las páginas. Publica su altura en la variable
// CSS --alert-h para que el contenido de la página se corra y no quede tapado.
const FraudAlertBar = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const update = () => root.style.setProperty("--alert-h", `${el.offsetHeight}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--alert-h");
    };
  }, []);

  const Icon = ({ className = "" }: { className?: string }) => (
    <AlertTriangle
      aria-hidden="true"
      className={`shrink-0 w-7 h-7 md:w-9 md:h-9 fill-[#FDD42B] text-slate-900 ${className}`}
      strokeWidth={2.25}
    />
  );

  return (
    <div ref={ref} role="alert" className="bg-white border-b border-slate-200 shadow-sm">
      <div className="container px-3 md:px-6 py-1.5">
        <div className="mx-auto max-w-4xl flex items-center justify-center gap-3 md:gap-5 rounded-xl border-2 border-primary px-3 md:px-6 py-1.5">
          <Icon />
          <div className="text-center min-w-0">
            <p className="text-center text-primary font-bold uppercase tracking-wide text-[11px] leading-tight md:text-sm">
              TRUFI, una marca de Grupo CTL, no solicita dinero para tramitar tu crédito
            </p>
            <p className="text-center text-primary/80 text-[10px] leading-tight md:text-xs mt-0.5">
              Si alguien te pide dinero en nuestro nombre, no lo entregues y repórtalo de inmediato a nuestros canales de atención.
            </p>
          </div>
          <Icon className="hidden sm:block" />
        </div>
      </div>
    </div>
  );
};

export default FraudAlertBar;
