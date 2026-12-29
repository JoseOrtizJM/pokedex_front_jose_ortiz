import { Pokemon } from './pokemon.modelo';

// Varios entrenadores pueden tener el mismo Pokémon: el catálogo lo muestra una vez
export function crearCatalogo(pokemones: Pokemon[]): Pokemon[] {
  const unicos = new Map<number | string, Pokemon>();

  for (const pokemon of pokemones) {
    const clave = pokemon.numeroPokedex ?? pokemon.nombre.toLowerCase();
    if (!unicos.has(clave)) {
      unicos.set(clave, pokemon);
    }
  }

  // Los que no tienen número van al final
  return [...unicos.values()].sort(
    (a, b) => (a.numeroPokedex ?? Infinity) - (b.numeroPokedex ?? Infinity) || a.id - b.id
  );
}
