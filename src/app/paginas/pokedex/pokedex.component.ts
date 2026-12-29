import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';

import { DetallePokemonComponent } from '../../componentes/detalle-pokemon/detalle-pokemon.component';
import { ListaPokemonComponent } from '../../componentes/lista-pokemon/lista-pokemon.component';
import { crearCatalogo } from '../../modelos/catalogo';
import { mensajeError } from '../../modelos/mensaje-error';
import { Pokemon, Tipo } from '../../modelos/pokemon.modelo';
import { PokemonServicio } from '../../servicios/pokemon.servicio';

@Component({
  selector: 'app-pokedex',
  standalone: true,
  imports: [DetallePokemonComponent, ListaPokemonComponent],
  templateUrl: './pokedex.component.html',
  styleUrl: './pokedex.component.css'
})
export class PokedexComponent implements OnInit {
  private readonly pokemonServicio = inject(PokemonServicio);
  private readonly router = inject(Router);
  private readonly parametros = toSignal(inject(ActivatedRoute).queryParamMap, {
    requireSync: true
  });

  readonly catalogo = signal<Pokemon[]>([]);
  readonly tipos = signal<Tipo[]>([]);
  readonly cargando = signal(true);
  readonly error = signal('');

  // El elegido va en la dirección (?pokemon=2): funciona con Atrás y al recargar
  readonly elegido = computed(() => {
    const id = Number(this.parametros().get('pokemon'));
    return this.catalogo().find(pokemon => pokemon.id === id) ?? null;
  });

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set('');

    forkJoin({
      pokemones: this.pokemonServicio.listar(),
      tipos: this.pokemonServicio.listarTipos()
    }).subscribe({
      next: ({ pokemones, tipos }) => {
        this.catalogo.set(crearCatalogo(pokemones));
        this.tipos.set(tipos);
        this.cargando.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.error.set(mensajeError(error));
        this.cargando.set(false);
      }
    });
  }

  verDetalle(pokemon: Pokemon | null): void {
    this.router.navigate([], { queryParams: { pokemon: pokemon?.id } });
  }
}
