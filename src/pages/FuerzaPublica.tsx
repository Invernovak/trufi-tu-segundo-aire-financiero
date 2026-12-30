import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CreditSimulator from "@/components/CreditSimulator";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Check, Shield, Award, Clock, Star, ArrowLeft, Send, Heart, Phone, Sun, Landmark, MessageCircle, Sparkles, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import { TermsDialog, PrivacyDialog } from "@/components/LegalDialogs";
import { useState } from "react";
import type { CountryCode } from "libphonenumber-js";
import PhoneCountryInput from "@/components/PhoneCountryInput";
import { toast } from "sonner";
import { contactFormFuerzaPublicaSchema } from "@/lib/validations";

import ProductShowcase from "@/components/ProductShowcase";
import Pagadurias from "@/components/Pagadurias";
import { useLeadsForm } from "@/hooks/useLeadsForm";
import { SEOHead } from "@/components/SEOHead";
import TestimonioCard from "@/components/TestimonioCard";
import segmentImage from "@/assets/segment-fuerza-publica.jpg";

import { WHATSAPP_URL } from "@/lib/whatsapp";
import { GhlField } from "@/components/GhlField";
import { GHL_FORMS, toE164 } from "@/lib/ghl";
const benefits = [
  {
    icon: Award,
    title: "Cuota y tasa fija",
    description: "Tu cuota no cambia durante todo el crédito y se descuenta de tu asignación de retiro",
  },
  {
    icon: Clock,
    title: "Disfruta tu Tiempo",
    description: "Desembolso ágil para que inviertas en lo que realmente importa en esta nueva etapa.",
  },
  {
    icon: Shield,
    title: "Sin codeudor",
    description: "Tu asignación de retiro es tu mejor respaldo, sin papeleos innecesarios",
  },
  {
    icon: Star,
    title: "Protección para tu familia",
    description: "Tu crédito incluye seguro de vida: si falleces, el seguro cubre el saldo de tu crédito",
  },
];

const requirements = [
  "Ser pensionado o retirado de la Policía o las Fuerzas Militares (CASUR o CREMIL)",
  "Tener asignación de retiro activa",
  "Cédula de ciudadanía",
  "Desprendibles de pago de los últimos 2 meses (asignación de retiro)",
  "Edad: hasta 85 años al momento de solicitar el crédito",
];

const FuerzaPublica = () => {
  // País del teléfono (Colombia por defecto)
  const [pais, setPais] = useState<CountryCode>("CO");
  const {
    formData,
    handleInputChange,
    handleSubmit,
    isSubmitting,
    errors,
  } = useLeadsForm({
    schema: contactFormFuerzaPublicaSchema,
    initialValues: {
      nombre: "",
      telefono: "",
      email: "",
      cedula: "",
      institucion: "",
      mensaje: "",
      aceptaTerminos: false,
      aceptaTratamientoDatos: false,
    },
    segmento: "Fuerza Pública",
  });

  // Color de acento para Fuerza Pública: Verde Militar (#5D6532)
  const accentBg = "bg-[#5D6532]/10";
  const accentText = "text-[#5D6532]";
  const accentBorder = "border-[#5D6532]/30";

  return (
    <div className="min-h-screen bg-background">
      <SEOHead 
        title="Créditos para Fuerza Pública" 
        description="Serviste a la patria con honor, ahora es nuestro turno de servirte a ti. Créditos de libranza para pensionados y retirados de la Policía y las Fuerzas Militares." 
      />
      <Header />
      <main className="pt-0">

        {/* Hero Section - Fuerza Pública */}
        <section className="relative min-h-screen pt-20 md:pt-28 pb-8 md:pb-12 overflow-hidden flex flex-col justify-start md:justify-center bg-primary">
          {/* Background con imagen del segmento */}
          {/* Foto de fondo con el degradado morado de TRUFI. En celular cubre solo la parte de arriba
              (título y texto) para que no se vea tan ampliada, y abajo se funde con el morado */}
          <div className="absolute inset-x-0 top-0 h-[520px] md:inset-0 md:h-auto z-0">
            <img
              src="/images/trufi/hero-fuerza-publica.webp"
              alt="Pareja de pensionados de la Fuerza Pública"
              className="w-full h-full object-cover object-[70%_center] md:object-center"
            />
            {/* Military Green Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary/80 via-primary/75 to-primary md:bg-gradient-to-r md:from-primary/95 md:via-primary/70 md:to-primary/10" />
          </div>

          <div className="container relative z-10 h-full flex flex-col">
            {/* Navegación rápida - Inside Hero */}
            <div className="mb-4 md:mb-8">
              <div className="flex items-center gap-4 flex-wrap">
                <Link to="/">
                  <Button variant="ghost" size="sm" className="gap-2 text-white/90 hover:text-white hover:bg-white/10 transition-colors">
                    <ArrowLeft className="w-4 h-4" />
                    Volver al inicio
                  </Button>
                </Link>
                <div className="h-4 w-px bg-white/20 hidden sm:block" />
                <div className="flex gap-2 flex-wrap">
                  <Link to="/pensionado">
                    <Button variant="outline" size="sm" className="text-xs border-white/20 bg-white/5 text-white/90 hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all">Zona Pensionados</Button>
                  </Link>
                  <Link to="/docente">
                    <Button variant="outline" size="sm" className="text-xs border-white/20 bg-white/5 text-white/90 hover:bg-white/10 hover:text-white backdrop-blur-sm transition-all">Zona Docentes</Button>
                  </Link>
                </div>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-5 lg:gap-6 items-center flex-1">
              <div className="space-y-4 max-w-xl text-left flex flex-col items-start">
                {/* Badge con color distintivo */}
                <div className={`inline-flex items-center gap-2 px-4 py-1.5 bg-[#5D6532]/20 backdrop-blur-md border border-[#5D6532]/30 rounded-full w-fit`}>
                  <Shield className={`w-4 h-4 text-white`} />
                  <span className={`text-white font-semibold text-sm tracking-wide`}>
                    Pensionados Fuerza Pública
                  </span>
                </div>

                <div className="space-y-3">
                  <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight">
                    Honor y Tranquilidad <br />
                    en tu Retiro
                  </h1>
                  <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-lg">
                    Serviste a la patria con honor, ahora es nuestro turno de servirte a ti. Créditos de libranza para pensionados y retirados de la Policía y las Fuerzas Militares.
                  </p>
                </div>

                {/* Highlight: descuento directo */}
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:bg-white/10 transition-colors cursor-default text-left">
                  <div className="bg-[#5D6532] rounded-full p-2.5 text-white shadow-lg">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-sm">Descuento directo de tu asignación</h4>
                    <p className="text-xs text-white/70">Tu cuota se descuenta desde CASUR o CREMIL. Proceso 100 % digital.</p>
                  </div>
                </div>

                <div className="pt-2 animate-in fade-in slide-in-from-bottom-5 duration-700 delay-300">
                  <Button
                    className="bg-[#5D6532] hover:bg-[#4a5128] text-white font-bold py-6 px-10 rounded-2xl text-lg shadow-xl shadow-black/20 group"
                    asChild
                  >
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                      <MessageCircle className="w-6 h-6 fill-current group-hover:scale-110 transition-transform" />
                      Habla con un asesor
                    </a>
                  </Button>
                </div>

              </div>
              <div id="credit-simulator" className="lg:justify-self-end w-full max-w-md mx-auto lg:mx-0 scale-90 md:scale-100 origin-top">
                <CreditSimulator />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Section - Facilidades para ti */}
        <section className="py-10 md:py-14">
          <div className="container">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
              Facilidades para ti
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className={`bg-card border ${accentBorder} rounded-2xl p-4 md:p-5 text-center hover:shadow-elevated transition-all duration-300 group`}
                >
                  <div className={`w-12 h-12 md:w-16 md:h-16 ${accentBg} rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4 group-hover:scale-110 transition-transform`}>
                    <benefit.icon className={`w-6 h-6 md:w-8 md:h-8 ${accentText}`} />
                  </div>
                  <h3 className="font-bold text-foreground mb-2 text-base">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed text-center">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof - Específico Fuerza Pública */}
        <section className="py-10 md:py-14 bg-[#5D6532]/5 relative overflow-hidden">
          {/* Decorative Elements */}
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#5D6532]/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
          <div className="container px-4">
            <TestimonioCard 
              quoteText="Serví 25 años a mi patria y cuando necesité apoyo, la banca tradicional me cerró las puertas. En TRUFI valoraron mi hoja de vida y me apoyaron para iniciar mi negocio de seguridad. ¡Firmeza y cumplimiento!"
              clientName="Sargento Mayor (R) Jorge R."
              clientRole="Retirado del Ejército Nacional"
              imagePath="/images/trufi/testimonio-jorge.webp"
            />
          </div>
        </section>

        {/* Requirements Section */}
        <section className="py-10 md:py-14">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
                Requisitos para Pensionados Fuerza Pública
              </h2>
              <div className={`bg-card border ${accentBorder} rounded-2xl p-5 md:p-6`}>
                <ul className="grid md:grid-cols-2 gap-x-8 gap-y-3">
                  {requirements.map((req, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className={`w-6 h-6 ${accentBg} rounded-full flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Check className={`w-3.5 h-3.5 ${accentText}`} />
                      </div>
                      <span className="text-foreground text-sm md:text-base leading-relaxed">{req}</span>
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
            accentColor="#5D6532"
            data={{
              tranquilidad: {
                title: "Tu Tranquilidad:",
                highlight: "Unifica y Respira",
                description: "Unifica todas tus deudas en una sola cuota cómoda con descuento directo de tu asignación.",
                features: ["Unificación de deudas en una sola cuota", "Compra de cartera al 100%", "Reduce tu carga financiera mensual", "Descuento directo de asignación"],
                image: "/images/trufi/fuerza-publica-tranquilidad.webp",
                badge: "SANEAMIENTO",
                badgeColor: "bg-[#5D6532]/10 text-[#5D6532]",
                badgeDotColor: "bg-[#5D6532]",
                titleColor: "text-[#5D6532]",
                checkColor: "text-[#5D6532] fill-[#5D6532]/10",
                buttonColor: "bg-[#5D6532] hover:bg-[#5D6532]/90",
                buttonShadow: "shadow-[#5D6532]/25 hover:shadow-[#5D6532]/40",
              },
              credito: {
                title: "Crédito para",
                highlight: "tu nueva etapa",
                description: "Tu legado merece seguir creciendo. Ya sea un negocio familiar, un proyecto propio o tus metas personales",
                features: ["Sin codeudor", "Descuento directo de tu asignación de retiro", "Proceso ágil"],
                image: "/images/trufi/fuerza-publica-libre-inversion.webp",
                imageClassName: "object-right-bottom",
                badge: "Honor y Servicio",
                badgeColor: "bg-[#5D6532]/10 text-[#5D6532]",
                badgeDotColor: "bg-[#5D6532]",
                titleColor: "text-[#5D6532]",
                checkColor: "text-[#5D6532] fill-[#5D6532]/10",
                buttonColor: "bg-[#5D6532] hover:bg-[#5D6532]/90",
                buttonShadow: "shadow-[#5D6532]/25 hover:shadow-[#5D6532]/40",
              },
              vivienda: {
                title: "Mejora tu",
                highlight: "Hogar",
                description: "Dale un nuevo aire a tu hogar. Remodela tu vivienda, tu estabilidad y trayectoria son tu mejor garantía.",
                features: ["Remodelación y adecuación", "Cocinas, baños y zonas sociales", "Instalaciones eléctricas y sanitarias", "Pintura, pisos y fachadas"],
                image: "/images/trufi/vivienda-fuerzp.webp",
                badge: "Tu Hogar Seguro",
                badgeColor: "bg-[#5D6532]/10 text-[#5D6532]",
                badgeDotColor: "bg-[#5D6532]",
                titleColor: "text-[#5D6532]",
                checkColor: "text-[#5D6532] fill-[#5D6532]/10",
                buttonColor: "bg-[#5D6532] hover:bg-[#5D6532]/90",
                buttonShadow: "shadow-[#5D6532]/25 hover:shadow-[#5D6532]/40",
              },
              vehiculo: {
                title: "Vehículo para tu",
                highlight: "Movilidad",
                description: "Adquiere el vehículo que necesitas. Ya sea para tus diligencias personales o para impulsar un negocio.",
                features: ["Sin codeudor", "Plazos cómodos", "Aprobación rápida", "Cuota fija durante todo el plazo"],
                image: "/images/trufi/vehiculo-fuerzap00.webp",
                imageClassName: "object-center",
                badge: "Vehículo Propio",
                badgeColor: "bg-[#5D6532]/10 text-[#5D6532]",
                badgeDotColor: "bg-[#5D6532]",
                titleColor: "text-[#5D6532]",
                checkColor: "text-[#5D6532] fill-[#5D6532]/10",
                buttonColor: "bg-[#5D6532] hover:bg-[#5D6532]/90",
                buttonShadow: "shadow-[#5D6532]/25 hover:shadow-[#5D6532]/40",
              },
            }}
          />
        </div>

        {/* Pagadurias */}
        <div className="py-4">
          <Pagadurias segment="fuerza-publica" />
        </div>

        {/* Formulario de Asistencia */}
        <section className="py-10 md:py-14 bg-gradient-to-b from-[#5D6532]/10 via-[#5D6532]/5 to-background">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <div className="section-head">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#5D6532]/15 text-[#4A5128]">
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

              <form id="form-ayuda-fuerza-publica" onSubmit={handleSubmit} className="relative overflow-hidden bg-card border-2 border-[#5D6532]/25 shadow-[#5D6532]/10 rounded-2xl p-5 md:p-6 pt-7 md:pt-8 space-y-3 shadow-2xl">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-[#5D6532]" />
                {/* Campos invisibles para el seguimiento de GHL */}
                <GhlField name="formulario" value={GHL_FORMS.fuerzaPublica} />
                <GhlField name="phone" value={toE164(formData.telefono, pais)} />
                {/* Campo "Autorizacion tratamiento de datos" en GHL (opciones Sí / No): "Sí" cuando acepta la política */}
                {formData.aceptaTratamientoDatos && <GhlField name="autorizacion_tratamiento_de_datos" value="Sí" />}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Nombre completo</label>
                    <Input
                      placeholder="Tu nombre"
                      value={formData.nombre}
                      name="full_name"
                      onChange={(e) => handleInputChange("nombre", e.target.value)}
                      className={`h-9 ${errors.nombre ? "border-destructive" : ""}`}
                      maxLength={100}
                    />
                    {errors.nombre && <p className="text-xs text-destructive">{errors.nombre}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Correo electrónico</label>
                    <Input
                      placeholder="tu@email.com"
                      type="email"
                      value={formData.email}
                      name="email"
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className={`h-9 ${errors.email ? "border-destructive" : ""}`}
                      maxLength={255}
                    />
                    {errors.email && <p className="text-xs text-destructive">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Teléfono</label>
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
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-foreground">Número de cédula</label>
                    <Input
                      placeholder="Número de cédula"
                      type="text"
                      value={formData.cedula}
                      name="cedula"
                      inputMode="numeric"
                      onChange={(e) => handleInputChange("cedula", e.target.value.replace(/\D/g, ""))}
                      className={`h-9 ${errors.cedula ? "border-destructive" : ""}`}
                      maxLength={20}
                    />
                    {errors.cedula && <p className="text-xs text-destructive">{errors.cedula}</p>}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="caja-retiro" className="text-xs font-medium text-foreground">Caja de retiro (CASUR o CREMIL)</label>
                  <select
                    id="caja-retiro"
                    name="pagaduria_o_fondo"
                    value={formData.institucion}
                    onChange={(e) => handleInputChange("institucion", e.target.value)}
                    className={`flex h-9 w-full rounded-md border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${errors.institucion ? "border-destructive" : "border-input"} ${formData.institucion ? "text-foreground" : "text-muted-foreground"}`}
                  >
                    <option value="" disabled>Selecciona tu caja de retiro</option>
                    <option value="CASUR">CASUR – Policía Nacional</option>
                    <option value="CREMIL">CREMIL – Fuerzas Militares</option>
                  </select>
                  {errors.institucion && <p className="text-xs text-destructive">{errors.institucion}</p>}
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-foreground">Mensaje (opcional)</label>
                  <Textarea
                    placeholder="Cuéntanos cómo podemos ayudarte..."
                    value={formData.mensaje}
                    name="mensaje"
                    onChange={(e) => handleInputChange("mensaje", e.target.value)}
                    className={errors.mensaje ? "border-destructive" : ""}
                    rows={2}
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
                  className="w-full h-12 gap-2 text-base font-bold text-white shadow-lg bg-[#5D6532] hover:bg-[#4A5128] shadow-[#5D6532]/30 disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed transition-all"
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
        <section className="py-10 md:py-14 bg-[#5D6532] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/10 skew-x-12 translate-x-12"></div>
          <div className="container text-center relative z-10">
            <h2 className="text-xl md:text-2xl font-bold text-white mb-3 text-center">
              Tu servicio a Colombia tiene recompensa
            </h2>
            <p className="text-white/90 mb-4 max-w-lg mx-auto text-sm text-center">
              Habla con un asesor y conoce cuánto puedes obtener
            </p>
            <Button
              size="lg"
              className="bg-white text-[#5D6532] hover:bg-white/90 font-bold shadow-xl"
              asChild
            >
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                Habla con un asesor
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

export default FuerzaPublica;
