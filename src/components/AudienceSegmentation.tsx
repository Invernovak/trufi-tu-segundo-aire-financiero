import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Loader2, HandHeart, GraduationCap, Shield, LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useSegmentos } from "@/hooks/useSegmentos";

// Configuración de estilo por segmento
interface SegmentConfig {
  icon: LucideIcon;
  colorClass: string;
  gradientClass: string;
  shadowClass: string;
}

const segmentConfig: Record<string, SegmentConfig> = {
  pensionado: {
    icon: HandHeart,
    colorClass: "text-segment-pensionado",
    gradientClass: "from-segment-pensionado/80",
    shadowClass: "group-hover:shadow-[0_10px_40px_-10px_hsl(var(--segment-pensionado)/0.3)]",
  },
  docente: {
    icon: GraduationCap,
    colorClass: "text-segment-docente",
    gradientClass: "from-segment-docente/80",
    shadowClass: "group-hover:shadow-[0_10px_40px_-10px_hsl(var(--segment-docente)/0.3)]",
  },
  "fuerza-publica": {
    icon: Shield,
    colorClass: "text-segment-fuerza",
    gradientClass: "from-segment-fuerza/80",
    shadowClass: "group-hover:shadow-[0_10px_40px_-10px_hsl(var(--segment-fuerza)/0.3)]",
  },
  // Fallback
  default: {
    icon: HandHeart,
    colorClass: "text-primary",
    gradientClass: "from-primary/80",
    shadowClass: "group-hover:shadow-xl",
  }
};

// Imágenes de respaldo para cada perfil si no hay imagen en BD
const fallbackImages: Record<string, string> = {
  pensionado: "/pensionado.png",
  docente: "/docente.png",
  "fuerza-publica": "/fuerza_publica.png",
};

const AudienceSegmentation = () => {
  const { data: segmentos, isLoading } = useSegmentos();

  if (isLoading) {
    return (
      <section className="py-16 bg-muted/30" id="audiencias">
        <div className="container flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </section>
    );
  }

  if (!segmentos || segmentos.length === 0) {
    return null;
  }

  const getSegmentConfig = (enlace: string) => {
    const key = enlace.replace("/", "");
    return segmentConfig[key] || segmentConfig.default;
  };

  // Función mejorada para obtener imagen basada en el título
  // Encuadre de cada foto en celular, para que se vean las caras y las personas completas
  const getImageFocus = (titulo: string) => {
    const t = titulo.toLowerCase();
    if (t.includes("docente")) return "object-[50%_30%]";
    if (t.includes("fuerza")) return "object-center";
    return "object-[50%_40%]";
  };

  const getFallbackImage = (titulo: string) => {
    const t = titulo.toLowerCase();
    if (t.includes("pensionado")) return "/images/trufi/pensionados-pie.webp";
    if (t.includes("docente")) return "/images/trufi/docente.webp";
    if (t.includes("fuerza")) return "/images/trufi/card-fuerza-publica.webp";
    return "/images/trufi/pensionados-pie.webp"; // Fallback por defecto
  };

  return (
    <section className="pt-20 pb-10 md:pt-32 md:pb-16 bg-background relative overflow-hidden" id="audiencias">
      {/* Decorative background blob */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="container">
        <div className="section-head max-w-2xl">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-bold text-sm tracking-wide uppercase">
            Elige tu perfil
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground tracking-tight text-center">
            ¿A qué grupo perteneces?
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed text-center">
            Hemos diseñado beneficios exclusivos pensando en las necesidades específicas de tu sector
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 max-w-7xl mx-auto">
          {segmentos.map((item) => {
            const config = getSegmentConfig(item.enlace);
            const Icon = config.icon;

            // Overrides according to client specs
            let title = item.titulo;
            let description = item.descripcion;
            let buttonText = "Ver beneficios exclusivos";

            if (item.enlace.includes('pensionado')) {
              title = "Soy Pensionado";
              description = "Para quienes disfrutan su retiro, pero buscan estabilidad extra, con descuento directo de tu mesada pensional para mayor tranquilidad.";
              buttonText = "Descubre Tus Opciones";
            } else if (item.enlace.includes('docente')) {
              title = "Soy Docente del sector público";
              description = "Para docentes y empleados administrativos de entidades públicas con convenio, como secretarías de educación, alcaldías y gobernaciones, con descuento directo de tu nómina.";
              buttonText = "Descubre Tus Opciones";
            } else if (item.enlace.includes('fuerza')) {
              title = "Soy Retirado Fuerza Pública";
              description = "Para pensionados y retirados de la Policía y las Fuerzas Militares (CASUR y CREMIL), con descuento directo de tu asignación de retiro.";
              buttonText = "Descubre Tus Opciones";
            }

            return (
              <Link key={item.id} to={item.enlace} className="block group h-full">
                <Card className={`h-full border border-border/50 shadow-card hover:-translate-y-2 transition-all duration-500 bg-card overflow-hidden rounded-2xl md:rounded-[2rem] flex flex-col ${config.shadowClass} transform-gpu isolation-isolate`}>
                  {/* Image Container */}
                  <div className="relative w-full aspect-[4/3] md:aspect-auto md:h-52 lg:h-60 shrink-0 overflow-hidden">
                    <img
                      src={getFallbackImage(item.titulo)}
                      alt={title}
                      className={`w-full h-full object-cover ${getImageFocus(item.titulo)} md:object-top transition-transform duration-700 group-hover:scale-110`}
                    />
                    {/* Dynamic Gradient Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${config.gradientClass} via-transparent to-transparent opacity-90`} />
                    {/* Degradado oscuro abajo para que el título blanco se lea sobre cualquier foto */}
                    <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/80 via-black/40 to-transparent hidden md:block" />

                    {/* Icon & Title Overlay (en celular el título va junto al texto) */}
                    <div className="absolute bottom-0 left-0 right-0 p-6 hidden md:flex flex-col justify-end">
                      <div className={`mb-3 w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white`}>
                        <Icon className="w-6 h-6 stroke-[2.5]" />
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-bold text-white leading-tight drop-shadow-md">
                        {title}
                      </h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 lg:p-6 flex flex-col flex-grow min-w-0">
                    <h3 className="md:hidden text-xl font-bold text-foreground leading-tight mb-2">
                      {title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed text-base md:text-sm lg:text-base flex-grow text-left">
                      {description}
                    </p>

                    <Button
                      variant="ghost"
                      className={`w-full justify-between font-bold text-base md:text-sm lg:text-base h-12 md:h-auto md:py-5 lg:py-6 px-3 lg:px-4 rounded-xl transition-colors ${config.colorClass} bg-secondary/10 group-hover:bg-secondary/20`}
                    >
                      {buttonText}
                      <ChevronRight className="w-4 h-4 md:w-5 md:h-5 ml-2 shrink-0 md:hidden lg:block transition-transform group-hover:translate-x-1" />
                    </Button>
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AudienceSegmentation;
