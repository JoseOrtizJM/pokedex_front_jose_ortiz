import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Entrenador, NuevoPokemon, Pokemon, Tipo } from '../modelos/pokemon.modelo';

@Injectable({ providedIn: 'root' })
export class PokemonServicio {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/api';

  listar(): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(`${this.url}/pokemon`);
  }

  listarEntrenadores(): Observable<Entrenador[]> {
    return this.http.get<Entrenador[]>(`${this.url}/entrenadores`);
  }

  registrar(pokemon: NuevoPokemon): Observable<Pokemon> {
    return this.http.post<Pokemon>(`${this.url}/pokemon`, pokemon);
  }

  editarNivel(id: number, nivel: number): Observable<Pokemon> {
    return this.http.patch<Pokemon>(`${this.url}/pokemon/${id}/nivel`, { nivel });
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.url}/pokemon/${id}`);
  }

  listarTipos(): Observable<Tipo[]> {
    return this.http.get<Tipo[]>(`${this.url}/tipos`);
  }
}
