import {
  Component,
  ElementRef,
  EventEmitter,
  Injector,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
  afterNextRender,
  inject
} from '@angular/core';

import { Pokemon, Tipo } from '../../modelos/pokemon.modelo';
import { TarjetaPokemonComponent } from '../tarjeta-pokemon/tarjeta-pokemon.component';

@Component({
  selector: 'app-lista-pokemon',
  standalone: true,
  imports: [TarjetaPokemonComponent],
  templateUrl: './lista-pokemon.component.html',
  styleUrl: './lista-pokemon.component.css'
})
export class ListaPokemonComponent implements OnChanges {
  private readonly elemento: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly injector = inject(Injector);

  @Input({ required: true }) pokemones: Pokemon[] = [];
  @Input({ required: true }) tipos: Tipo[] = [];
  @Input() elegidoId: number | null = null;
  @Input() compacta = false;
  @Input() mostrarNivel = false;
  @Output() elegir = new EventEmitter<Pokemon>();

  tipoElegido = '';

  get filtrados(): Pokemon[] {
    return this.tipoElegido
      ? this.pokemones.filter(p => p.tipos.some(tipo => tipo.nombre === this.tipoElegido))
      : this.pokemones;
  }

  ngOnChanges(cambios: SimpleChanges): void {
    const cambio = cambios['elegidoId'];
    if (cambio) {
      this.mostrarTarjeta(cambio.currentValue ?? cambio.previousValue);
    }
  }

  elegirTipo(evento: Event): void {
    this.tipoElegido = (evento.target as HTMLSelectElement).value;
  }

  // Las tarjetas cambian de lugar al dividir la pantalla: deja a la vista la elegida
  private mostrarTarjeta(id: number | null): void {
    afterNextRender(
      () =>
        this.elemento.nativeElement
          .querySelector(`[data-id="${id}"]`)
          ?.scrollIntoView({ block: 'nearest' }),
      { injector: this.injector }
    );
  }
}
