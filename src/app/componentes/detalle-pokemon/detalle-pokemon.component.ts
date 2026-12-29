import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

import { Pokemon } from '../../modelos/pokemon.modelo';
import { NumeroPokedexPipe } from '../../pipes/numero-pokedex.pipe';
import { EtiquetaTipoComponent } from '../etiqueta-tipo/etiqueta-tipo.component';
import { SpritePokemonComponent } from '../sprite-pokemon/sprite-pokemon.component';

const HP_MAXIMO = 255;

@Component({
  selector: 'app-detalle-pokemon',
  standalone: true,
  imports: [DatePipe, EtiquetaTipoComponent, NumeroPokedexPipe, SpritePokemonComponent],
  templateUrl: './detalle-pokemon.component.html',
  styleUrl: './detalle-pokemon.component.css'
})
export class DetallePokemonComponent {
  @Input({ required: true }) pokemon!: Pokemon;
  // Nivel y fecha son de cada captura: el catálogo no los muestra
  @Input() mostrarCaptura = false;
  @Input() textoCerrar = 'Cerrar';
  @Output() cerrar = new EventEmitter<void>();

  get anchoHp(): number {
    return (this.pokemon.hp / HP_MAXIMO) * 100;
  }
}
