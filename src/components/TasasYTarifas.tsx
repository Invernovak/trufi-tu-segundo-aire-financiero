import { Percent, ShieldCheck, Handshake, UserCheck, FileCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Todos los cobros asociados al crédito (como grupoctl.co/tasas-y-tarifas).
// Los porcentajes de fianza y corretaje están pendientes de confirmación.
const cobros = [
  {
    icon: Percent,
    title: "Tasa de interés",
    value: "Desde 1,80 % hasta 1,85 % M.V.",
    detail: "Según el perfil de riesgo del cliente.",
  },
  {
    icon: ShieldCheck,
    title: "Seguro de vida deudores",
    value: "Valor mensual por cada millón",
    detail: "Depende de tu edad. Consulta la tabla en la sección de seguros.",
  },
  {
    icon: Handshake,
    title: "Fianza",
    value: "Según perfil de riesgo",
    detail: "Respalda el crédito, así no necesitas codeudor.",
  },
  {
    icon: UserCheck,
    title: "Comisión de corretaje",
    value: "Acompañamiento del asesor",
    detail: "Pago al asesor comercial por acompañar el trámite de tu crédito.",
  },
  {
    icon: FileCheck,
    title: "Certificaciones",
    value: "Sin costo",
    detail: "Certificado de deuda, plan de pagos, certificado tributario, paz y salvo y copias documentales.",
  },
];

const TasasYTarifas = () => {
  return (
    <section className="py-16 bg-background" id="tasas-y-tarifas">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <Badge variant="outline" className="mb-3 px-4 py-1 border-primary/20 text-primary bg-primary/5 text-sm font-semibold uppercase tracking-wider">
            Transparencia
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight">
            Tasas y tarifas
          </h2>
          <p className="text-muted-foreground mt-2 text-center">
            Conoce todos los cobros asociados a tu crédito.
          </p>
        </div>

        <div className="max-w-5xl mx-auto rounded-2xl border border-border bg-white shadow-card divide-y divide-border overflow-hidden">
          {cobros.map((c) => (
            <div key={c.title} className="grid gap-1 md:grid-cols-[minmax(0,15rem)_minmax(0,14rem)_1fr] md:gap-6 md:items-center px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                  <c.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-bold text-foreground">{c.title}</h3>
              </div>
              <p className="font-semibold text-primary text-left md:pl-0 pl-[3.25rem]">{c.value}</p>
              <p className="text-sm text-muted-foreground leading-relaxed text-left md:pl-0 pl-[3.25rem]">{c.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TasasYTarifas;
