import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Pokemon } from '../modelos/pokemon.modelo';

@Injectable({ providedIn: 'root' })
export class PokemonServicio {
  private readonly http = inject(HttpClient);
  private readonly url = 'http://localhost:8080/api';

  listar(): Observable<Pokemon[]> {
    return this.http.get<Pokemon[]>(`${this.url}/pokemon`);
  }
}
