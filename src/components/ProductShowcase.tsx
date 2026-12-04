import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Car, Home, Wallet, CheckCircle2, ArrowRight, ShieldCheck } from "lucide-react";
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
        image: "/lovable-uploads/tu-tranquilidad-fuerzap2.png",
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
        image: "/lovable-uploads/happy_client_credit.png",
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
        image: "/lovable-uploads/happy_client_house.png",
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
        image: "/lovable-uploads/vehiculo-pensionado-1.png",
        badge: "VIAJA CÓMODO",
        badgeColor: "bg-violet-50 text-violet-600",
        badgeDotColor: "bg-violet-600",
        titleColor: "text-violet-600",
        checkColor: "text-violet-500 fill-violet-50",
        buttonColor: "bg-violet-600 hover:bg-violet-700",
        buttonShadow: "shadow-violet-600/25 hover:shadow-violet-600/40",
    },
};

const ProductShowcase = ({ defaultTab = "tranquilidad", data = defaultData, accentColor }: ProductShowcaseProps) => {

    // Function to determine tab styling based on accentColor or fallback to default
    const getTabStyle = (isActive: boolean) => {
        if (!isActive) return "bg-transparent";
        // If accentColor is provided, we might want to use it, but keeping it simple with white background and colored text is safer for now
        // unless we construct dynamic classes which is tricky with Tailwind.
        // For now, let's keep the reliable white background for active state.
        return "bg-white text-primary shadow-md";
    };

    return (
        <section className="py-20 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-4 space-y-2">
                    <Badge variant="secondary" className="px-4 py-1.5 text-primary text-sm font-semibold tracking-wide uppercase bg-primary/10">
                        Tu Crédito de Libranza
                    </Badge>
                    <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 text-center">
                        Un crédito, múltiples destinos
                    </h2>
                    <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto text-center">
                        Úsalo para lo que realmente necesitas en este momento de tu vida.
                    </p>
                </div>

                <Tabs defaultValue={defaultTab} className="w-full max-w-6xl mx-auto">
                    <div className="flex justify-center mb-4">
                        <TabsList className="grid w-full max-w-3xl grid-cols-2 md:grid-cols-4 h-auto p-1.5 bg-gray-100/80 backdrop-blur-sm rounded-none md:rounded-full border border-gray-200 shadow-sm">
                            <TabsTrigger
                                value="tranquilidad"
                                className="rounded-full py-2 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md transition-all duration-300 flex items-center justify-center gap-2 group"
                            >
                                <div className="p-1.5 rounded-full bg-gray-200/50 group-data-[state=active]:bg-primary/10 transition-colors">
                                    <ShieldCheck className="w-4 h-4 md:w-5 md:h-5" />
                                </div>
                                <span className="font-bold text-xs md:text-sm">Tu tranquilidad</span>
                            </TabsTrigger>
                            <TabsTrigger
                                value="credito"
                                className="rounded-full py-2 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md transition-all duration-300 flex items-center justify-center gap-2 group"
                            >
                                <div className="p-1.5 rounded-full bg-gray-200/50 group-data-[state=active]:bg-primary/10 transition-colors">
                                    <Wallet className="w-4 h-4 md:w-5 md:h-5" />
                                </div>
                                <span className="font-bold text-xs md:text-sm">Libre inversión</span>
                            </TabsTrigger>
                            <TabsTrigger
                                value="vivienda"
                                className="rounded-full py-2 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md transition-all duration-300 flex items-center justify-center gap-2 group"
                            >
                                <div className="p-1.5 rounded-full bg-gray-200/50 group-data-[state=active]:bg-primary/10 transition-colors">
                                    <Home className="w-4 h-4 md:w-5 md:h-5" />
                                </div>
                                <span className="font-bold text-xs md:text-sm">Vivienda</span>
                            </TabsTrigger>
                            <TabsTrigger
                                value="vehiculo"
                                className="rounded-full py-2 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-md transition-all duration-300 flex items-center justify-center gap-2 group"
                            >
                                <div className="p-1.5 rounded-full bg-gray-200/50 group-data-[state=active]:bg-primary/10 transition-colors">
                                    <Car className="w-4 h-4 md:w-5 md:h-5" />
                                </div>
                                <span className="font-bold text-xs md:text-sm">Vehículo</span>
                            </TabsTrigger>
                        </TabsList>
                    </div>

                    <div className="relative">
                        {/* Background decorative elements */}
                        <div className="absolute top-10 left-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl -z-10" />
                        <div className="absolute bottom-10 right-10 w-40 h-40 bg-secondary/10 rounded-full blur-3xl -z-10" />

                        {/* Dynamic Content Rendering */}
                        {(Object.keys(data) as Array<keyof typeof data>).map((key) => {
                            const item = data[key];
                            return (
                                <TabsContent key={key} value={key} className="focus-visible:outline-none focus-visible:ring-0 mt-0">
                                    <div className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 overflow-hidden">
                                        <div className="grid md:grid-cols-2 gap-0">
                                            <div className="p-5 md:p-7 flex flex-col justify-center">
                                                <div className={cn("inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 w-fit", item.badgeColor)}>
                                                    <span className={cn("w-2 h-2 rounded-full animate-pulse", item.badgeDotColor)} />
                                                    {item.badge}
                                                </div>
                                                <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3 leading-tight">
                                                    {item.title} <span className={cn(item.titleColor)}>{item.highlight}</span>
                                                </h3>
                                                <p className="text-base md:text-lg text-gray-600 mb-4 leading-relaxed">
                                                    {item.description}
                                                </p>

                                                <ul className="space-y-2 mb-4">
                                                    {item.features.map((feature, i) => (
                                                        <li key={i} className="flex items-center gap-3 text-gray-700">
                                                            <CheckCircle2 className={cn("w-5 h-5 flex-shrink-0", item.checkColor)} />
                                                            <span className="font-medium">{feature}</span>
                                                        </li>
                                                    ))}
                                                </ul>

                                                <div className="flex flex-col sm:flex-row gap-4">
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
                                                        onClick={() => {
                                                            const simulator = document.getElementById('credit-simulator');
                                                            if (!simulator) return;
                                                            // Dejar el simulador visible debajo del menú fijo (centrado si cabe)
                                                            const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 80;
                                                            const rect = simulator.getBoundingClientRect();
                                                            const available = window.innerHeight - headerHeight;
                                                            const offset = rect.height + 32 < available
                                                                ? headerHeight + (available - rect.height) / 2
                                                                : headerHeight + 16;
                                                            window.scrollTo({ top: window.scrollY + rect.top - offset, behavior: 'smooth' });
                                                        }}
                                                    >
                                                        Simular cuotas
                                                    </Button>
                                                </div>
                                            </div>
                                            <div className="relative h-40 md:h-auto overflow-hidden bg-gray-100">
                                                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent z-10" />
                                                <img
                                                    src={item.image}
                                                    alt={`${item.highlight} - TRUFI`}
                                                    className={cn(
                                                        "w-full h-full object-cover transform hover:scale-105 transition-transform duration-1000",
                                                        item.imageClassName
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>
                            );
                        })}
                    </div>
                </Tabs>
            </div>
        </section>
    );
};

export default ProductShowcase;
