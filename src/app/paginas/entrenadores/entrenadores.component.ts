import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';

import { ConfirmarEliminarComponent } from '../../componentes/confirmar-eliminar/confirmar-eliminar.component';
import { DetallePokemonComponent } from '../../componentes/detalle-pokemon/detalle-pokemon.component';
import { FichaEntrenadorComponent } from '../../componentes/ficha-entrenador/ficha-entrenador.component';
import { ListaPokemonComponent } from '../../componentes/lista-pokemon/lista-pokemon.component';
import { TarjetaEntrenadorComponent } from '../../componentes/tarjeta-entrenador/tarjeta-entrenador.component';
import { mensajeError } from '../../modelos/mensaje-error';
import { Entrenador, Pokemon, ResumenEntrenador, Tipo } from '../../modelos/pokemon.modelo';
import { PokemonServicio } from '../../servicios/pokemon.servicio';

@Component({
  selector: 'app-entrenadores',
  standalone: true,
  imports: [
    ConfirmarEliminarComponent,
    DetallePokemonComponent,
    FichaEntrenadorComponent,
    ListaPokemonComponent,
    TarjetaEntrenadorComponent
  ],
  templateUrl: './entrenadores.component.html',
  styleUrl: './entrenadores.component.css'
})
export class EntrenadoresComponent implements OnInit {
  private readonly pokemonServicio = inject(PokemonServicio);
  private readonly router = inject(Router);
  private readonly parametros = toSignal(inject(ActivatedRoute).queryParamMap, {
    requireSync: true
  });

  readonly nivelMaximo = 100;

  private readonly entrenadores = signal<Entrenador[]>([]);
  private readonly pokemones = signal<Pokemon[]>([]);
  readonly tipos = signal<Tipo[]>([]);
  readonly cargando = signal(true);
  readonly errorCarga = signal('');

  readonly porEliminar = signal<Pokemon | null>(null);
  readonly guardando = signal(false);
  readonly aviso = signal('');
  readonly errorAccion = signal('');

  readonly resumenes = computed<ResumenEntrenador[]>(() =>
    this.entrenadores().map(entrenador => {
      const pokemones = this.pokemones().filter(p => p.entrenador.id === entrenador.id);
      const masFuerte = [...pokemones].sort((a, b) => b.nivel - a.nivel)[0] ?? null;
      return { entrenador, pokemones, total: pokemones.length, masFuerte };
    })
  );

  // Lo elegido va en la dirección (?entrenador=1&pokemon=2)
  readonly elegido = computed(() => {
    const id = Number(this.parametros().get('entrenador'));
    return this.resumenes().find(resumen => resumen.entrenador.id === id) ?? null;
  });

  readonly pokemonElegido = computed(() => {
    const id = Number(this.parametros().get('pokemon'));
    return this.elegido()?.pokemones.find(pokemon => pokemon.id === id) ?? null;
  });

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.errorCarga.set('');

    forkJoin({
      entrenadores: this.pokemonServicio.listarEntrenadores(),
      pokemones: this.pokemonServicio.listar(),
      tipos: this.pokemonServicio.listarTipos()
    }).subscribe({
      next: ({ entrenadores, pokemones, tipos }) => {
        this.entrenadores.set(entrenadores);
        this.pokemones.set(pokemones);
        this.tipos.set(tipos);
        this.cargando.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.errorCarga.set(mensajeError(error));
        this.cargando.set(false);
      }
    });
  }

  verEntrenadores(): void {
    this.navegar({});
  }

  verEntrenador(entrenador: Entrenador): void {
    this.navegar({ entrenador: entrenador.id });
  }

  verPokemon(pokemon: Pokemon): void {
    this.navegar({ entrenador: pokemon.entrenador.id, pokemon: pokemon.id });
  }

  subirNivel(pokemon: Pokemon): void {
    this.iniciarAccion();

    this.pokemonServicio.editarNivel(pokemon.id, pokemon.nivel + 1).subscribe({
      next: actualizado => {
        this.pokemones.update(lista => lista.map(p => (p.id === actualizado.id ? actualizado : p)));
        this.guardando.set(false);
        this.aviso.set(`${actualizado.nombre} subió al nivel ${actualizado.nivel}.`);
      },
      error: (error: HttpErrorResponse) => this.fallarAccion(error)
    });
  }

  eliminar(pokemon: Pokemon): void {
    this.porEliminar.set(null);
    this.iniciarAccion();

    this.pokemonServicio.eliminar(pokemon.id).subscribe({
      next: () => {
        this.pokemones.update(lista => lista.filter(p => p.id !== pokemon.id));
        this.guardando.set(false);
        this.verEntrenador(pokemon.entrenador);
        this.aviso.set(`Se eliminó a ${pokemon.nombre}.`);
      },
      error: (error: HttpErrorResponse) => this.fallarAccion(error)
    });
  }

  private navegar(queryParams: Record<string, number>): void {
    this.limpiarMensajes();
    this.router.navigate(['/entrenadores'], { queryParams });
  }

  private iniciarAccion(): void {
    this.guardando.set(true);
    this.limpiarMensajes();
  }

  private fallarAccion(error: HttpErrorResponse): void {
    this.guardando.set(false);
    this.errorAccion.set(mensajeError(error));
  }

  private limpiarMensajes(): void {
    this.aviso.set('');
    this.errorAccion.set('');
  }
}
