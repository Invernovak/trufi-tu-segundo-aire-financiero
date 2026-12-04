import { ShieldCheck, MessageCircle, HeartHandshake } from "lucide-react";

const pillars = [
  {
    title: "Transparencia Radical",
    description: "Sin letra pequeña ni sorpresas. Te explicamos cada condición de tu crédito con claridad, porque la confianza se construye con información honesta.",
    icon: ShieldCheck,
    color: "text-primary",
    iconBg: "bg-primary/10",
  },
  {
    title: "Conexión Vital",
    description: "Cada persona que llega a TRUFI trae una historia que merece ser escuchada. Aunque nuestro proceso es 100% digital, siempre tendrás un canal directo y ágil a través de nuestro chat de WhatsApp.",
    icon: MessageCircle,
    color: "text-green-600",
    iconBg: "bg-green-100",
  },
  {
    title: "Ecosistema de Valor",
    description: "Tu crédito es solo el comienzo. Con TRUFI tienes un seguro de vida que protege a tu familia, certificados y paz y salvos sin costo, y acompañamiento durante toda la vida de tu crédito.",
    icon: HeartHandshake,
    color: "text-secondary",
    iconBg: "bg-secondary/15",
  },
];

const TrustSealSection = () => {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-primary/[0.06] via-white to-secondary/[0.12] text-foreground relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-secondary/10 blur-3xl rounded-full pointer-events-none" />

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-5 space-y-2">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/5 border border-primary/10 text-primary text-sm font-bold tracking-widest uppercase">
            Sello TRUFI
          </span>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-primary">
            Nuestro Sello de <span className="text-secondary">Confianza</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg text-center">
            Construimos relaciones duraderas basadas en nuestros tres pilares principales que garantizan tu tranquilidad.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-3 md:gap-5">
          {pillars.map((pillar, index) => (
            <div 
              key={index} 
              className="group p-5 md:p-6 rounded-2xl md:rounded-[2rem] bg-white border border-primary/10 shadow-card hover:shadow-elevated hover:border-primary/20 transition-all duration-500 hover:-translate-y-2 relative"
            >
              <div className="absolute top-0 right-0 p-5 md:p-6 opacity-[0.06] group-hover:opacity-10 transition-opacity text-primary">
                <pillar.icon className="w-20 h-20" />
              </div>
              
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-12 h-12 shrink-0 rounded-xl ${pillar.iconBg} flex items-center justify-center ${pillar.color}`}>
                  <pillar.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold tracking-tight text-primary">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-left">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSealSection;
