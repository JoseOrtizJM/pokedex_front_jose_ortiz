export interface Entrenador {
  id: number;
  nombre: string;
}

export interface Tipo {
  id: number;
  nombre: string;
  debilidades: string[];
}

export interface Pokemon {
  id: number;
  nombre: string;
  nivel: number;
  hp: number;
  fechaCaptura: string | null;
  numeroPokedex: number | null;
  entrenador: Entrenador;
  tipos: Tipo[];
}
