import { Medal } from "lucide-react";
import {
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import ConveniosGrid, { type Convenio } from "@/components/ConveniosGrid";

const PagaduriasFuerzaPublica = ({ data }: { data: Convenio[] }) => {
    return (
        <AccordionItem value="fuerza-publica" className="border-slate-100">
            <AccordionTrigger className="hover:no-underline py-3 group">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 group-data-[state=open]:bg-indigo-600 group-data-[state=open]:text-white transition-all">
                        <Medal className="w-5 h-5" />
                    </div>
                    <div className="text-left">
                        <h3 className="text-lg font-black text-slate-800 tracking-tight">Fuerza Pública</h3>
                        <p className="text-sm font-medium text-slate-400">CASUR y CREMIL</p>
                    </div>
                </div>
            </AccordionTrigger>
            <AccordionContent className="pt-2 pb-8">
                <ConveniosGrid items={data} />
            </AccordionContent>
        </AccordionItem>
    );
};

export default PagaduriasFuerzaPublica;
