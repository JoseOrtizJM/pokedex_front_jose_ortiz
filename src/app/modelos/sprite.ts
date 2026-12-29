export function urlSprite(numeroPokedex: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${numeroPokedex}.png`;
}

export function urlSpriteEntrenador(sprite: string): string {
  return `https://play.pokemonshowdown.com/sprites/trainers/${sprite}.png`;
}
