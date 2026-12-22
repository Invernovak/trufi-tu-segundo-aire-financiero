import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SEOHead } from "@/components/SEOHead";
import { useRef, useState } from "react";
import { Target, Eye, Users, Quote, CheckCircle2, AlertTriangle, Compass, Handshake, Laptop, Scale, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TrustSealSection from "@/components/TrustSealSection";
import OurHistory from "@/components/whoweare/OurHistory";
import ComparisonSection from "@/components/whoweare/ComparisonSection";
import JourneyRoadmap from "@/components/whoweare/JourneyRoadmap";
import DocumentCostsTable from "@/components/whoweare/DocumentCostsTable";

const QuienesSomos = () => {
  // El video tiene sonido: arranca silenciado (los navegadores lo exigen) y se puede activar
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const toggleSound = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    if (!v.muted) v.play().catch(() => undefined);
    setMuted(v.muted);
  };

  return (
    <div className="min-h-screen bg-background font-sans overflow-x-hidden">
      <SEOHead 
        title="Quiénes Somos | Nuestra Historia y Misión" 
        description="Conoce a TRUFI, el equipo humano que trabaja para reincorporar a pensionados y docentes al sistema financiero con transparencia y calidez." 
      />
      <Header />
      <main>
        {/* --- Hero Section: El Impacto --- */}
        {/* El video empieza debajo del menú, a todo el ancho y completo (16:9, sin recortes); la cinta va justo debajo */}
        <div className="relative bg-primary pt-[72px] md:pt-20">
          <div className="relative w-full aspect-video">
            <video
              ref={videoRef}
              src="/videos/quienes-somos.mp4"
              poster="/videos/quienes-somos-poster.webp"
              className="w-full h-full object-contain"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
            />

            {/* Activar / silenciar el sonido */}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={muted ? "Activar sonido del video" : "Silenciar video"}
              className="absolute right-4 bottom-4 z-30 flex items-center gap-2 rounded-full bg-black/50 hover:bg-black/70 text-white text-sm font-medium px-4 py-2 backdrop-blur-sm transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              {muted ? "Activar sonido" : "Silenciar"}
            </button>
          </div>

          {/* Cinta en movimiento: el contenido va dos veces para que el ciclo sea continuo, sin cortes */}
          <div className="relative bg-primary py-3 md:py-4 overflow-hidden border-t border-white/10">
            <div className="animate-marquee-loop flex w-max items-center">
              <div className="flex shrink-0 items-center gap-5 pr-5 whitespace-nowrap">
                <span className="text-lg md:text-xl text-white font-bold px-4">
                  Bienvenido a <span className="text-secondary">TRUFI</span>, una marca de Grupo CTL
                </span>
                <span className="text-white/30">•</span>
                <span className="inline-flex items-center gap-2 text-lg md:text-xl text-white font-bold px-4">
                  <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 shrink-0 fill-[#FDD42B] text-slate-900" />
                  No te solicitamos dinero para tramitar tu crédito. Si alguien te lo pide, repórtalo en nuestros canales de atención
                </span>
                <span className="text-white/30">•</span>
                <span className="text-lg md:text-xl text-white font-medium px-4">
                  Dejar de ser "un crédito más" para ser <span className="text-secondary font-bold">"tu segunda oportunidad real"</span>
                </span>
                <span className="text-white/30">•</span>
                <span className="text-lg md:text-xl text-white font-medium px-4">
                  En TRUFI, no miramos cifras, miramos historias
                </span>
                <span className="text-white/30">•</span>
                <span className="text-lg md:text-xl text-white font-medium px-4">
                  Somos el puente para que pensionados, docentes del sector público y retirados de la Fuerza Pública recuperen su tranquilidad financiera
                </span>
                <span className="text-white/30">•</span>
              </div>
              <div className="flex shrink-0 items-center gap-5 pr-5 whitespace-nowrap" aria-hidden="true">
                <span className="text-lg md:text-xl text-white font-bold px-4">
                  Bienvenido a <span className="text-secondary">TRUFI</span>, una marca de Grupo CTL
                </span>
                <span className="text-white/30">•</span>
                <span className="inline-flex items-center gap-2 text-lg md:text-xl text-white font-bold px-4">
                  <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 shrink-0 fill-[#FDD42B] text-slate-900" />
                  No te solicitamos dinero para tramitar tu crédito. Si alguien te lo pide, repórtalo en nuestros canales de atención
                </span>
                <span className="text-white/30">•</span>
                <span className="text-lg md:text-xl text-white font-medium px-4">
                  Dejar de ser "un crédito más" para ser <span className="text-secondary font-bold">"tu segunda oportunidad real"</span>
                </span>
                <span className="text-white/30">•</span>
                <span className="text-lg md:text-xl text-white font-medium px-4">
                  En TRUFI, no miramos cifras, miramos historias
                </span>
                <span className="text-white/30">•</span>
                <span className="text-lg md:text-xl text-white font-medium px-4">
                  Somos el puente para que pensionados, docentes del sector público y retirados de la Fuerza Pública recuperen su tranquilidad financiera
                </span>
                <span className="text-white/30">•</span>
              </div>
            </div>
          </div>
        </div>

        {/* --- Nuestra historia: Grupo CTL y el nacimiento de TRUFI, con cifras animadas --- */}
        <OurHistory />

        {/* --- Nuestra Tesis: Reincorporación Humana --- */}
        <section className="py-24 bg-background relative overflow-hidden border-y border-gray-100">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto text-center animate-in zoom-in-95 fade-in duration-1000 delay-200 viewport-trigger">
              <div className="section-head">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-xs font-bold uppercase tracking-widest">
                  Nuestra Filosofía
                </div>
                <h2 className="text-2xl md:text-3xl font-black font-archive text-primary tracking-tight">
                  La Tesis de la <span className="text-secondary">Reincorporación Financiera</span>
                </h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4 text-left items-stretch">
                {/* Frase destacada */}
                <div className="relative rounded-2xl bg-primary text-white p-6 shadow-lg overflow-hidden">
                  <Quote className="absolute -top-2 -right-2 w-20 h-20 text-white/10" />
                  <p className="relative text-lg md:text-xl leading-relaxed font-archive italic text-left">
                    "Si la banca tradicional te cerró la puerta, nosotros te damos la mano.
                    Nacimos para combatir la exclusión, no solo para hacer negocios."
                  </p>
                </div>
                {/* Texto */}
                <div className="rounded-2xl bg-white border border-slate-200 shadow-[0_8px_30px_rgba(45,27,105,0.12)] p-6 flex items-center">
                  <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-left">
                    Queremos ayudar a más colombianos a recuperar su lugar en el sistema financiero.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* New: Comparison Section to highlight the "Why Choose Us" */}
        <ComparisonSection />

        {/* New: Journey Roadmap to explain the process clearly */}
        <JourneyRoadmap />

        {/* --- Propósito y Estructura (Humanizado) --- */}
        <section className="py-24 bg-gray-50/30">
          <div className="container px-4">
            <div className="max-w-4xl mx-auto">
              <div className="section-head">
                <h2 className="text-2xl md:text-3xl font-black font-archive text-foreground">
                  Lo que nos mueve
                </h2>
                <p className="text-base md:text-lg text-muted-foreground text-center">
                  Más que una empresa, somos un equipo de personas trabajando para personas
                </p>
              </div>

              <Tabs defaultValue="proposito" className="w-full">
                <TabsList className="grid w-full grid-cols-3 h-auto p-1.5 bg-gray-200/50 rounded-2xl mb-5">
                  <TabsTrigger value="proposito" className="py-2.5 text-sm md:text-base font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-lg rounded-xl transition-all">
                    Propósito
                  </TabsTrigger>
                  <TabsTrigger value="equipo" className="py-2.5 text-sm md:text-base font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-lg rounded-xl transition-all">
                    Respaldo
                  </TabsTrigger>
                  <TabsTrigger value="reglas" className="py-2.5 text-sm md:text-base font-bold data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-lg rounded-xl transition-all">
                    Transparencia
                  </TabsTrigger>
                </TabsList>

                <div className="bg-white rounded-[2rem] p-5 md:p-6 border border-gray-100 shadow-xl shadow-gray-200/50">
                  {/* Tab: Propósito */}
                  <TabsContent value="proposito" className="space-y-5 animate-in fade-in-50 slide-in-from-bottom-2 duration-300">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <div className="w-11 h-11 bg-primary/10 rounded-xl flex items-center justify-center">
                          <Target className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-xl font-black text-gray-900">Nuestra Misión</h3>
                        <p className="text-gray-600 leading-relaxed text-base text-left">
                          Satisfacer las necesidades de nuestros clientes a través de servicios financieros y beneficios sociales, con créditos de libranza ágiles, transparentes y humanos.
                        </p>
                      </div>
                      <div className="space-y-2">
                        <div className="w-11 h-11 bg-secondary/20 rounded-xl flex items-center justify-center">
                          <Eye className="w-6 h-6 text-secondary-foreground" />
                        </div>
                        <h3 className="text-xl font-black text-gray-900">Nuestra Visión</h3>
                        <p className="text-gray-600 leading-relaxed text-base text-left">
                          Ser una alternativa de inclusión financiera reconocida por la firmeza, la responsabilidad social y la calidad en la prestación de nuestros servicios.
                        </p>
                      </div>
                    </div>
                  </TabsContent>

                  {/* Tab: Equipo */}
                  <TabsContent value="equipo" className="space-y-5 animate-in fade-in-50 slide-in-from-bottom-2 duration-300">
                    <div className="flex flex-col md:flex-row items-center gap-4 mb-4">
                      <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center shrink-0">
                        <Users className="w-7 h-7 text-blue-600" />
                      </div>
                      <div className="text-center md:text-left">
                        <h3 className="text-2xl font-black text-gray-900">Humanos respaldando Humanos</h3>
                        <p className="text-gray-600 text-lg">
                          Detrás de nuestra plataforma digital, hay un equipo real protegiendo tus sueños.
                        </p>
                        <p className="text-gray-600 mt-2">
                          TRUFI es una marca de Grupo CTL S.A.S., compañía especializada en créditos por libranza que opera desde febrero de 2019 en más de 430 municipios de Colombia.
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      {[
                        { area: "Dirección", icon: Compass },
                        { area: "Servicio", icon: Handshake },
                        { area: "Tecnología", icon: Laptop },
                        { area: "Legal", icon: Scale },
                      ].map((item, idx) => (
                        <div key={idx} className="bg-gray-50 rounded-2xl p-4 text-center hover:bg-primary hover:text-white transition-all duration-300 group">
                          <item.icon className="w-7 h-7 mx-auto mb-2 text-primary group-hover:text-white transform group-hover:scale-110 transition-all" strokeWidth={1.75} />
                          <h4 className="font-bold text-sm tracking-widest uppercase">{item.area}</h4>
                        </div>
                      ))}
                    </div>
                  </TabsContent>

                  {/* Tab: Reglas */}
                  <TabsContent value="reglas" className="space-y-5 animate-in fade-in-50 slide-in-from-bottom-2 duration-300">
                    <div className="grid gap-3">
                      {[
                        { title: "Tus Datos son Sagrados", desc: "Cumplimos con la Ley 1581 y 1266" },
                        { title: "Crédito Responsable", desc: "No te prestamos para que te ahogues. Analizamos tu capacidad real." },
                        { title: "Cero Tolerancia al Fraude", desc: "Controles rigurosos para proteger tu identidad" },
                        { title: "Sin cobros por adelantado", desc: "Nadie de TRUFI puede pedirte dinero para tramitar tu crédito. Si te lo piden, repórtalo a nuestros canales de atención." }
                      ].map((policy, i) => (
                        <div key={i} className="flex gap-4 items-start p-4 bg-gray-50 rounded-2xl hover:bg-primary/5 transition-colors">
                          <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                          <div>
                            <h4 className="text-lg font-bold text-gray-900 mb-1">{policy.title}</h4>
                            <p className="text-gray-600 leading-relaxed">{policy.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <DocumentCostsTable />
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </div>
        </section>


        {/* --- Valores: El Sello de Confianza --- */}
        <div className="pt-12 bg-gray-50/50">
          <TrustSealSection />
        </div>

      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default QuienesSomos;

