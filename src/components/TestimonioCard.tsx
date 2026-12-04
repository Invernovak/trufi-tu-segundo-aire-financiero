import { Quote } from "lucide-react";

interface TestimonioCardProps {
  quoteText: string;
  clientName: string;
  clientRole: string;
  imagePath: string;
}

const TestimonioCard = ({ 
  quoteText, 
  clientName, 
  clientRole, 
  imagePath 
}: TestimonioCardProps) => {
  return (
    <div className="max-w-4xl mx-auto bg-card border border-border shadow-md rounded-[2rem] p-5 md:p-6 relative group hover:shadow-xl transition-all duration-500 overflow-hidden">
      {/* Comilla decorativa */}
      <div className="absolute top-6 left-10 transition-transform group-hover:scale-110 duration-500 opacity-20 pointer-events-none">
         <Quote className="w-16 h-16 text-primary rotate-180" />
      </div>

      <div className="flex flex-col md:flex-row gap-5 md:gap-8 items-center relative z-10">
        {/* Foto circular del cliente */}
        <div className="shrink-0">
          <div className="w-24 h-24 md:w-28 md:h-28 rounded-full border-[5px] border-white shadow-lg overflow-hidden ring-1 ring-border bg-slate-100">
            <img
              src={imagePath}
              alt={clientName}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          </div>
        </div>

        {/* Texto del Testimonio */}
        <div className="text-center md:text-left flex-1">
          <p className="text-base md:text-lg text-foreground font-medium italic mb-3 leading-relaxed relative text-left">
            "{quoteText}"
          </p>
          <div className="space-y-1">
            <h4 className="font-bold text-xl text-primary leading-none uppercase tracking-tight">
              {clientName}
            </h4>
            <div className="flex items-center gap-2 justify-center md:justify-start">
              <div className="h-px w-4 bg-primary/30" />
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                {clientRole}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors" />
    </div>
  );
};

export default TestimonioCard;
