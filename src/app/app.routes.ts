import { Routes } from '@angular/router';

import { EntrenadoresComponent } from './paginas/entrenadores/entrenadores.component';
import { PokedexComponent } from './paginas/pokedex/pokedex.component';

export const routes: Routes = [
  { path: '', component: PokedexComponent },
  { path: 'entrenadores', component: EntrenadoresComponent },
  { path: '**', redirectTo: '' }
];
