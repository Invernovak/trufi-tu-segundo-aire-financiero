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
                <section className="relative md:min-h-[380px] flex flex-col md:flex-row md:items-center md:justify-center overflow-hidden bg-primary md:bg-transparent">
                    {/* Background Image - using a generic happy/lifestyle image */}
                    {/* En celular la foto va arriba, completa, y el texto debajo (sin taparle la cara) */}
                    <div className="relative aspect-video -mt-4 mb-5 md:mt-0 md:mb-0 md:aspect-auto md:absolute md:inset-0 z-0">
                        <img
                            src="/images/trufi/hero-beneficios.webp"
                            alt="Pareja de pensionados revisando su crédito en casa"
                            className="w-full h-full object-cover md:object-[80%_20%]"
                        />
                        {/* Degradado a la izquierda para leer el título; las personas quedan a la derecha */}
                        <div className="absolute inset-0 hidden md:block bg-gradient-to-r from-primary/95 via-primary/70 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 h-1/3 md:hidden bg-gradient-to-b from-transparent to-primary" />
                    </div>

                    <div className="container relative z-10 w-full px-4 md:px-8">
                        <div className="max-w-xl text-center md:text-left mx-auto md:mx-0">
                            <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/30 text-sm font-semibold mb-4 animate-fade-in">
                                Tu crédito TRUFI
                            </span>
                            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight animate-slide-up">
                                Claro, seguro <br />
                                <span className="text-secondary">y a tu medida</span>
                            </h1>
                            <p className="text-lg md:text-xl text-white/90 leading-relaxed animate-slide-up text-center md:text-left" style={{ animationDelay: "100ms" }}>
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
