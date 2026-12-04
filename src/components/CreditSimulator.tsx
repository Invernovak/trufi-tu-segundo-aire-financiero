import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Eye, ArrowRight, Sparkles } from "lucide-react";

import { WHATSAPP_URL } from "@/lib/whatsapp";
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

                {/* Monthly Payment Display */}
                <div className="bg-primary/5 rounded-lg p-3 text-center border border-primary/10">
                    <p className="text-xs text-muted-foreground mb-1">
                        Cuota mensual aproximada
                    </p>
                    <p className="text-xl font-bold text-foreground">
                        {formatCurrency(monthlyPayment)}
                    </p>
                    <div className="flex items-center justify-center gap-1 mt-1">
                        <p className="text-[10px] text-muted-foreground">
                            *Tasa referencial
                        </p>
                        <div className="group relative">
                            <Shield className="w-3 h-3 text-muted-foreground cursor-help" />
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-2 bg-popover text-popover-foreground text-[10px] rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 border border-border">
                                Esta simulación usa una tasa de 1,80 % M.V. Es un valor aproximado, sujeto a estudio de crédito.
                            </div>
                        </div>
                    </div>
                    <p className="mt-1.5 text-[10px] leading-snug text-muted-foreground text-center">
                        La cuota no incluye el seguro de vida, que se calcula según tu edad y se suma a tu cuota mensual.
                    </p>
                </div>

                {/* CTA Button */}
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

                {/* Trust Badges */}
                <div className="flex items-center justify-center gap-4 pt-2 border-t border-border">
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Shield className="w-3 h-3" />
                        <span className="text-[10px] font-medium">100% Seguro</span>
                    </div>
                    <div className="h-3 w-px bg-border" />
                    <div className="flex items-center gap-1.5 text-muted-foreground">
                        <Eye className="w-3 h-3" />
                        <span className="text-[10px] font-medium">Vigilado</span>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default CreditSimulator;
