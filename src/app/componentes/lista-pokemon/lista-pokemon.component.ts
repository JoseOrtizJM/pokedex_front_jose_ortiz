import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';

import { Pokemon, Tipo } from '../../modelos/pokemon.modelo';
import { PokemonServicio } from '../../servicios/pokemon.servicio';
import { TransicionServicio } from '../../servicios/transicion.servicio';
import { DetallePokemonComponent } from '../detalle-pokemon/detalle-pokemon.component';
import { TarjetaPokemonComponent } from '../tarjeta-pokemon/tarjeta-pokemon.component';

@Component({
  selector: 'app-lista-pokemon',
  standalone: true,
  imports: [DetallePokemonComponent, TarjetaPokemonComponent],
  templateUrl: './lista-pokemon.component.html',
  styleUrl: './lista-pokemon.component.css'
})
export class ListaPokemonComponent implements OnInit {
  private readonly pokemonServicio = inject(PokemonServicio);
  private readonly transicion = inject(TransicionServicio);

  readonly pokemones = signal<Pokemon[]>([]);
  readonly tipos = signal<Tipo[]>([]);
  readonly tipoElegido = signal('');
  readonly elegidoId = signal<number | null>(null);
  readonly cargando = signal(true);
  readonly error = signal('');

  // Se recalcula sola cuando cambia la lista o el tipo elegido
  readonly filtrados = computed(() => {
    const tipo = this.tipoElegido();
    return tipo
      ? this.pokemones().filter(pokemon => pokemon.tipos.some(t => t.nombre === tipo))
      : this.pokemones();
  });

  // Si el filtro oculta al elegido, el detalle se cierra
  readonly elegido = computed(
    () => this.filtrados().find(pokemon => pokemon.id === this.elegidoId()) ?? null
  );

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set('');

    // Espera las dos respuestas antes de mostrar la página
    forkJoin({
      pokemones: this.pokemonServicio.listar(),
      tipos: this.pokemonServicio.listarTipos()
    }).subscribe({
      next: ({ pokemones, tipos }) => {
        this.pokemones.set(pokemones);
        this.tipos.set(tipos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo conectar con el servidor. Revisa que el backend esté corriendo.');
        this.cargando.set(false);
      }
    });
  }

  verDetalle(pokemon: Pokemon): void {
    this.transicion.animar(
      () => this.elegidoId.set(pokemon.id),
      () => this.mostrarTarjeta(pokemon.id)
    );
  }

  cerrarDetalle(): void {
    const id = this.elegidoId();
    this.transicion.animar(
      () => this.elegidoId.set(null),
      () => this.mostrarTarjeta(id)
    );
  }

  elegirTipo(evento: Event): void {
    this.tipoElegido.set((evento.target as HTMLSelectElement).value);
  }

  // Las tarjetas cambian de lugar al dividir la pantalla: deja la elegida a la vista
  private mostrarTarjeta(id: number | null): void {
    const tarjeta = document.getElementById(`pokemon-${id}`);

    if (tarjeta?.offsetParent) {
      tarjeta.scrollIntoView({ block: 'nearest' });
    } else {
      // En pantallas angostas la lista se oculta: sube al inicio del detalle
      window.scrollTo(0, 0);
    }
  }
}
