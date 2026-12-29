const BASE = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon';

export function urlSprite(numeroPokedex: number): string {
  return `${BASE}/${numeroPokedex}.png`;
}
