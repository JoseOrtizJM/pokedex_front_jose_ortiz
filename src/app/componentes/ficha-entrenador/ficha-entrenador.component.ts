import { Component, EventEmitter, Input, Output } from '@angular/core';

import { ResumenEntrenador } from '../../modelos/pokemon.modelo';
import { SpriteEntrenadorComponent } from '../sprite-entrenador/sprite-entrenador.component';
import { SpritePokemonComponent } from '../sprite-pokemon/sprite-pokemon.component';

@Component({
  selector: 'app-ficha-entrenador',
  standalone: true,
  imports: [SpriteEntrenadorComponent, SpritePokemonComponent],
  templateUrl: './ficha-entrenador.component.html',
  styleUrl: './ficha-entrenador.component.css'
})
export class FichaEntrenadorComponent {
  @Input({ required: true }) resumen!: ResumenEntrenador;
  @Output() salir = new EventEmitter<void>();
}
