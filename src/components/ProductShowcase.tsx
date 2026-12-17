import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Car, Home, Wallet, CheckCircle2, ArrowRight, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

import { WHATSAPP_URL } from "@/lib/whatsapp";
export interface ShowcaseItem {
    title: string;
    highlight: string;
    description: string;
    features: string[];
    image: string;
    badge: string;
    badgeColor: string; // e.g., "bg-blue-50 text-blue-600"
    badgeDotColor: string; // e.g., "bg-blue-600"
    titleColor: string; // e.g., "text-primary"
    checkColor: string; // e.g., "text-green-500 fill-green-50"
    buttonColor: string; // e.g., "bg-primary"
    buttonShadow: string; // e.g., "shadow-primary/25"
    imageClassName?: string;
}

export interface ProductShowcaseProps {
    defaultTab?: string;
    data?: {
        credito: ShowcaseItem;
        vivienda: ShowcaseItem;
        vehiculo: ShowcaseItem;
        tranquilidad?: ShowcaseItem;
    };
    accentColor?: string; // Optional global accent color override for tabs
}

const defaultData: {
    tranquilidad: ShowcaseItem;
    credito: ShowcaseItem;
    vivienda: ShowcaseItem;
    vehiculo: ShowcaseItem;
} = {
    tranquilidad: {
        title: "Tu",
        highlight: "tranquilidad",
        description: "Unifica todas tus deudas en una sola cuota cómoda con descuento directo de tu nómina o mesada.",
        features: ["Unificación de deudas en una sola cuota", "Compra de cartera al 100%", "Reduce tu carga financiera mensual", "Descuento directo de nómina/mesada"],
        image: "/images/trufi/tu-tranquilidad-fuerzap2.webp",
        badge: "SANEAMIENTO",
        badgeColor: "bg-orange-50 text-orange-600",
        badgeDotColor: "bg-orange-600",
        titleColor: "text-orange-600",
        checkColor: "text-orange-500 fill-orange-50",
        buttonColor: "bg-orange-600 hover:bg-orange-700",
        buttonShadow: "shadow-orange-600/25 hover:shadow-orange-600/40",
    },
    credito: {
        title: "Tu libranza para",
        highlight: "Libre inversión",
        description: "Cumple tus sueños hoy mismo. Financiación flexible para viajes, educación, tecnología o lo que necesites para tu bienestar y el de tu familia.",
        features: ["Aprobación en 24h", "Sin codeudor", "Plazos hasta 144 meses", "Tasa competitiva"],
        image: "/images/trufi/happy-client-credit.webp",
        badge: "Libre Inversión",
        badgeColor: "bg-blue-50 text-blue-600",
        badgeDotColor: "bg-blue-600",
        titleColor: "text-primary",
        checkColor: "text-green-500 fill-green-50",
        buttonColor: "bg-primary hover:bg-primary/90",
        buttonShadow: "shadow-primary/25 hover:shadow-primary/40",
    },
    vivienda: {
        title: "Dale vida a",
        highlight: "Vivienda",
        description: "Dale un nuevo aire a tu hogar. Remodela tu vivienda, tu estabilidad y trayectoria son tu mejor garantía.",
        features: ["Sin hipoteca", "Desembolso directo", "Mejora tu patrimonio", "Trámite 100% digital"],
        image: "/images/trufi/happy-client-house.webp",
        badge: "Vivienda",
        badgeColor: "bg-emerald-50 text-emerald-600",
        badgeDotColor: "bg-emerald-600",
        titleColor: "text-emerald-600",
        checkColor: "text-emerald-500 fill-emerald-50",
        buttonColor: "bg-emerald-600 hover:bg-emerald-700",
        buttonShadow: "shadow-emerald-600/25 hover:shadow-emerald-600/40",
    },
    vehiculo: {
        title: "Adquiere el vehículo que",
        highlight: "necesitas",
        description: "Ya sea para tus diligencias personales o para impulsar un negocio.",
        features: ["Sin codeudor", "Plazos cómodos", "Aprobación rápida", "Cuota fija durante todo el plazo"],
        image: "/images/trufi/vehiculo-pensionado-1.webp",
        badge: "VIAJA CÓMODO",
        badgeColor: "bg-violet-50 text-violet-600",
        badgeDotColor: "bg-violet-600",
        titleColor: "text-violet-600",
        checkColor: "text-violet-500 fill-violet-50",
        buttonColor: "bg-violet-600 hover:bg-violet-700",
        buttonShadow: "shadow-violet-600/25 hover:shadow-violet-600/40",
    },
};

// En celular la foto se encuadra hacia arriba (donde están las caras); el encuadre
// especial de cada foto (imageClassName) se aplica solo en computador
const DESKTOP_IMAGE_CLASSES: Record<string, string> = {
    "object-right-bottom": "md:object-right-bottom",
    "object-center": "md:object-center",
    "object-top": "md:object-top",
    "object-bottom": "md:object-bottom",
    "object-left": "md:object-left",
    "object-right": "md:object-right",
};
const desktopImageClass = (classes?: string) =>
    classes?.split(" ").map((c) => DESKTOP_IMAGE_CLASSES[c] ?? c).join(" ");

type ShowcaseKey = "tranquilidad" | "credito" | "vivienda" | "vehiculo";

const SLIDES: { key: ShowcaseKey; label: string; icon: typeof Wallet }[] = [
    { key: "tranquilidad", label: "Tu tranquilidad", icon: ShieldCheck },
    { key: "credito", label: "Libre inversión", icon: Wallet },
    { key: "vivienda", label: "Vivienda", icon: Home },
    { key: "vehiculo", label: "Vehículo", icon: Car },
];

// Tiempo que se muestra cada tarjeta antes de pasar a la siguiente
const AUTOPLAY_MS = 6000;

const scrollToSimulator = () => {
    const simulator = document.getElementById("credit-simulator");
    if (!simulator) return;
    // Dejar el simulador visible debajo del menú fijo (centrado si cabe)
    const headerHeight = document.querySelector("header")?.getBoundingClientRect().height ?? 80;
    const rect = simulator.getBoundingClientRect();
    const available = window.innerHeight - headerHeight;
    const offset = rect.height + 32 < available
        ? headerHeight + (available - rect.height) / 2
        : headerHeight + 16;
    window.scrollTo({ top: window.scrollY + rect.top - offset, behavior: "smooth" });
};

/**
 * Carrusel "Un crédito, múltiples destinos": las tarjetas pasan solas cada 6 segundos, de la primera
 * a la última (sin volver a empezar). Se detiene al tocar, deslizar o usar las flechas, y se pausa
 * mientras el mouse está encima. Arriba quedan los nombres para ir directo a cada una.
 */
const ProductShowcase = ({ defaultTab = "tranquilidad", data = defaultData }: ProductShowcaseProps) => {
    const slides = SLIDES.filter((slide) => data[slide.key]);
    const startIndex = Math.max(0, slides.findIndex((slide) => slide.key === defaultTab));

    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false, align: "start", startIndex });
    const [selected, setSelected] = useState(startIndex);
    // playing: sigue pasando solo (se apaga al interactuar o al llegar a la última); hovering: mouse encima
    const [playing, setPlaying] = useState(
        () => typeof window === "undefined" || !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
        if (!emblaApi) return;
        const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
        // Tocar o deslizar una tarjeta detiene el carrusel
        const onPointerDown = () => setPlaying(false);
        onSelect();
        emblaApi.on("select", onSelect);
        emblaApi.on("reInit", onSelect);
        emblaApi.on("pointerDown", onPointerDown);
        return () => {
            emblaApi.off("select", onSelect);
            emblaApi.off("reInit", onSelect);
            emblaApi.off("pointerDown", onPointerDown);
        };
    }, [emblaApi]);

    useEffect(() => {
        if (!emblaApi || !playing || hovering) return;
        const timer = window.setTimeout(() => {
            if (emblaApi.canScrollNext()) emblaApi.scrollNext();
            else setPlaying(false);
        }, AUTOPLAY_MS);
        return () => window.clearTimeout(timer);
    }, [emblaApi, playing, hovering, selected]);

    const goTo = useCallback((index: number) => {
        setPlaying(false);
        emblaApi?.scrollTo(index);
    }, [emblaApi]);

    return (
        <section className="py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="section-head max-w-3xl">
                    <Badge variant="secondary" className="px-4 py-1.5 text-primary text-sm font-semibold tracking-wide uppercase bg-primary/10">
                        Tu Crédito de Libranza
                    </Badge>
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 text-center">
                        Un crédito, múltiples destinos
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto text-center">
                        Úsalo para lo que realmente necesitas en este momento de tu vida
                    </p>
                </div>

                <div
                    className="w-full max-w-6xl mx-auto"
                    role="region"
                    aria-roledescription="carrusel"
                    aria-label="Destinos de tu crédito"
                >
                    {/* Nombres arriba para ir directo a cada tarjeta */}
                    <div className="flex justify-center mb-4">
                        <div className="grid w-full max-w-3xl grid-cols-2 md:grid-cols-4 gap-1 p-1.5 bg-gray-100/80 rounded-2xl md:rounded-full border border-gray-200 shadow-sm">
                            {slides.map((slide, index) => {
                                const Icon = slide.icon;
                                const active = index === selected;
                                return (
                                    <button
                                        key={slide.key}
                                        type="button"
                                        onClick={() => goTo(index)}
                                        aria-current={active ? "true" : undefined}
                                        className={cn(
                                            "rounded-full py-2 px-2 flex items-center justify-center gap-2 transition-all duration-300",
                                            active ? "bg-white text-primary shadow-md" : "text-gray-600 hover:text-primary"
                                        )}
                                    >
                                        <span className={cn("p-1.5 rounded-full transition-colors", active ? "bg-primary/10" : "bg-gray-200/50")}>
                                            <Icon className="w-4 h-4 md:w-5 md:h-5" />
                                        </span>
                                        <span className="font-bold text-xs md:text-sm">{slide.label}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Tarjetas */}
                    <div
                        className="overflow-hidden"
                        ref={emblaRef}
                        onMouseEnter={() => setHovering(true)}
                        onMouseLeave={() => setHovering(false)}
                        onFocusCapture={() => setHovering(true)}
                        onBlurCapture={() => setHovering(false)}
                    >
                        <div className="flex touch-pan-y -ml-4">
                            {slides.map((slide, index) => {
                                const item = data[slide.key] as ShowcaseItem;
                                return (
                                    <div
                                        key={slide.key}
                                        className="min-w-0 shrink-0 grow-0 basis-full pl-4 flex"
                                        role="group"
                                        aria-roledescription="tarjeta"
                                        aria-label={`${index + 1} de ${slides.length}: ${slide.label}`}
                                    >
                                        <div className="w-full bg-white rounded-3xl md:rounded-[2.5rem] shadow-lg border border-gray-100 overflow-hidden flex flex-col md:grid md:grid-cols-2">
                                            {/* Foto: llena su espacio (arriba en celular, a la derecha en computador) */}
                                            <div className="relative aspect-[5/4] sm:aspect-[16/10] md:aspect-auto md:h-auto md:min-h-[26rem] md:order-last overflow-hidden bg-gray-100 shrink-0">
                                                <img
                                                    src={item.image}
                                                    alt={`${item.highlight} - TRUFI`}
                                                    loading="lazy"
                                                    className={cn("absolute inset-0 w-full h-full object-cover object-[50%_20%] md:object-center", desktopImageClass(item.imageClassName))}
                                                />
                                            </div>

                                            {/* Texto: empieza a la misma altura en todas las tarjetas */}
                                            <div className="p-5 md:p-8 flex flex-col justify-start flex-grow">
                                                <div className={cn("inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 w-fit", item.badgeColor)}>
                                                    <span className={cn("w-2 h-2 rounded-full", item.badgeDotColor)} />
                                                    {item.badge}
                                                </div>
                                                <h3 className="text-xl md:text-3xl font-bold text-gray-900 mb-2 md:mb-3 leading-tight">
                                                    {item.title} <span className={cn(item.titleColor)}>{item.highlight}</span>
                                                </h3>
                                                <p className="text-base md:text-lg text-gray-600 mb-4 leading-relaxed">
                                                    {item.description}
                                                </p>

                                                <ul className="space-y-2 mb-5">
                                                    {item.features.map((feature, i) => (
                                                        <li key={i} className="flex items-start gap-3 text-gray-700">
                                                            <CheckCircle2 className={cn("w-5 h-5 mt-0.5 flex-shrink-0", item.checkColor)} />
                                                            <span className="font-medium">{feature}</span>
                                                        </li>
                                                    ))}
                                                </ul>

                                                <div className="mt-auto flex flex-col sm:flex-row gap-3">
                                                    <Button
                                                        size="lg"
                                                        className={cn("rounded-xl px-6 h-11 text-base transition-all duration-300", item.buttonColor, item.buttonShadow)}
                                                        asChild
                                                    >
                                                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                                                            Solicita tu crédito
                                                            <ArrowRight className="ml-2 w-4 h-4" />
                                                        </a>
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="lg"
                                                        className="rounded-xl px-6 h-11 text-base border-gray-200 hover:bg-gray-50 transition-colors"
                                                        onClick={scrollToSimulator}
                                                    >
                                                        Simular cuotas
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Flechas, puntos de navegación (el actual más largo) y número de la tarjeta */}
                    <div className="mt-5 flex items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={() => { setPlaying(false); emblaApi?.scrollPrev(); }}
                            disabled={selected === 0}
                            aria-label="Tarjeta anterior"
                            className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-default"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <div className="flex items-center gap-2">
                            {slides.map((slide, index) => (
                                <button
                                    key={slide.key}
                                    type="button"
                                    onClick={() => goTo(index)}
                                    aria-label={`Ir a ${slide.label}`}
                                    aria-current={index === selected ? "true" : undefined}
                                    className={cn(
                                        "h-2.5 rounded-full transition-all duration-300",
                                        index === selected ? "w-8 bg-primary" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                                    )}
                                />
                            ))}
                        </div>
                        <span className="text-sm font-semibold text-gray-700 tabular-nums" aria-live="polite">
                            {selected + 1} de {slides.length}
                        </span>
                        <button
                            type="button"
                            onClick={() => { setPlaying(false); emblaApi?.scrollNext(); }}
                            disabled={selected === slides.length - 1}
                            aria-label="Tarjeta siguiente"
                            className="w-10 h-10 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors disabled:opacity-40 disabled:cursor-default"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
