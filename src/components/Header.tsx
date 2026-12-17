import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Briefcase, User, CreditCard, Heart, GraduationCap, Shield } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  // Página actual: resalta el enlace del menú correspondiente
  const productPaths = ["/pensionado", "/docente", "/fuerza-publica"];
  const isActive = (path: string) => (path === "/" ? pathname === "/" : pathname.startsWith(path));
  const isProductActive = productPaths.some(isActive);

  // Escritorio: franja verde debajo del enlace activo
  const desktopLink = (active: boolean) =>
    cn(
      "relative transition-colors font-medium lg:text-[13px] xl:text-[14px] text-shadow-sm whitespace-nowrap",
      "after:absolute after:left-0 after:right-0 after:-bottom-1.5 after:h-0.5 after:rounded-full after:bg-emerald-400 after:transition-transform after:duration-300 after:origin-center",
      active ? "text-white after:scale-x-100" : "text-white/90 hover:text-emerald-400 after:scale-x-0",
    );

  // Celular: enlace activo en verde
  const mobileLink = (active: boolean, extra = "") =>
    cn(extra, active ? "text-emerald-400 font-semibold" : "text-white");

  // Handle scroll effect for transparency
  useEffect(() => {
    const handleScroll = () => {
      // Change to solid background after scrolling 50px
      setScrolled(window.scrollY > 50);
    };

    // Check initial scroll position
    handleScroll();

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div
        className={`transition-all duration-300 ${scrolled
          ? "bg-primary/95 backdrop-blur-md shadow-md py-2"
          : "bg-primary py-4"
          }`}
      >
      <div className="container mx-auto flex items-center justify-between h-auto flex-nowrap px-4 md:px-8 max-w-[1250px]">
        {/* LOGO */}
        <Link to="/" className="flex items-center">
          <img
            alt="TRUFI - Confianza Inmediata"
            className="w-auto h-10 md:h-12 object-contain transition-transform hover:scale-105"
            src="/logos/trufi-marca-negativo.svg"
          />
        </Link>

        {/* NAVEGACIÓN ESCRITORIO */}
        <nav className="hidden xl:flex items-center lg:gap-3 xl:gap-5">
          <Link
            to="/"
            className={desktopLink(isActive("/"))}
          >
            Inicio
          </Link>

          <Link
            to="/quienes-somos"
            className={desktopLink(isActive("/quienes-somos"))}
          >
            Quiénes Somos
          </Link>

          {/* Productos Dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger className={cn(desktopLink(isProductActive), "flex items-center gap-1 outline-none")}>
              Productos
              <ChevronDown className="w-4 h-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-56 bg-white border-border">
              <DropdownMenuItem asChild>
                <Link to="/pensionado" className="w-full cursor-pointer text-foreground hover:text-primary text-xs">
                  Libranza Pensionados
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/docente" className="w-full cursor-pointer text-foreground hover:text-primary text-xs">
                  Libranza Docentes del sector público
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link to="/fuerza-publica" className="w-full cursor-pointer text-foreground hover:text-primary text-xs">
                  Pensionados Fuerza Pública
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            to="/beneficios"
            className={desktopLink(isActive("/beneficios"))}
          >
            Beneficios
          </Link>

          <Link
            to="/pqr"
            className={cn(desktopLink(isActive("/pqr")), "flex items-center gap-1")}
          >
            PQRS
          </Link>
        </nav>

        {/* LADO DERECHO: Botones */}
        <div className="hidden xl:flex items-center lg:gap-2 xl:gap-3 flex-nowrap">


          {/* 1. Zona Clientes (Ahora primero) */}
          <Button
            className="bg-white text-primary hover:bg-white/90 font-bold text-[12px] px-4 py-2 rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all whitespace-nowrap min-w-fit"
            asChild
          >
            <a href="https://app.trufi.com.co/" target="_blank" rel="noopener noreferrer">
              <User className="w-4 h-4 mr-2" />
              Zona Cliente
            </a>
          </Button>

          {/* 2. Portal Comercial (Ahora segundo e interno) */}
          <Button
            className="bg-[#78c0b3] text-white font-bold text-[12px] px-4 py-2 rounded-full shadow-lg hover:shadow-xl hover:bg-[#78c0b3]/90 hover:-translate-y-0.5 transition-all whitespace-nowrap min-w-fit"
            asChild
          >
            <a href="https://sales.trufi.com.co/formCredits" target="_blank" rel="noopener noreferrer">
              <Briefcase className="w-4 h-4 mr-2" />
              Portal Comercial
            </a>
          </Button>
        </div>

        {/* MENÚ MÓVIL */}
        <div className="xl:hidden flex items-center gap-3">

          <button
            className="p-2 text-white hover:bg-white/10 rounded-full transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      </div>

      {/* CONTENIDO MENÚ MÓVIL */}
      {isMenuOpen && (
        <div className="xl:hidden bg-primary/95 backdrop-blur-xl border-t border-white/10 animate-fade-in absolute top-full left-0 right-0 shadow-2xl max-h-[calc(100vh-80px)] overflow-y-auto">
          <nav className="container py-6 flex flex-col gap-3">
            <Link
              to="/"
              className={mobileLink(isActive("/"), "text-sm font-medium py-3 border-b border-white/10")}
              onClick={() => setIsMenuOpen(false)}
            >
              Inicio
            </Link>

            <Link
              to="/quienes-somos"
              className={mobileLink(isActive("/quienes-somos"), "text-sm font-medium py-3 border-b border-white/10")}
              onClick={() => setIsMenuOpen(false)}
            >
              Quiénes Somos
            </Link>

            {/* Productos Móvil Actualizados */}
            <div className="border-b border-white/10 pb-3">
              <p className="text-white/50 font-semibold py-2 text-xs uppercase tracking-wider">Productos</p>
              <div className="pl-3 flex flex-col gap-2">
                <Link
                  to="/pensionado"
                  className={mobileLink(isActive("/pensionado"), "hover:text-white/80 py-2 text-sm")}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="inline-flex items-center gap-2"><Heart className="w-4 h-4 shrink-0" />Libranza Pensionados</span>
                </Link>
                <Link
                  to="/docente"
                  className={mobileLink(isActive("/docente"), "hover:text-white/80 py-2 text-sm")}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="inline-flex items-center gap-2"><GraduationCap className="w-4 h-4 shrink-0" />Libranza Docentes del sector público</span>
                </Link>
                <Link
                  to="/fuerza-publica"
                  className={mobileLink(isActive("/fuerza-publica"), "hover:text-white/80 py-2 text-sm")}
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span className="inline-flex items-center gap-2"><Shield className="w-4 h-4 shrink-0" />Fuerza Pública</span>
                </Link>
              </div>
            </div>

            <Link
              to="/beneficios"
              className={mobileLink(isActive("/beneficios"), "text-sm font-medium py-3 border-b border-white/10")}
              onClick={() => setIsMenuOpen(false)}
            >
              Beneficios
            </Link>

            <Link
              to="/pqr"
              className={mobileLink(isActive("/pqr"), "text-sm font-medium py-3 border-b border-white/10")}
              onClick={() => setIsMenuOpen(false)}
            >
              PQRS
            </Link>

            <div className="flex flex-col gap-3 mt-4 pt-4 border-t border-white/20">

              {/* Botones Móvil Reorganizados */}
              <Button
                className="w-full bg-white text-primary font-bold py-5 rounded-full shadow-md"
                onClick={() => setIsMenuOpen(false)}
                asChild
              >
                <a href="https://app.trufi.com.co/" target="_blank" rel="noopener noreferrer">
                  <User className="w-4 h-4 mr-2" />
                  Zona Clientes
                </a>
              </Button>

              <Button
                className="w-full bg-[#78c0b3] text-white font-bold py-5 rounded-full shadow-lg"
                onClick={() => setIsMenuOpen(false)}
                asChild
              >
                <a href="https://sales.trufi.com.co/formCredits" target="_blank" rel="noopener noreferrer">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Portal Comercial
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
