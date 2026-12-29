import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';

import { Pokemon, Tipo } from '../../modelos/pokemon.modelo';
import { PokemonServicio } from '../../servicios/pokemon.servicio';
import { TarjetaPokemonComponent } from '../tarjeta-pokemon/tarjeta-pokemon.component';

@Component({
  selector: 'app-lista-pokemon',
  standalone: true,
  imports: [TarjetaPokemonComponent],
  templateUrl: './lista-pokemon.component.html',
  styleUrl: './lista-pokemon.component.css'
})
export class ListaPokemonComponent implements OnInit {
  private readonly pokemonServicio = inject(PokemonServicio);

  readonly pokemones = signal<Pokemon[]>([]);
  readonly tipos = signal<Tipo[]>([]);
  readonly tipoElegido = signal('');
  readonly cargando = signal(true);
  readonly error = signal('');

  // Se recalcula sola cuando cambia la lista o el tipo elegido
  readonly filtrados = computed(() => {
    const tipo = this.tipoElegido();
    return tipo
      ? this.pokemones().filter(pokemon => pokemon.tipos.some(t => t.nombre === tipo))
      : this.pokemones();
  });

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

  elegirTipo(evento: Event): void {
    this.tipoElegido.set((evento.target as HTMLSelectElement).value);
  }
}
