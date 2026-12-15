import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AudienceSegmentation from "@/components/AudienceSegmentation";
import BeneficiosTrufi from "@/components/BeneficiosTrufi";
import SocialMediaFeed from "@/components/SocialMediaFeed";
import TrufiAdelantaYGana from "@/components/TrufiAdelantaYGana";
import { SEOHead } from "@/components/SEOHead";

import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="Créditos de libranza para pensionados, docentes del sector público y retirados de la Fuerza Pública" 
        description="Obtén tu crédito de libranza con o sin reportes negativos. TRUFI, una marca de Grupo CTL, ofrece créditos para pensionados, docentes del sector público y retirados de la Fuerza Pública, sin codeudor y con descuento directo." 
      />
      <Header />

      <main>
        {/* 1. Hero Section - Impactante con imagen de fondo */}
        <HeroSection />

        {/* 2. Selección de Perfil - ANTES del simulador */}
        <AudienceSegmentation />

        {/* 3. Beneficios Trufi - Nueva sección de seguros */}
        <BeneficiosTrufi />

        {/* 5. Banner de Cierre (CTA) - Ahora tipo Listón */}
        <CTASection />

        {/* 6. Redes Sociales */}
        <SocialMediaFeed />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
