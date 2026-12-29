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
  @Input({ required: true }) pokemon!: Pokemon;
  // El sprite original mide 96 px: usar 96, 192... mantiene los pixeles parejos
  @Input() tamano = 192;

  readonly urlSprite = urlSprite;

  // Pasa a true si no carga (sin internet o número inexistente)
  fallido = false;

  ngOnChanges(): void {
    this.fallido = false;
  }
}
