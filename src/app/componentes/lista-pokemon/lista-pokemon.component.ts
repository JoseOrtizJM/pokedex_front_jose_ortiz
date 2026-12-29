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

type Orden = 'registro' | 'mayor' | 'menor';

// Ignora mayúsculas, acentos y espacios de más
function normalizar(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .trim()
    .toLowerCase();
}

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

  busqueda = '';
  tipoElegido = '';
  orden: Orden = 'registro';

  // Aplica juntos la búsqueda, el tipo y el orden
  get visibles(): Pokemon[] {
    const busqueda = normalizar(this.busqueda);

    const filtrados = this.pokemones.filter(
      pokemon =>
        normalizar(pokemon.nombre).includes(busqueda) &&
        (!this.tipoElegido || pokemon.tipos.some(tipo => tipo.nombre === this.tipoElegido))
    );

    if (this.orden === 'registro') {
      return filtrados;
    }
    const sentido = this.orden === 'mayor' ? -1 : 1;
    return filtrados.sort((a, b) => (a.nivel - b.nivel) * sentido);
  }

  ngOnChanges(cambios: SimpleChanges): void {
    const cambio = cambios['elegidoId'];
    if (cambio) {
      this.mostrarTarjeta(cambio.currentValue ?? cambio.previousValue);
    }
  }

  buscar(evento: Event): void {
    this.busqueda = (evento.target as HTMLInputElement).value;
  }

  elegirTipo(evento: Event): void {
    this.tipoElegido = (evento.target as HTMLSelectElement).value;
  }

  ordenar(evento: Event): void {
    this.orden = (evento.target as HTMLSelectElement).value as Orden;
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
