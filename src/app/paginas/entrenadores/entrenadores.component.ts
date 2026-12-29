import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';

import { ConfirmarEliminarComponent } from '../../componentes/confirmar-eliminar/confirmar-eliminar.component';
import { DetallePokemonComponent } from '../../componentes/detalle-pokemon/detalle-pokemon.component';
import { FichaEntrenadorComponent } from '../../componentes/ficha-entrenador/ficha-entrenador.component';
import { FormularioPokemonComponent } from '../../componentes/formulario-pokemon/formulario-pokemon.component';
import { ListaPokemonComponent } from '../../componentes/lista-pokemon/lista-pokemon.component';
import { TarjetaEntrenadorComponent } from '../../componentes/tarjeta-entrenador/tarjeta-entrenador.component';
import { crearCatalogo } from '../../modelos/catalogo';
import { mensajeError, mensajesError } from '../../modelos/mensaje-error';
import {
  Entrenador,
  NuevoPokemon,
  Pokemon,
  ResumenEntrenador,
  Tipo
} from '../../modelos/pokemon.modelo';
import { PokemonServicio } from '../../servicios/pokemon.servicio';

@Component({
  selector: 'app-entrenadores',
  standalone: true,
  imports: [
    ConfirmarEliminarComponent,
    DetallePokemonComponent,
    FichaEntrenadorComponent,
    FormularioPokemonComponent,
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
  readonly erroresRegistro = signal<string[]>([]);

  readonly catalogo = computed(() => crearCatalogo(this.pokemones()));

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

  readonly registrando = computed(() => this.parametros().has('registrar'));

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

  verRegistro(entrenador: Entrenador): void {
    this.navegar({ entrenador: entrenador.id, registrar: 1 });
  }

  registrar(nuevo: NuevoPokemon): void {
    this.iniciarAccion();

    this.pokemonServicio.registrar(nuevo).subscribe({
      next: pokemon => {
        this.pokemones.update(lista => [...lista, pokemon]);
        this.guardando.set(false);
        this.verPokemon(pokemon);
        this.aviso.set(`${pokemon.nombre} quedó registrado.`);
      },
      error: (error: HttpErrorResponse) => {
        this.guardando.set(false);
        this.erroresRegistro.set(mensajesError(error));
      }
    });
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
    this.erroresRegistro.set([]);
  }
}
