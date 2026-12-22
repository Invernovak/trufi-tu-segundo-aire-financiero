import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { onPageLoaderDone } from "@/lib/pageLoader";

type Stat = {
  eyebrow?: string;
  value: number;
  /** Desde dónde arranca el conteo animado */
  from: number;
  prefix?: string;
  label: string;
  variant: "dark" | "light" | "mint";
};

const STATS: Stat[] = [
  { eyebrow: "Desde", value: 2019, from: 2000, label: "Grupo CTL en el mercado de libranzas", variant: "dark" },
  { value: 430, from: 0, prefix: "+", label: "Municipios con cobertura", variant: "light" },
  { value: 21, from: 0, label: "Convenios con pagadurías", variant: "light" },
  { eyebrow: "En", value: 2026, from: 2019, label: "Nace TRUFI, nuestra nueva marca", variant: "mint" },
];

const HISTORY: { dot: string; text: React.ReactNode }[] = [
  {
    dot: "bg-primary",
    text: (
      <>
        <strong className="font-bold text-primary">TRUFI</strong> es la marca de{" "}
        <strong className="font-bold text-primary">Grupo CTL S.A.S.</strong>, una empresa colombiana especializada
        en créditos de libranza desde 2019.
      </>
    ),
  },
  {
    dot: "bg-violet-400",
    text: (
      <>
        Desde entonces hemos acompañado a pensionados y empleados del sector público en más de 430 municipios del
        país, con procesos digitales y una atención cercana.
      </>
    ),
  },
  {
    dot: "bg-secondary",
    text: (
      <>
        En 2026 renovamos nuestra imagen y nació <strong className="font-bold text-primary">TRUFI</strong>: el mismo
        respaldo de Grupo CTL, ahora con una marca nueva y un proceso 100&nbsp;% digital.
      </>
    ),
  },
];

const CARD_STYLES: Record<Stat["variant"], { card: string; eyebrow: string; value: string; label: string }> = {
  dark: {
    card: "bg-primary shadow-[0_12px_32px_rgba(45,27,105,0.25)]",
    eyebrow: "text-white/70",
    value: "text-white",
    label: "text-violet-200",
  },
  light: {
    card: "bg-white border border-violet-100 shadow-[0_12px_32px_rgba(45,27,105,0.10)]",
    eyebrow: "text-primary/60",
    value: "text-primary",
    label: "text-primary",
  },
  mint: {
    card: "bg-secondary shadow-[0_12px_32px_rgba(45,27,105,0.15)]",
    eyebrow: "text-primary/70",
    value: "text-[#1f2b2f]",
    label: "text-primary",
  },
};

const COUNT_DURATION = 1400; // ms
const STAGGER = 150; // ms entre tarjeta y tarjeta

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Número que cuenta desde `from` hasta `to` cuando `start` pasa a true */
const CountUp = ({ from, to, start, delay }: { from: number; to: number; start: boolean; delay: number }) => {
  const [current, setCurrent] = useState(from);

  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) {
      setCurrent(to);
      return;
    }
    let frame = 0;
    let startTime: number | null = null;
    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const progress = Math.min((now - startTime) / COUNT_DURATION, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // arranca rápido y frena al final
        setCurrent(Math.round(from + (to - from) * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [start, from, to, delay]);

  return <>{current}</>;
};

/**
 * Logo junto a la etiqueta: aparecen Grupo CTL y TRUFI, se juntan girando de lado
 * y queda el logo oficial ("Una marca de Grupo CTL S.A.S."). Los pasos están en index.css (brand-intro-*).
 * Arranca cuando el logo está en pantalla y ya terminó la pantalla de carga, y se repite en ciclo.
 */
const BrandIntro = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let inView = false;
    let loaderDone = false;
    const tryStart = () => {
      if (inView && loaderDone) setPlaying(true);
    };
    const cancelLoader = onPageLoaderDone(() => {
      loaderDone = true;
      tryStart();
    });
    if (typeof IntersectionObserver === "undefined") {
      inView = true;
      tryStart();
      return cancelLoader;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          inView = true;
          tryStart();
          observer.disconnect();
        }
      },
      { threshold: 1 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelLoader();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn("brand-intro relative h-11 w-[168px] shrink-0 [perspective:600px]", playing && "is-playing")}
    >
      <div className="absolute inset-y-0 left-0 flex items-center">
        <img src="/logos/grupo-ctl.webp" alt="" aria-hidden="true" className="brand-intro-ctl h-7 w-auto" />
      </div>
      <div className="absolute inset-y-0 left-[90px] flex items-center">
        <img
          src="/logos/trufi-confianza-positivo.svg"
          alt=""
          aria-hidden="true"
          className="brand-intro-trufi h-[26px] w-auto"
        />
      </div>
      <div className="absolute inset-y-0 left-0 flex items-center">
        <img
          src="/logos/trufi-marca-positivo.svg"
          alt="TRUFI, una marca de Grupo CTL S.A.S."
          className="brand-intro-final h-11 w-auto"
        />
      </div>
    </div>
  );
};

const OurHistory = () => {
  const cardsRef = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState(false);

  // Las tarjetas aparecen y cuentan cuando ellas mismas entran en pantalla (una sola vez).
  // En celular quedan debajo del texto, así que se animan cuando la persona llega a ellas.
  useEffect(() => {
    const el = cardsRef.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-[#f8f6fc] py-16 md:py-24">
      <div className="container px-4">
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Texto de la historia */}
          <div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-x-4">
              <span className="inline-flex items-center rounded-full border border-primary/10 bg-primary/5 px-3 py-1.5 sm:px-4 text-xs font-bold uppercase tracking-widest text-primary">
                Nuestra historia
              </span>
              <BrandIntro />
            </div>
            <h2 className="mt-4 font-archive text-4xl font-black tracking-tight text-primary md:text-5xl">
              Nuestra <span className="text-[#7a5aab]">historia</span>
            </h2>
            <div className="mt-6 h-1.5 w-16 rounded-full bg-violet-300" aria-hidden="true" />

            {/* En celular y tablet: recuadro con línea de tiempo (un punto por momento de la historia).
                En computador (lg) se ve como texto normal, sin recuadro ni línea. */}
            <div className="mt-6 rounded-2xl border border-violet-100 bg-white p-5 shadow-[0_12px_32px_rgba(45,27,105,0.08)] sm:p-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
              <div className="relative space-y-5 text-base leading-relaxed text-primary/80 md:text-lg lg:space-y-4">
                {HISTORY.map((item, i) => (
                  <div key={i} className="relative pl-7 lg:pl-0">
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute left-0 top-[0.45em] h-3 w-3 rounded-full ring-4 ring-white lg:hidden",
                        item.dot,
                      )}
                    />
                    <p>{item.text}</p>
                  </div>
                ))}
                {/* Línea de tiempo (va al final para no sumar espacio arriba del primer párrafo) */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 left-[5px] top-3 w-0.5 rounded-full bg-gradient-to-b from-primary via-violet-300 to-secondary lg:hidden"
                />
              </div>
            </div>
          </div>

          {/* Tarjetas con las cifras */}
          <ul ref={cardsRef} className="grid grid-cols-2 gap-3 sm:gap-5">
            {STATS.map((stat, i) => {
              const styles = CARD_STYLES[stat.variant];
              const delay = i * STAGGER;
              return (
                <li
                  key={stat.label}
                  style={{ transitionDelay: `${delay}ms` }}
                  className={cn(
                    "flex min-h-[10.5rem] flex-col justify-end rounded-2xl p-4 transition-all duration-700 ease-out sm:min-h-[12.5rem] sm:p-7",
                    styles.card,
                    visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
                  )}
                >
                  {stat.eyebrow && (
                    <span className={cn("text-xs font-bold uppercase tracking-[0.15em] sm:text-sm", styles.eyebrow)}>
                      {stat.eyebrow}
                    </span>
                  )}
                  <span className="sr-only">
                    {stat.prefix}
                    {stat.value}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-1 font-archive text-4xl font-black leading-none tabular-nums sm:text-5xl lg:text-6xl",
                      styles.value,
                    )}
                  >
                    {stat.prefix}
                    <CountUp from={stat.from} to={stat.value} start={visible} delay={delay} />
                  </span>
                  <span className={cn("mt-3 text-sm font-semibold leading-snug sm:text-base", styles.label)}>
                    {stat.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default OurHistory;
