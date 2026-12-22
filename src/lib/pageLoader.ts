// Avisa cuándo terminó la pantalla de carga inicial (PageLoader), para que las
// animaciones que están visibles al abrir la página no ocurran detrás de ella.

let done = false;
const listeners = new Set<() => void>();

export function markPageLoaderDone() {
  if (done) return;
  done = true;
  listeners.forEach((cb) => cb());
  listeners.clear();
}

/** Ejecuta `cb` cuando la pantalla de carga ya no está (de inmediato si ya terminó). Devuelve cómo cancelar. */
export function onPageLoaderDone(cb: () => void) {
  if (done) {
    cb();
    return () => undefined;
  }
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
