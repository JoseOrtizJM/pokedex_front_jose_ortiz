import { Pokemon } from './pokemon.modelo';

// Varios entrenadores pueden tener el mismo Pokémon: el catálogo lo muestra una vez.
// Se considera el mismo si coincide el nombre o el número de Pokédex.
export function crearCatalogo(pokemones: Pokemon[]): Pokemon[] {
  const nombres = new Set<string>();
  const numeros = new Set<number>();
  const unicos: Pokemon[] = [];

  // Primero los que tienen número, para que el catálogo use el dato más completo
  const ordenados = [...pokemones].sort(
    (a, b) => (a.numeroPokedex ?? Infinity) - (b.numeroPokedex ?? Infinity) || a.id - b.id
  );

  for (const pokemon of ordenados) {
    const nombre = pokemon.nombre.toLowerCase();
    const numero = pokemon.numeroPokedex;

    if (nombres.has(nombre) || (numero !== null && numeros.has(numero))) {
      continue;
    }
    nombres.add(nombre);
    if (numero !== null) {
      numeros.add(numero);
    }
    unicos.push(pokemon);
  }

  return unicos;
}
