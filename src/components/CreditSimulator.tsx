import { useState, useCallback, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Sparkles, Info } from "lucide-react";

import { WHATSAPP_URL } from "@/lib/whatsapp";
/**
 * Ícono ⓘ junto a "Cuota mensual aproximada": muestra "Sujeto a estudio de crédito"
 * al pasar el mouse (computador) o al tocarlo (celular). No queda fijo en la página.
 */
const CuotaInfo = () => {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!open) return;
        // Al tocar fuera del ícono se cierra
        const close = (e: PointerEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("pointerdown", close);
        return () => document.removeEventListener("pointerdown", close);
    }, [open]);

    return (
        <div ref={ref} className="relative flex flex-col items-center">
            <div className="flex items-center justify-center gap-1.5">
                <p className="text-sm text-muted-foreground text-center">Cuota mensual aproximada</p>
                <span
                    className="inline-flex"
                    onMouseEnter={() => setOpen(true)}
                    onMouseLeave={() => setOpen(false)}
                >
                    <button
                        type="button"
                        aria-label="Más información sobre la cuota"
                        aria-expanded={open}
                        onClick={() => setOpen(true)}
                        onBlur={() => setOpen(false)}
                        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
                        className="inline-flex items-center justify-center rounded-full text-muted-foreground hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    >
                        <Info className="w-4 h-4" />
                    </button>
                </span>
            </div>
            {/* El mensajito flota encima del título: no ocupa espacio ni mueve nada al abrirse
                (si moviera algo, el ícono saldría de debajo del mouse y parpadearía) */}
            <span
                role="tooltip"
                aria-hidden={!open}
                className={`absolute bottom-full left-1/2 z-20 mb-1.5 -translate-x-1/2 whitespace-nowrap rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground shadow-lg transition-opacity duration-150 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
            >
                Sujeto a estudio de crédito
                <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-primary" />
            </span>
        </div>
    );
};

const CreditSimulator = () => {
    const [amount, setAmount] = useState([30000000]);
    const [term, setTerm] = useState([60]);

    const formatCurrency = useCallback((value: number) => {
        return new Intl.NumberFormat("es-CO", {
            style: "currency",
            currency: "COP",
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(value);
    }, []);

    // Cálculo de cuota mensual aproximado (tasa de referencia del mercado)
    const monthlyRate = 0.018; // 1,80 % mensual mes vencido (tasa "desde" de TRUFI)
    const monthlyPayment =
        (amount[0] * monthlyRate * Math.pow(1 + monthlyRate, term[0])) /
        (Math.pow(1 + monthlyRate, term[0]) - 1);

    return (
        <Card
            id="simulador"
            className="bg-card/95 backdrop-blur-md border border-white/10 shadow-2xl rounded-2xl overflow-hidden max-w-[380px] mx-auto"
        >
            <CardContent className="p-6 space-y-5">
                {/* Header */}
                <div className="text-center space-y-1">
                    <h3 className="text-lg font-bold text-foreground">
                        Simula tu Crédito
                    </h3>
                    <p className="text-muted-foreground text-xs">
                        Descubre cuánto puedes obtener hoy
                    </p>
                </div>

                {/* Amount Slider */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-foreground">
                            ¿Cuánto necesitas?
                        </label>
                        <span className="text-sm font-bold text-primary">
                            {formatCurrency(amount[0])}
                        </span>
                    </div>
                    <Slider
                        value={amount}
                        onValueChange={setAmount}
                        min={1000000}
                        max={150000000}
                        step={1000000}
                        className="w-full"
                    />
                    <div className="flex justify-between text-[10px] text-muted-foreground">
                        <span>$1M</span>
                        <span>$150M</span>
                    </div>
                </div>

                {/* Term Slider */}
                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <label className="text-sm font-medium text-foreground">
                            Plazo (meses)
                        </label>
                        <span className="text-sm font-bold text-primary">
                            {term[0]} meses
                        </span>
                    </div>
                    <Slider
                        value={term}
                        onValueChange={setTerm}
                        min={6}
                        max={144}
                        step={6}
                        className="w-full"
                    />
                    <div className="flex justify-between text-[10px] text-muted-foreground">
                        <span>6</span>
                        <span>144</span>
                    </div>
                </div>

                {/* Bloque de la cuota: fondo suave para que resalte */}
                <div className="space-y-2">
                    <div className="rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 to-emerald-50 px-4 py-4 text-center">
                        <CuotaInfo />
                        <p className="mt-2 text-3xl md:text-4xl font-bold text-foreground text-center leading-tight">{formatCurrency(monthlyPayment)}</p>
                        <p className="mt-1 text-sm font-semibold text-foreground text-center">
                            Tasa referencial: 1,80 % M.V.
                        </p>
                    </div>
                    <div className="flex items-start justify-center gap-2 rounded-lg bg-muted/60 border border-border px-3 py-2">
                        <Info className="w-4 h-4 mt-px shrink-0 text-muted-foreground" />
                        <p className="text-xs text-muted-foreground leading-snug text-left">
                            Esta cuota no incluye el seguro de vida, que se suma según tu edad
                        </p>
                    </div>
                </div>

                {/* Botón a todo el ancho */}
                <Button
                    variant="cta"
                    size="lg"
                    className="w-full text-base py-6 font-bold group bg-[#78c0b3] hover:bg-[#78c0b3]/90 text-white shadow-lg hover:shadow-xl icon-thumbs-up"
                    asChild
                >
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                        <Sparkles className="w-4 h-4 mr-2" />
                        ¡Lo quiero!
                        <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
                    </a>
                </Button>

                <p className="text-[11px] font-medium text-muted-foreground text-center">
                    Sin cobros por adelantado · Vigilado por Supersociedades
                </p>
            </CardContent>
        </Card>
    );
};

export default CreditSimulator;
