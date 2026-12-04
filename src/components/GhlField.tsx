/**
 * Campo invisible para el seguimiento externo de GHL.
 * El script de GHL ignora los inputs type="hidden", por eso se usa un campo de texto
 * oculto visualmente (sr-only), de solo lectura y fuera del orden de tabulación.
 */
export const GhlField = ({ name, value }: { name: string; value: string }) => (
  <input
    type="text"
    name={name}
    value={value}
    readOnly
    tabIndex={-1}
    aria-hidden="true"
    autoComplete="off"
    className="sr-only"
  />
);
