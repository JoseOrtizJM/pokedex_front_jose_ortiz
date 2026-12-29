import { Component, Input } from '@angular/core';

import { ColorTipo, colorTipo } from '../../modelos/colores-tipo';

@Component({
  selector: 'app-etiqueta-tipo',
  standalone: true,
  template: `<span [style.background]="color.fondo" [class.claro]="color.textoClaro">{{ nombre }}</span>`,
  styleUrl: './etiqueta-tipo.component.css'
})
export class EtiquetaTipoComponent {
  @Input({ required: true }) nombre!: string;

  get color(): ColorTipo {
    return colorTipo(this.nombre);
  }
}
