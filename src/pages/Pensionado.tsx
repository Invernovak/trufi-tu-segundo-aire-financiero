import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CreditSimulator from "@/components/CreditSimulator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Check, Heart, Home, Phone, Shield, Sun, Landmark, MessageCircle, Clock, ArrowLeft, Send, Sparkles, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { TermsDialog, PrivacyDialog } from "@/components/LegalDialogs";
import { useState } from "react";
import type { CountryCode } from "libphonenumber-js";
import PhoneCountryInput from "@/components/PhoneCountryInput";
import { toast } from "sonner";
import { contactFormPensionadoSchema } from "@/lib/validations";
const segmentImage = "/images/trufi/hero-pensionados.webp";
import ProductShowcase from "@/components/ProductShowcase";
import Pagadurias from "@/components/Pagadurias";
import { useLeadsForm } from "@/hooks/useLeadsForm";
import { SEOHead } from "@/components/SEOHead";
import TestimonioCard from "@/components/TestimonioCard";

import { WHATSAPP_URL } from "@/lib/whatsapp";
import { GhlField } from "@/components/GhlField";
import { GHL_FORMS, toE164 } from "@/lib/ghl";
const benefits = [
  {
    icon: MessageCircle,
    title: "Atención por WhatsApp",
    description: "Te acompañamos durante todo el proceso, con un asesor que te explica cada paso",
  },
  {
    icon: Heart,
    title: "Segundo Aire Financiero",
    description: "Tu historial no te define: estudiamos tu crédito con o sin reportes negativos en centrales de riesgo",
  },
  {
    icon: Shield,
    title: "Respaldo Garantizado",
    description: "Tu pensión es tu mejor aval. Sin papeleos innecesarios.",
  },
  {
    icon: Sun,
    title: "Disfruta tu Retiro",
    description: "Capital de libre inversión para viajar, remodelar o lo que sueñes",
  },
];

const requirements = [
  "Ser pensionado activo",
  "Cédula de ciudadanía vigente",
  "Desprendibles de pago de los últimos 2 meses",
  "Edad: hasta 85 años al momento de solicitar el crédito",
];

const Pensionado = () => {
  // País del teléfono (Colombia por defecto)
  const [pais, setPais] = useState<CountryCode>("CO");
  const {
    formData,
    handleInputChange,
    handleSubmit,
    isSubmitting,
    errors,
  } = useLeadsForm({
    schema: contactFormPensionadoSchema,
    initialValues: {
      nombre: "",
      telefono: "",
      email: "",
      cedula: "",
      mensaje: "",
      aceptaTerminos: false,
      aceptaTratamientoDatos: false,
    },
    segmento: "Pensionados",
  });

  // Color de acento para Pensionados: Naranja cálido
  const accentColor = "hsl(25, 90%, 55%)";
  const accentBg = "bg-orange-500/10";
  const accentText = "text-orange-600";
  const accentBorder = "border-orange-500/30";

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="Créditos para Pensionados" 
        description="Dedicaste tu vida a trabajar, ahora déjanos trabajar por ti. Te ofrecemos un Segundo Aire Financiero con trato preferencial y créditos de libranza ágiles." 
      />
      <Header />
      <main className="pt-0"> {/* Removed pt-20 to allow hero to touch top */}

        {/* Hero Section - Pensionados */}
        <section className="relative min-h-screen pt-20 md:pt-28 pb-8 md:pb-12 overflow-hidden flex flex-col justify-start md:justify-center bg-primary">
          {/* Background con imagen del segmento covering everything */}
          {/* Foto de fondo con el degradado morado de TRUFI. En celular cubre solo la parte de arriba
              (título y texto) para que no se vea tan ampliada, y abajo se funde con el morado */}
          <div className="absolute inset-x-0 top-0 h-[520px] md:inset-0 md:h-auto z-0">
            <img
              src={segmentImage}
              alt="Pensionados felices"
              className="w-full h-full object-cover object-[70%_center] md:object-center"
            />
            {/* Gradient Overlay: Darker on left for text legibility, transparent on right for image clarity */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/75 to-primary md:bg-gradient-to-r md:from-primary/95 md:via-primary/70 md:to-primary/10" />
          </div>

          <div className="container relative z-10 h-full flex flex-col">
            {/* Navegación rápida - inside Hero */}
            <div className="mb-5 md:mb-8">
              <div className="flex items-center gap-4 flex-wrap">
                <Link to="/">
                  <Button variant="ghost" size="sm" className="gap-2 text-white/90 hover:text-white hover:bg-white/10 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Volver al inicio
                  </Button>
                </Link>
                <div className="h-4 w-px bg-white/20 hidden sm:block" />
                <div className="flex gap-2 flex-wrap">
                  <Link to="/docente">
                    <Button variant="outline" size="sm" className="text-xs border-white/20 bg-white/5 text-white/90 hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all">Zona Docentes</Button>
                  </Link>
                  <Link to="/fuerza-publica">
                    <Button variant="outline" size="sm" className="text-xs border-white/20 bg-white/5 text-white/90 hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all">Zona Fuerza Pública</Button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-5 lg:gap-6 items-center flex-1">
              <div className="space-y-4 max-w-xl text-left flex flex-col items-start">
                {/* Badge con color distintivo */}
                <div className={`inline-flex items-center gap-2 px-4 py-1.5 bg-orange-500/10 backdrop-blur-md border border-orange-500/20 rounded-full w-fit`}>
                  <Sun className={`w-4 h-4 text-orange-400`} />
                  <span className={`text-orange-100 font-semibold text-sm tracking-wide`}>
                    Pensionados
                  </span>
                </div>

                <div className="space-y-4">
                  <h1 className="text-3xl md:text-4xl lg:text-6xl font-bold text-white leading-tight tracking-tight">
                    Tranquilidad y <br />
                    Respaldo para ti
                  </h1>
                  <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-lg">
                    Dedicaste tu vida a trabajar, ahora déjanos trabajar por ti. Te ofrecemos un "Segundo Aire Financiero" con trato preferencial.
                  </p>

                  {/* Recuadro destacado: proceso digital */}
                  <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-default text-left max-w-md">
                    <div className="bg-orange-500 rounded-full p-2.5 text-white shadow-lg">
                      <Home className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-sm">Sin salir de casa</h4>
                      <p className="text-xs text-white/70">Proceso 100 % digital desde tu celular</p>
                    </div>
                  </div>

                  <div className="pt-4 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-300">
                    <Button
                      className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-6 px-10 rounded-2xl text-lg shadow-xl shadow-orange-500/20 group"
                      asChild
                    >
                      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                        <MessageCircle className="w-6 h-6 fill-current group-hover:scale-110 transition-transform" />
                        Habla con un asesor
                      </a>
                    </Button>
                  </div>
                </div>


              </div>
              <div id="credit-simulator" className="lg:justify-self-end w-full max-w-md mx-auto lg:mx-0">
                <CreditSimulator />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section - Facilidades para ti */}
        <section className="py-10 md:py-14">
          <div className="container">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
              ¿Por Qué Los Pensionados Eligen TRUFI?
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className={`bg-card border ${accentBorder} rounded-2xl p-4 md:p-5 text-center hover:shadow-elevated transition-all duration-300 group`}
                >
                  <div className={`w-12 h-12 md:w-16 md:h-16 ${accentBg} rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                    <benefit.icon className={`w-6 h-6 md:w-8 md:h-8 ${accentText}`} />
                  </div>
                  <h3 className="font-bold text-foreground mb-1.5 text-base md:text-lg">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-center">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof - Específico Pensionado */}
        <section className="py-10 md:py-14 bg-orange-50/50 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-orange-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="container px-4">
            <TestimonioCard 
              quoteText="Pensé que por estar reportada ya nadie me prestaría atención. En TRUFI no solo me escucharon, me trataron con un respeto y cariño que no encontré en ningún banco. Pude reformar mi casa y ver felices a mis nietos."
              clientName="Cecilia R."
              clientRole="Pensionada de Colpensiones, 72 años"
              imagePath="/images/trufi/testimonio-cecilia.webp"
            />
          </div>
        </section>

        {/* Requirements Section */}
        <section className="py-10 md:py-14">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
                Lo que necesitas para iniciar
              </h2>
              <div className={`bg-card border ${accentBorder} rounded-2xl p-5 md:p-6`}>
                <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className={`w-7 h-7 ${accentBg} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Check className={`w-4 h-4 ${accentText}`} />
                      </div>
                      <span className="text-foreground text-base leading-relaxed">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Product Showcase */}
        <div className="py-4">
          <ProductShowcase
            data={{
              tranquilidad: {
                title: "Tu Tranquilidad:",
                highlight: "Unifica y Respira",
                description: "Unifica todas tus deudas en una sola cuota cómoda con descuento directo de tu mesada.",
                features: ["Unificación de deudas en una sola cuota", "Compra de cartera al 100%", "Reduce tu carga financiera mensual", "Descuento directo de mesada"],
                image: "/images/trufi/tu-tranquilidad-pensionadas.webp",
                badge: "SANEAMIENTO",
                badgeColor: "bg-orange-50 text-orange-600",
                badgeDotColor: "bg-orange-600",
                titleColor: "text-orange-600",
                checkColor: "text-orange-500 fill-orange-50",
                buttonColor: "bg-orange-600 hover:bg-orange-700",
                buttonShadow: "shadow-orange-600/25 hover:shadow-orange-600/40",
              },
              credito: {
                title: "Crédito para",
                highlight: "Pensionados",
                description: "Ese viaje soñado, apoyar a tus nietos o simplemente tener un respaldo económico. En tu retiro, tú decides en qué invertir.",
                features: ["Hasta 85 años al momento de solicitar", "Sin codeudor", "Libera flujo de caja", "Proceso ágil"],
                image: "/images/trufi/pensionados-libre-inversion.webp",
                badge: "DISFRUTA TU RETIRO",
                badgeColor: "bg-orange-50 text-orange-600",
                badgeDotColor: "bg-orange-600",
                titleColor: "text-orange-600",
                checkColor: "text-orange-500 fill-orange-50",
                buttonColor: "bg-orange-600 hover:bg-orange-700",
                buttonShadow: "shadow-orange-600/25 hover:shadow-orange-600/40",
              },
              vivienda: {
                title: "Mejora tu",
                highlight: "Hogar",
                description: "Dale un nuevo aire a tu hogar. Remodela tu vivienda, tu estabilidad y trayectoria son tu mejor garantía.",
                features: ["Remodelación de vivienda", "Asesoría personalizada", "Trámites simplificados"],
                image: "/images/trufi/happy-client-house.webp",
                badge: "Tu patrimonio",
                badgeColor: "bg-emerald-50 text-emerald-600",
                badgeDotColor: "bg-emerald-600",
                titleColor: "text-emerald-600",
                checkColor: "text-emerald-500 fill-emerald-50",
                buttonColor: "bg-emerald-600 hover:bg-emerald-700",
                buttonShadow: "shadow-emerald-600/25 hover:shadow-emerald-600/40",
              },
              vehiculo: {
                title: "Muévete con",
                highlight: "Libertad",
                description: "Ya sea para tus diligencias personales o para impulsar un negocio.",
                features: ["Sin codeudor", "Plazos cómodos", "Aprobación rápida", "Cuota fija durante todo el plazo"],
                image: "/images/trufi/pensionados-vehiculo.webp",
                badge: "VIAJA CÓMODO",
                badgeColor: "bg-violet-50 text-violet-600",
                badgeDotColor: "bg-violet-600",
                titleColor: "text-violet-600",
                checkColor: "text-violet-500 fill-violet-50",
                buttonColor: "bg-violet-600 hover:bg-violet-700",
                buttonShadow: "shadow-violet-600/25 hover:shadow-violet-600/40",
              },
            }}
          />
        </div>

        {/* Pagadurias */}
        <div className="py-4">
          <Pagadurias segment="pensionado" />
        </div>

        {/* Formulario de Asistencia */}
        <section className="py-10 md:py-14 bg-gradient-to-b from-orange-50 via-orange-50/40 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="section-head">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-100 text-orange-700">
                  <MessageCircle className="w-3.5 h-3.5" />
                  Atención personalizada
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground text-center">
                  ¿Necesitas ayuda personalizada?
                </h2>
                <p className="text-muted-foreground text-base text-center">
                  Déjanos tus datos y un asesor especializado te contactará
                </p>
              </div>

              <form id="form-ayuda-pensionados" onSubmit={handleSubmit} className="relative overflow-hidden bg-card border-2 border-orange-200 shadow-orange-500/10 rounded-2xl p-5 md:p-6 pt-7 md:pt-8 space-y-3 shadow-2xl">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-orange-500" />
                {/* Campos invisibles para el seguimiento de GHL */}
                <GhlField name="formulario" value={GHL_FORMS.pensionados} />
                <GhlField name="phone" value={toE164(formData.telefono, pais)} />
                {/* Campo "Autorizacion tratamiento de datos" en GHL (opciones Sí / No): "Sí" cuando acepta la política */}
                {formData.aceptaTratamientoDatos && <GhlField name="autorizacion_tratamiento_de_datos" value="Sí" />}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground">Nombre completo</label>
                    <Input
                      placeholder="Tu nombre"
                      value={formData.nombre}
                      name="full_name"
                      onChange={(e) => handleInputChange("nombre", e.target.value)}
                      className={errors.nombre ? "border-destructive" : ""}
                      maxLength={100}
                    />
                    {errors.nombre && <p className="text-xs text-destructive">{errors.nombre}</p>}
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground">Correo electrónico</label>
                    <Input
                      placeholder="tu@email.com"
                      type="email"
                      value={formData.email}
                      name="email"
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className={errors.email ? "border-destructive" : ""}
                      maxLength={255}
                    />
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground">Teléfono</label>
                    <PhoneCountryInput
                      variant="light"
                      country={pais}
                      onCountryChange={setPais}
                      placeholder="300 123 4567"
                      value={formData.telefono}
                      onChange={(e) => handleInputChange("telefono", e.target.value)}
                      hasError={!!errors.telefono}
                      maxLength={20}
                      />
                    {errors.telefono && <p className="text-xs text-destructive">{errors.telefono}</p>}
                  </div>
                  <div className="space-y-1">
                    <label className="text-sm font-medium text-foreground">Número de cédula</label>
                    <Input
                      placeholder="Número de cédula"
                      type="text"
                      value={formData.cedula}
                      name="cedula"
                      inputMode="numeric"
                      onChange={(e) => handleInputChange("cedula", e.target.value.replace(/\D/g, ""))}
                      className={errors.cedula ? "border-destructive" : ""}
                      maxLength={20}
                    />
                    {errors.cedula && <p className="text-xs text-destructive">{errors.cedula}</p>}
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-medium text-foreground">Mensaje (opcional)</label>
                  <Textarea
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                    value={formData.mensaje}
                    name="mensaje"
                    onChange={(e) => handleInputChange("mensaje", e.target.value)}
                    className={errors.mensaje ? "border-destructive" : ""}
                    rows={3}
                    maxLength={1000}
                  />
                  {errors.mensaje && <p className="text-xs text-destructive">{errors.mensaje}</p>}
                </div>

                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="terminos"
                      checked={formData.aceptaTerminos}
                      onCheckedChange={(checked) => handleInputChange("aceptaTerminos", checked === true)}
                      className="mt-1"
                    />
                    <div className="grid gap-1.5 leading-none">
                      <label
                        htmlFor="terminos"
                        className="text-sm font-normal leading-snug peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-600"
                      >
                        Acepto los <TermsDialog><span className="text-primary font-semibold underline underline-offset-4 decoration-primary/40 hover:decoration-primary hover:text-primary/80 cursor-pointer transition-colors">Términos y Condiciones</span></TermsDialog>
                      </label>
                      {errors.aceptaTerminos && <p className="text-xs text-destructive">{errors.aceptaTerminos}</p>}
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <Checkbox
                      id="tratamiento"
                      checked={formData.aceptaTratamientoDatos}
                      onCheckedChange={(checked) => handleInputChange("aceptaTratamientoDatos", checked === true)}
                      className="mt-1"
                    />
                    <div className="grid gap-1.5 leading-none">
                      <label
                        htmlFor="tratamiento"
                        className="text-sm font-normal leading-snug peer-disabled:cursor-not-allowed peer-disabled:opacity-70 text-gray-600"
                      >
                        Acepto la <PrivacyDialog><span className="text-primary font-semibold underline underline-offset-4 decoration-primary/40 hover:decoration-primary hover:text-primary/80 cursor-pointer transition-colors">Política de tratamiento de datos personales</span></PrivacyDialog>
                      </label>
                      {errors.aceptaTratamientoDatos && <p className="text-xs text-destructive">{errors.aceptaTratamientoDatos}</p>}
                    </div>
                  </div>
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-12 gap-2 text-base font-bold text-white shadow-lg bg-orange-500 hover:bg-orange-600 shadow-orange-500/30 disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed transition-all"
                  disabled={isSubmitting || !formData.aceptaTerminos || !formData.aceptaTratamientoDatos}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Solicitar Asistencia
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-10 md:py-14 bg-gradient-to-br from-orange-500 to-orange-600 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/10 skew-x-12 translate-x-12"></div>
          <div className="container text-center relative z-10">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 text-center">
              ¿Listo para tu segundo aire financiero?
            </h2>
            <p className="text-white/90 mb-5 max-w-xl mx-auto text-center">
              Nuestros asesores están disponibles para ayudarte en cada paso del proceso con paciencia y calidez
            </p>
            <Button
              size="xl"
              className="bg-white text-orange-600 hover:bg-white/90 font-bold shadow-2xl"
              asChild
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <Sparkles className="w-4 h-4 mr-2" />
                Habla con un asesor ahora
              </a>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Pensionado;
