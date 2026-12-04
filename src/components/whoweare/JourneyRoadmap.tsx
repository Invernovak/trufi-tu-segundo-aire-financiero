import { LayoutGrid, FileSearch, Sparkles, UserPlus } from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Conoce tu Realidad",
    desc: "Hablamos contigo, entendemos tu historia más allá de las centrales de riesgo.",
    step: "01",
  },
  {
    icon: FileSearch,
    title: "Análisis Especializado",
    desc: "Evaluamos tu capacidad de pago real y diseñamos una solución a tu medida.",
    step: "02",
  },
  {
    icon: Sparkles,
    title: "Nueva Identidad",
    desc: "Limpias tu historial, recuperas tu flujo de caja y vuelves a ser dueño de tu futuro.",
    step: "03",
  },
];

const JourneyRoadmap = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container px-4">
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl font-black text-primary mb-2">
            Tu Camino a la <span className="text-secondary">Libertad</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto text-center">
            Un proceso diseñado para ser simple, transparente y sobre todo humano.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-3 md:gap-5 max-w-6xl mx-auto relative">
          {/* Connection Line (Desktop) */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 -translate-y-20 z-0" />
          
          {steps.map((item, index) => (
            <div key={index} className="relative z-10 group">
              <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:border-secondary/30 transition-all duration-500 h-full flex flex-row md:flex-col items-center gap-4 md:gap-0 text-left md:text-center">
                <div className="absolute top-3 right-6 text-4xl md:text-5xl font-black text-gray-50 select-none group-hover:text-secondary/5 transition-colors">
                  {item.step}
                </div>
                
                <div className="w-14 h-14 md:w-16 md:h-16 shrink-0 rounded-2xl bg-primary flex items-center justify-center md:mb-4 shadow-lg shadow-primary/20 transform group-hover:rotate-6 transition-transform">
                  <item.icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
                </div>
                
                <div className="min-w-0 relative">
                  <h3 className="text-lg md:text-xl font-bold text-primary mb-1 md:mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-left md:text-center">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneyRoadmap;
