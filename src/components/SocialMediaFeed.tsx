import { Instagram, Facebook, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

// Custom TikTok Icon (since Lucide doesn't have it standard or it might differ)
const TikTokIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
);

const socialPlatforms = [
    {
        id: "instagram",
        name: "Instagram",
        icon: Instagram,
        color: "bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888]",
        link: "https://www.instagram.com/trufi_oficial/",
        description: "Tips diarios y vida TRUFI"
    },
    {
        id: "facebook",
        name: "Facebook",
        icon: Facebook,
        color: "bg-[#1877F2]",
        link: "https://www.facebook.com/profile.php?id=61597232154511",
        description: "Comunidad y novedades"
    },
    {
        id: "tiktok",
        name: "TikTok",
        icon: TikTokIcon,
        color: "bg-black",
        link: "https://www.tiktok.com/@trufi.oficial",
        description: "Casos de éxito y educación"
    },
];

const SocialMediaFeed = () => {
    return (
        <section className="py-20 bg-muted/10 relative overflow-hidden" id="redes-sociales">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 pointer-events-none" />

            <div className="container relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-5">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-3">
                        Comunidad Digital
                    </span>
                    <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
                        Conectamos contigo en <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">
                            cada plataforma
                        </span>
                    </h2>
                    <p className="text-muted-foreground text-base md:text-lg text-center">
                        Conocerás tips financieros, noticias y soporte directo para pensionados, docentes del sector público y retirados de la Fuerza Pública.
                    </p>
                </div>

                {/* Social Icons Container */}
                {/* LinkedIn se agrega cuando exista la página de TRUFI */}
                <div className="grid grid-cols-3 gap-2 md:gap-6 max-w-4xl mx-auto">
                    {socialPlatforms.map((platform) => (
                        <a
                            key={platform.id}
                            href={platform.link}
                            target="_blank"
                            rel="noreferrer"
                            className="group block"
                        >
                            <div className="bg-white rounded-2xl md:rounded-[2rem] p-4 md:p-5 border border-border/40 shadow-card hover:shadow-elevated hover:-translate-y-2 transition-all duration-500 h-full flex flex-col items-center text-center">
                                <div className={`w-12 h-12 md:w-14 md:h-14 ${platform.color} rounded-2xl flex items-center justify-center text-white shadow-xl group-hover:scale-110 transition-transform duration-500 mb-3 md:mb-4`}>
                                    <platform.icon className="w-6 h-6 md:w-7 md:h-7" />
                                </div>
                                <h3 className="text-base md:text-lg font-bold text-foreground mb-0.5">{platform.name}</h3>
                                <p className="text-xs md:text-sm text-muted-foreground mb-2 md:mb-3 text-center">{platform.description}</p>
                                
                                <div className="mt-auto flex items-center gap-1 md:gap-2 text-primary font-bold text-xs md:text-sm group-hover:gap-3 transition-all whitespace-nowrap">
                                    Seguir<span className="hidden sm:inline">&nbsp;ahora</span>
                                    <ArrowUpRight className="w-4 h-4" />
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default SocialMediaFeed;
