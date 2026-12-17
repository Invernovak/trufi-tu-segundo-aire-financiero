import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SEOHead } from "@/components/SEOHead";
import BeneficiosCredito from "@/components/BeneficiosCredito";
import BeneficiosTrufi from "@/components/BeneficiosTrufi";
import TasasYTarifas from "@/components/TasasYTarifas";

const BeneficiosExclusivos = () => {
    return (
        <div className="min-h-screen bg-background">
            <SEOHead 
                title="Beneficios" 
                description="Conoce las condiciones de tu crédito de libranza TRUFI, el seguro de vida deudores que incluye y todas sus tasas y tarifas." 
            />
            <Header />
            <main>
                {/* Custom Hero Section for Benefits */}
                <section className="relative min-h-[320px] md:min-h-[380px] flex items-start md:items-center justify-center overflow-hidden bg-primary">
                    {/* Background Image - using a generic happy/lifestyle image */}
                    {/* Foto de fondo con el degradado morado (igual en celular y computador) */}
                    <div className="absolute inset-0 z-0">
                        <img
                            src="/images/trufi/hero-beneficios.webp"
                            alt="Pareja de pensionados revisando su crédito en casa"
                            className="w-full h-full object-cover object-[75%_center] md:object-[80%_20%]"
                        />
                        {/* Degradado a la izquierda para leer el título; las personas quedan a la derecha */}
                        <div className="absolute inset-0 bg-gradient-to-b from-primary/85 via-primary/75 to-primary/90 md:bg-gradient-to-r md:from-primary/95 md:via-primary/70 md:to-transparent" />
                    </div>

                    <div className="container relative z-10 w-full px-4 md:px-8">
                        <div className="max-w-xl text-left mx-0">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 text-sm font-semibold mb-4 animate-fade-in">
                                Tu crédito TRUFI
                            </span>
                            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight animate-slide-up">
                                Claro, seguro <br />
                                <span className="text-secondary">y a tu medida</span>
                            </h1>
                            <p className="text-lg md:text-xl text-white/90 leading-relaxed animate-slide-up text-left" style={{ animationDelay: "100ms" }}>
                                Conoce las condiciones de tu crédito de libranza y la protección que incluye
                            </p>
                        </div>
                    </div>
                </section>

                {/* Beneficios reales del crédito */}
                <BeneficiosCredito />

                {/* Seguro de vida deudores */}
                <BeneficiosTrufi />

                {/* Tasas y tarifas: todos los cobros del crédito */}
                <TasasYTarifas />
            </main>
            <Footer />
            <WhatsAppButton />
        </div>
    );
};

export default BeneficiosExclusivos;
