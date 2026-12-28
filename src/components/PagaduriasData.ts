import type { Convenio } from "./ConveniosGrid";

// Cada pagaduría va en su propia tarjeta (21 en total), sin texto gris debajo para que no parezcan la misma entidad.
// Las que pertenecen a otra entidad usan el logo de esa entidad.
const GOBERNACION_ANTIOQUIA = "/images/convenios/gobernacion-antioquia.webp";
const ALCALDIA_MEDELLIN = "/images/convenios/alcaldia-medellin.webp";
const PENSIONES_ANTIOQUIA = "/images/convenios/pensiones-antioquia.webp";

export const educationLogos: Convenio[] = [
    { name: "SEDUCA", logo: GOBERNACION_ANTIOQUIA, keywords: "Gobernación de Antioquia Secretaría de Educación" },
    { name: "Seccional de Salud de Antioquia", logo: GOBERNACION_ANTIOQUIA, keywords: "Gobernación de Antioquia" },
    { name: "Gobernación de Antioquia", logo: GOBERNACION_ANTIOQUIA },
    { name: "Municipio de Medellín", logo: ALCALDIA_MEDELLIN, keywords: "Alcaldía de Medellín" },
    { name: "Educame", logo: ALCALDIA_MEDELLIN, keywords: "Municipio de Medellín Alcaldía de Medellín" },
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
    { name: "Pensiones de Antioquia", logo: PENSIONES_ANTIOQUIA },
    { name: "Consorcio Pensiones de Antioquia", logo: PENSIONES_ANTIOQUIA },
    { name: "Porvenir", logo: "/images/convenios/porvenir.webp" },
    { name: "Positiva", logo: "/images/convenios/positiva.webp" },
    { name: "Protección", logo: "/images/convenios/proteccion.webp" },
];

export const fuerzaPublicaLogos: Convenio[] = [
    { name: "CASUR", detail: "Caja de Sueldos de Retiro de la Policía Nacional", logo: "/images/convenios/casur.webp" },
    { name: "CREMIL", detail: "Caja de Retiro de las Fuerzas Militares", logo: "/images/convenios/cremil.webp" },
];

/** Texto en el que busca el buscador de convenios (nombre, detalle y palabras clave) */
export const convenioSearchText = (item: Convenio) =>
    `${item.name} ${item.detail ?? ""} ${item.keywords ?? ""}`.toLowerCase();
