export interface ColorTipo {
  fondo: string;
  textoClaro: boolean;
}

const COLORES: Record<string, ColorTipo> = {
  Normal: { fondo: '#a4acaf', textoClaro: false },
  Fuego: { fondo: '#fd7d24', textoClaro: true },
  Agua: { fondo: '#4592c4', textoClaro: true },
  Eléctrico: { fondo: '#eed535', textoClaro: false },
  Planta: { fondo: '#9bcc50', textoClaro: false },
  Hielo: { fondo: '#51c4e7', textoClaro: false },
  Lucha: { fondo: '#d56723', textoClaro: true },
  Veneno: { fondo: '#b97fc9', textoClaro: true },
  Tierra: { fondo: 'linear-gradient(#f7de3f 50%, #ab9842 50%)', textoClaro: false },
  Volador: { fondo: 'linear-gradient(#3dc7ef 50%, #bdb9b8 50%)', textoClaro: false },
  Psíquico: { fondo: '#f366b9', textoClaro: true },
  Bicho: { fondo: '#729f3f', textoClaro: true },
  Roca: { fondo: '#a38c21', textoClaro: true },
  Fantasma: { fondo: '#7b62a3', textoClaro: true },
  Dragón: { fondo: 'linear-gradient(#53a4cf 50%, #f16e57 50%)', textoClaro: true },
  Siniestro: { fondo: '#707070', textoClaro: true },
  Acero: { fondo: '#9eb7b8', textoClaro: false },
  Hada: { fondo: '#fdb9e9', textoClaro: false }
};

export function colorTipo(nombre: string): ColorTipo {
  return COLORES[nombre] ?? { fondo: '#a4acaf', textoClaro: false };
}
