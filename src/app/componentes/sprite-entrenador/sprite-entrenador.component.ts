import { Component, Input, OnChanges } from '@angular/core';

import { Entrenador } from '../../modelos/pokemon.modelo';
import { urlSpriteEntrenador } from '../../modelos/sprite';

@Component({
  selector: 'app-sprite-entrenador',
  standalone: true,
  templateUrl: './sprite-entrenador.component.html',
  styleUrl: './sprite-entrenador.component.css'
})
export class SpriteEntrenadorComponent implements OnChanges {
  @Input({ required: true }) entrenador!: Entrenador;
  // Muestra solo la cara en lugar del cuerpo completo
  @Input() cara = false;

  readonly urlSprite = urlSpriteEntrenador;
  fallido = false;

  ngOnChanges(): void {
    this.fallido = false;
  }
}
