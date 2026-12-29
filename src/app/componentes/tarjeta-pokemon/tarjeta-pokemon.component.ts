import { Component, Input } from '@angular/core';

import { Pokemon } from '../../modelos/pokemon.modelo';
import { urlSprite } from '../../modelos/sprite';
import { EtiquetaTipoComponent } from '../etiqueta-tipo/etiqueta-tipo.component';

@Component({
  selector: 'app-tarjeta-pokemon',
  standalone: true,
  imports: [EtiquetaTipoComponent],
  templateUrl: './tarjeta-pokemon.component.html',
  styleUrl: './tarjeta-pokemon.component.css'
})
export class TarjetaPokemonComponent {
  @Input({ required: true }) pokemon!: Pokemon;

  readonly urlSprite = urlSprite;

  // Pasa a true si el sprite no carga (sin internet o número inexistente)
  spriteFallido = false;

  // 25 se muestra como 0025
  get numero(): string {
    const numero = this.pokemon.numeroPokedex;
    return numero ? String(numero).padStart(4, '0') : '----';
  }
}
