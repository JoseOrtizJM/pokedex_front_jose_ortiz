import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Pokemon } from '../../modelos/pokemon.modelo';
import { NumeroPokedexPipe } from '../../pipes/numero-pokedex.pipe';
import { EtiquetaTipoComponent } from '../etiqueta-tipo/etiqueta-tipo.component';
import { SpritePokemonComponent } from '../sprite-pokemon/sprite-pokemon.component';

@Component({
  selector: 'app-tarjeta-pokemon',
  standalone: true,
  imports: [EtiquetaTipoComponent, NumeroPokedexPipe, SpritePokemonComponent],
  templateUrl: './tarjeta-pokemon.component.html',
  styleUrl: './tarjeta-pokemon.component.css'
})
export class TarjetaPokemonComponent {
  @Input({ required: true }) pokemon!: Pokemon;
  @Input() mostrarNivel = false;
  @Input() compacta = false;
  @Input() elegida = false;
  @Output() elegir = new EventEmitter<Pokemon>();
}
