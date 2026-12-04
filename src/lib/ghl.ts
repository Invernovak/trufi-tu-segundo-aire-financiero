import { parsePhoneNumberFromString, getCountryCallingCode, type CountryCode } from "libphonenumber-js";

/** Teléfono con indicativo para GHL, por ejemplo +573001234567. */
export const toE164 = (phone: string, country: CountryCode = "CO"): string => {
  const parsed = parsePhoneNumberFromString(phone || "", country);
  if (parsed?.isValid()) return parsed.number;
  // Si aún no es válido, enviar al menos los dígitos con el indicativo del país
  const digits = (phone || "").replace(/\D/g, "");
  return digits ? `+${getCountryCallingCode(country)}${digits}` : "";
};

/** Valores del campo "formulario" para saber en GHL de dónde viene cada contacto. */
export const GHL_FORMS = {
  footer: "formulario-contacto-footer",
  pensionados: "formulario-ayuda-pensionados",
  sectorPublico: "formulario-ayuda-sector-publico",
  fuerzaPublica: "formulario-ayuda-fuerza-publica",
  pqrs: "formulario-pqrs",
} as const;
