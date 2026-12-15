import { Heart, Shield, Calculator } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TermsDialog } from "@/components/LegalDialogs";

// Coberturas de la póliza de seguro de vida deudores
const amparos = [
  {
    icon: Heart,
    title: "Seguro de Vida",
    description: "En caso de fallecimiento, el seguro cubre el saldo de tu crédito para que tu familia no herede la deuda.",
    highlight: "Seguro de vida deudores"
  },
  {
    icon: Shield,
    title: "Incapacidad Total y Permanente",
    description: "Si sufres una incapacidad total y permanente, el seguro cubre el saldo de tu crédito.",
    highlight: "Seguro de vida deudores"
  },
];

// Valor del seguro por cada millón del crédito, según la edad
const tarifasSeguro = [
  { edad: "18 a 69 años", valor: "$1.216" },
  { edad: "70 a 78 años", valor: "$2.560" },
  { edad: "79 a 85 años", valor: "$5.000" },
];

const BeneficiosTrufi = () => {
  return (
    <section className="pt-6 pb-20 md:pt-16 md:pb-32 bg-secondary/5 relative overflow-hidden" id="beneficios-trufi">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none translate-x-1/2 -translate-y-1/2" />

      <div className="container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-5">
          <Badge variant="outline" className="mb-3 px-4 py-1 border-primary/20 text-primary bg-primary/5 text-sm font-semibold uppercase tracking-wider">
            Beneficios Exclusivos
          </Badge>
          <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-2 leading-tight">
            Más que un crédito, <br />
            <span className="text-primary">una protección completa</span>
          </h2>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed text-center">
            Al adquirir un crédito con TRUFI, accedes automáticamente a un paquete de asegurabilidad.
          </p>
        </div>

        {/* Coberturas a la izquierda (una encima de otra) y valor del seguro a la derecha */}
        <div className="grid md:grid-cols-2 gap-4 items-stretch max-w-5xl mx-auto">
          <div className="flex flex-col gap-4">
          {amparos.map((item) => (
            <Card key={item.title} className="group flex-1 border-0 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 bg-white rounded-2xl p-5 lg:p-6 overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4 opacity-50">
                <item.icon className="w-20 h-20 text-secondary/5 -rotate-12" />
              </div>

              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <Badge className="bg-secondary/10 text-secondary-foreground hover:bg-secondary/20 border-0 font-medium">
                    {item.highlight}
                  </Badge>
                </div>

                <h3 className="text-lg lg:text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-left">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
          </div>

          {/* Tarjeta Valor del Seguro */}
          <Card className="group h-full border-0 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 bg-white rounded-2xl p-5 lg:p-6 overflow-hidden relative">
            <div className="absolute top-0 right-0 p-4 opacity-50">
              <Calculator className="w-20 h-20 text-secondary/5 -rotate-12" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-11 h-11 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Calculator className="w-5 h-5 text-primary" />
                </div>
                <Badge className="bg-secondary/10 text-secondary-foreground hover:bg-secondary/20 border-0 font-medium">
                  Tarifa según tu edad
                </Badge>
              </div>

              <h3 className="text-lg lg:text-xl font-bold text-foreground mb-1">
                Valor del Seguro
              </h3>
              <p className="text-sm text-muted-foreground mb-3 text-left">Por cada millón de tu crédito</p>

              <div className="divide-y divide-border rounded-xl border border-border">
                {tarifasSeguro.map((tarifa) => (
                  <div key={tarifa.edad} className="flex items-center justify-between gap-2 px-3 lg:px-4 py-2">
                    <span className="text-sm text-muted-foreground">{tarifa.edad}</span>
                    <span className="font-bold text-foreground">{tarifa.valor}</span>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-xs text-muted-foreground leading-relaxed text-left">
                Este valor se cobra cada mes junto con tu cuota. Ejemplo: por un crédito de $20.000.000, una persona de 79 a 85 años paga $100.000 de seguro al mes.
              </p>
              <p className="mt-2 text-xs text-muted-foreground text-left">
                *Aplican{" "}
                <TermsDialog>
                  <button type="button" className="underline underline-offset-2 hover:text-foreground transition-colors">
                    términos y condiciones
                  </button>
                </TermsDialog>
              </p>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default BeneficiosTrufi;
