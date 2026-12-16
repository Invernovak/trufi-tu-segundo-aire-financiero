import { CalendarCheck, MapPin, Handshake } from "lucide-react";

const stats = [
  {
    icon: CalendarCheck,
    value: "Desde 2019",
    label: "Experiencia",
    description: "Grupo CTL otorga créditos de libranza desde 2019",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
  },
  {
    icon: MapPin,
    value: "+430",
    label: "Municipios",
    description: "Presencia en más de 430 municipios de Colombia",
    color: "text-secondary",
    bg: "bg-secondary/10",
  },
  {
    icon: Handshake,
    value: "21",
    label: "Convenios",
    description: "Pagadurías con convenio activo: fondos de pensiones, cajas de retiro y entidades públicas",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
];

const StatsImpact = () => {
  return (
    <div className="relative overflow-hidden w-full">
      <div className="container px-4">
        <div className="grid md:grid-cols-3 gap-3 md:gap-5 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="flex flex-row md:flex-col items-center gap-4 md:gap-0 text-left md:text-center p-4 md:p-5 rounded-2xl md:rounded-[2rem] bg-white border border-slate-200 shadow-[0_8px_30px_rgba(45,27,105,0.10)] transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-2 group"
            >
              <div className={`w-12 h-12 md:w-14 md:h-14 shrink-0 rounded-2xl ${stat.bg} flex items-center justify-center md:mb-3 group-hover:scale-110 transition-transform duration-500`}>
                <stat.icon className={`w-6 h-6 md:w-7 md:h-7 ${stat.color}`} />
              </div>
              <div className="min-w-0">
                <p className="text-2xl md:text-4xl font-black text-primary md:mb-1 tracking-tighter text-left md:text-center">
                  {stat.value}
                </p>
                <p className="text-base md:text-lg font-bold text-gray-900 md:mb-1 text-left md:text-center">
                  {stat.label}
                </p>
                <p className="text-xs md:text-sm text-muted-foreground leading-relaxed text-left md:text-center">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StatsImpact;
