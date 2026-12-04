import { lazy, Suspense, type ReactNode } from "react";
import { Clock, Phone, Mail, Instagram, Facebook, Linkedin } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { TermsDialog } from "@/components/LegalDialogs";

// El formulario (con el selector de país) se carga aparte para no pesar en la carga inicial
const FooterContactForm = lazy(() => import("./FooterContactForm"));

// Dato de contacto: ícono en círculo, etiqueta pequeña y valor
const InfoItem = ({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) => (
  <div className="flex items-start gap-4">
    <div className="w-10 h-10 shrink-0 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
      <Icon className="w-5 h-5 text-trufi-cyan" />
    </div>
    <div className="min-w-0 pt-0.5">
      <p className="text-[11px] font-semibold uppercase tracking-wider text-primary-foreground/50 mb-0.5">{label}</p>
      <div className="text-sm md:text-base text-white leading-snug break-words">{children}</div>
    </div>
  </div>
);

const Footer = () => {
  return (
    <footer className="bg-trufi-purple-dark text-primary-foreground relative overflow-hidden text-sm">
      {/* Decorative elements - Subtle */}
      <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-trufi-cyan via-white to-trufi-cyan opacity-20" />
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-trufi-cyan/5 rounded-full blur-3xl opacity-20 pointer-events-none" />

      <div className="container py-8 md:py-10 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">

          {/* Columna 1: Marca, descripción y redes */}
          <div className="lg:col-span-4 space-y-4">
            <img
              alt="TRUFI - Confianza Inmediata"
              className="h-14 md:h-16 w-auto"
              src="/logos/trufi-marca-negativo.svg"
            />
            <p className="text-primary-foreground/75 leading-relaxed text-sm md:text-base max-w-sm text-left">
              Reincorporamos personas al sistema financiero con créditos de libranza seguros y transparentes.
              Tu segundo aire financiero comienza aquí.
            </p>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-primary-foreground/50 mb-2">Síguenos</p>
              <div className="flex gap-3">
                <a href="#" aria-label="Instagram" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-trufi-cyan hover:text-trufi-purple-dark transition-all duration-300">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" aria-label="Facebook" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-trufi-cyan hover:text-trufi-purple-dark transition-all duration-300">
                  <Facebook className="w-5 h-5" />
                </a>
                <a href="#" aria-label="LinkedIn" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-trufi-cyan hover:text-trufi-purple-dark transition-all duration-300">
                  <Linkedin className="w-5 h-5" />
                </a>
                {/* TODO: enlace de TikTok pendiente */}
                <a href="#" aria-label="TikTok" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-trufi-cyan hover:text-trufi-purple-dark transition-all duration-300">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.37-2.48V9.66a5.68 5.68 0 0 0-.77-.05A5.69 5.69 0 0 0 4.17 15.3 5.69 5.69 0 0 0 9.86 21a5.69 5.69 0 0 0 5.69-5.69V9.01a7.33 7.33 0 0 0 4.28 1.37V7.29s-1.88.09-3.23-1.47Z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Columna 2: Canales de contacto y horario (atención 100 % digital) */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <h4 className="font-semibold text-white text-base md:text-lg mb-3">Contacto</h4>
              <div className="space-y-3">
                <InfoItem icon={Phone} label="Teléfono">
                  <a href="tel:+573138130907" className="hover:text-trufi-cyan transition-colors">+57 313 813 0907</a>
                </InfoItem>
                <InfoItem icon={Mail} label="Correo">
                  <a href="mailto:servicioalcliente@trufi.com.co" className="hover:text-trufi-cyan transition-colors">servicioalcliente@trufi.com.co</a>
                </InfoItem>
              </div>
            </div>

            <div>
              <h4 className="font-semibold text-white text-base md:text-lg mb-3">Horario de atención</h4>
              <InfoItem icon={Clock} label="Lunes a viernes">
                8:00 a. m. a 1:00 p. m.
                <span className="block">2:00 p. m. a 5:00 p. m.</span>
              </InfoItem>
            </div>
          </div>

          {/* Columna 3: Formulario de contacto */}
          <div className="md:col-span-2 lg:col-span-4">
            <Suspense fallback={<div className="h-[420px] rounded-2xl border border-white/10 bg-white/5" />}>
              <FooterContactForm />
            </Suspense>
          </div>

        </div>

        {/* Franja inferior: legal y copyright */}
        <div className="mt-8 border-t border-white/10 pt-5 space-y-2 text-xs md:text-sm text-primary-foreground/55 text-center leading-relaxed">
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-primary-foreground/75">
            <TermsDialog>
              <button type="button" className="hover:text-trufi-cyan transition-colors">Términos y Condiciones</button>
            </TermsDialog>
            <Link to="/politica-privacidad" className="hover:text-trufi-cyan transition-colors">Política de Privacidad</Link>
            <Link to="/politica-privacidad" className="hover:text-trufi-cyan transition-colors">Tratamiento de Datos</Link>
          </nav>
          <p className="text-center">
            TRUFI, una marca de Grupo CTL S.A.S., cumple con la Ley 1527 de 2012. Tasas y condiciones sujetas a estudio.
            Nunca solicitamos dinero por adelantado.
          </p>
          <p className="text-center">© 2026 TRUFI · Grupo CTL S.A.S. | Vigilado por la Supersociedades</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
