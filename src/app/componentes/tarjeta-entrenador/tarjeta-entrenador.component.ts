import { Component, EventEmitter, Input, Output } from '@angular/core';

import { ResumenEntrenador } from '../../modelos/pokemon.modelo';
import { SpriteEntrenadorComponent } from '../sprite-entrenador/sprite-entrenador.component';

@Component({
  selector: 'app-tarjeta-entrenador',
  standalone: true,
  imports: [SpriteEntrenadorComponent],
  templateUrl: './tarjeta-entrenador.component.html',
  styleUrl: './tarjeta-entrenador.component.css'
})
export class TarjetaEntrenadorComponent {
  @Input({ required: true }) resumen!: ResumenEntrenador;
  @Output() elegir = new EventEmitter<void>();
}
