import { Pipe, PipeTransform } from '@angular/core';

// 25 se muestra como 0025
@Pipe({ name: 'numeroPokedex', standalone: true })
export class NumeroPokedexPipe implements PipeTransform {
  transform(numero: number | null): string {
    return numero ? String(numero).padStart(4, '0') : '----';
  }
}
