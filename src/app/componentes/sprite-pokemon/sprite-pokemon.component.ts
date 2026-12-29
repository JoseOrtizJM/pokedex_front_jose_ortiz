import { Component, Input, OnChanges } from '@angular/core';

import { Pokemon } from '../../modelos/pokemon.modelo';
import { urlSprite } from '../../modelos/sprite';

@Component({
  selector: 'app-sprite-pokemon',
  standalone: true,
  templateUrl: './sprite-pokemon.component.html',
  styleUrl: './sprite-pokemon.component.css'
})
export class SpritePokemonComponent implements OnChanges {
  @Input({ required: true }) pokemon!: Pick<Pokemon, 'nombre' | 'numeroPokedex'>;

  readonly urlSprite = urlSprite;

  // Pasa a true si no carga (sin internet o número inexistente)
  fallido = false;

  ngOnChanges(): void {
    this.fallido = false;
  }
}
