import { Component, OnInit, inject, signal } from '@angular/core';

import { Pokemon } from '../../modelos/pokemon.modelo';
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
  readonly cargando = signal(true);
  readonly error = signal('');

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);
    this.error.set('');

    this.pokemonServicio.listar().subscribe({
      next: pokemones => {
        this.pokemones.set(pokemones);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo conectar con el servidor. Revisa que el backend esté corriendo.');
        this.cargando.set(false);
      }
    });
  }
}
