import { useEffect, useState } from "react";
import { Check } from "lucide-react";

const PageLoader = ({ onFinished }: { onFinished: () => void }) => {
    const [stage, setStage] = useState<"initial" | "snap" | "approve" | "exit" | "hide">("initial");

    useEffect(() => {
        // Stage 1: Initial Pulse -> Snap (after 1s)
        const snapTimer = setTimeout(() => {
            setStage("snap");
        }, 1000);

        // Stage 2: Snap -> Approve (after snap animation, ~0.5s)
        const approveTimer = setTimeout(() => {
            setStage("approve");
        }, 1500);

        // Stage 3: el logo y el check desaparecen primero (el fondo sigue tapando la página)
        const exitTimer = setTimeout(() => {
            setStage("exit");
        }, 2300);

        // Stage 4: ya sin logo, se desvanece el fondo
        const hideTimer = setTimeout(() => {
            setStage("hide");
        }, 2600);

        // Cleanup -> Main App
        const finishTimer = setTimeout(() => {
            onFinished();
        }, 2900);

        return () => {
            clearTimeout(snapTimer);
            clearTimeout(approveTimer);
            clearTimeout(exitTimer);
            clearTimeout(hideTimer);
            clearTimeout(finishTimer);
        };
    }, [onFinished]);

    if (stage === "exit" && typeof window !== "undefined") {
        // Optional: could return null here if we want hard unmount, 
        // but we usually want the fade out transition handled by parent or CSS.
        // In this implementation, we handle fade-out via class.
    }

    return (
        <div
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-gradient-to-br from-[#1A0B3B] to-[#2D1B69] transition-opacity duration-300 ${stage === "hide" ? "opacity-0 pointer-events-none" : "opacity-100"
                }`}
        >
            <div className={`relative flex flex-col items-center px-6 transition-opacity duration-300 ${stage === "exit" || stage === "hide" ? "opacity-0" : "opacity-100"}`}>
                <img
                    src="/logos/trufi-confianza-negativo.svg"
                    alt="TRUFI"
                    className={`w-48 md:w-64 object-contain transition-transform duration-300 ${stage === "snap" ? "scale-95" : "scale-100"} ${stage === "initial" ? "animate-pulse-soft" : ""}`}
                />

                {/* "Cargando..." y, al terminar, el check en el mismo lugar */}
                <div className="relative mt-6 h-12 w-40 flex items-center justify-center">
                    <span
                        className={`absolute text-white/70 font-medium text-lg transition-opacity duration-300 ${stage === "approve" || stage === "exit" || stage === "hide" ? "opacity-0" : "opacity-100"}`}
                    >
                        Cargando...
                    </span>
                    <span
                        className={`absolute bg-secondary rounded-full p-2 shadow-lg transform transition-all duration-500 ${stage === "approve" || stage === "exit" || stage === "hide"
                                ? "scale-100 opacity-100 rotate-0"
                                : "scale-0 opacity-0 -rotate-180"
                            }`}
                    >
                        <Check className="w-6 h-6 text-white stroke-[4]" />
                    </span>
                </div>
            </div>
        </div>
    );
};

export default PageLoader;
