import type { Convenio } from "./ConveniosGrid";

// Cada pagaduría va en su propia tarjeta; algunas comparten logo (por ejemplo, las de la Gobernación de Antioquia)
export const educationLogos: Convenio[] = [
    { name: "SEDUCA", detail: "Gobernación de Antioquia", logo: "/images/convenios/gobernacion-antioquia.webp" },
    { name: "Seccional de Salud de Antioquia", detail: "Gobernación de Antioquia", logo: "/images/convenios/gobernacion-antioquia.webp" },
    { name: "Municipio de Medellín", detail: "Educame", logo: "/images/convenios/alcaldia-medellin.webp" },
    { name: "Secretaría Distrital de Bogotá", logo: "/images/convenios/bogota.webp" },
    { name: "Secretaría de Itagüí", logo: "/images/convenios/alcaldia-itagui.webp" },
    { name: "Secretaría de La Estrella", logo: "/images/convenios/alcaldia-la-estrella.webp" },
];

export const pensionLogos: Convenio[] = [
    { name: "Asulado", logo: "/images/convenios/asulado.webp" },
    { name: "Colfondos", logo: "/images/convenios/colfondos.webp" },
    { name: "Colpensiones", logo: "/images/convenios/colpensiones.webp" },
    { name: "Consorcio FOPEP", logo: "/images/convenios/fopep.webp" },
    { name: "Fiduprevisora", logo: "/images/convenios/fiduprevisora.webp" },
    { name: "FONCEP", logo: "/images/convenios/bogota.webp" },
    { name: "Pensiones de Antioquia", detail: "Consorcio Pensiones de Antioquia", logo: "/images/convenios/pensiones-antioquia.webp" },
    { name: "Porvenir", logo: "/images/convenios/porvenir.webp" },
    { name: "Positiva", logo: "/images/convenios/positiva.webp" },
    { name: "Protección", logo: "/images/convenios/proteccion.webp" },
];

export const fuerzaPublicaLogos: Convenio[] = [
    { name: "CASUR", detail: "Caja de Sueldos de Retiro de la Policía Nacional", logo: "/images/convenios/casur.webp" },
    { name: "CREMIL", detail: "Caja de Retiro de las Fuerzas Militares", logo: "/images/convenios/cremil.webp" },
];

/** Texto en el que busca el buscador de convenios (nombre y detalle) */
export const convenioSearchText = (item: Convenio) => `${item.name} ${item.detail ?? ""}`.toLowerCase();
