import { ApplicationRef, Injectable, inject } from '@angular/core';

type DocumentoConTransicion = Document & {
  startViewTransition?: (cambio: () => void) => unknown;
};

@Injectable({ providedIn: 'root' })
export class TransicionServicio {
  private readonly app = inject(ApplicationRef);

  // Anima el paso entre dos estados de la página.
  // "despues" corre con la página ya actualizada, por ejemplo para mover el scroll.
  // Sin soporte del navegador, o con movimiento reducido, el cambio es directo.
  animar(cambio: () => void, despues: () => void = () => {}): void {
    const actualizar = () => {
      cambio();
      this.app.tick();
      despues();
    };
    const documento = document as DocumentoConTransicion;
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!documento.startViewTransition || reducido) {
      actualizar();
      return;
    }

    documento.startViewTransition(actualizar);
  }
}
