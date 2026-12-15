import { Shield } from "lucide-react";
import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import ConveniosGrid, { type Convenio } from "@/components/ConveniosGrid";

const PagaduriasPensionados = ({ data }: { data: Convenio[] }) => {
    return (
        <AccordionItem value="pensionados" className="border-slate-100">
            <AccordionTrigger className="hover:no-underline py-3 group">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-data-[state=open]:bg-emerald-600 group-data-[state=open]:text-white transition-all">
                        <Shield className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                        <h3 className="text-lg font-black text-slate-800 tracking-tight">Pensionados</h3>
                        <p className="text-sm font-medium text-slate-400">Fondos públicos y privados, Colpensiones y FOPEP</p>
                    </div>
                </div>
            </AccordionTrigger>
            <AccordionContent className="pt-2 pb-8">
                <ConveniosGrid items={data} />
            </AccordionContent>
        </AccordionItem>
    );
};

export default PagaduriasPensionados;
