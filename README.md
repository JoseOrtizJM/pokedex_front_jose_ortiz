# Pokédex: frontend

Aplicación web para consultar una Pokédex y administrar los Pokémon de cada entrenador.

Necesita la API, que está en otro repositorio: [pokedex_back_jose_ortiz](https://github.com/JoseOrtizJM/pokedex_back_jose_ortiz).

## Tecnologías

- Angular 17
- TypeScript
- Node.js 20

## Cómo ejecutarlo

Necesitas tener instalados Node.js 20 (20.9 o superior) y Git.

### 1. Iniciar el backend

Sigue las instrucciones de su [README](https://github.com/JoseOrtizJM/pokedex_back_jose_ortiz#readme). Debe estar funcionando en `http://localhost:8080` y quedarse abierto en su propia terminal.

### 2. Clonar e instalar

En otra terminal:

```bash
git clone https://github.com/JoseOrtizJM/pokedex_front_jose_ortiz.git
cd pokedex_front_jose_ortiz
npm install
```

### 3. Iniciar

```bash
npm start
```

Abre <http://localhost:4200> en el navegador.

## Qué se puede hacer

**Pokémon** es el catálogo general:

- Ver todos los Pokémon en tarjetas, sin repetir los que tienen varios entrenadores.
- Buscar por nombre y filtrar por tipo.
- Abrir el detalle, con la barra de HP y los tipos ante los que es débil.

**Entrenadores** muestra los Pokémon de cada uno:

- Buscar, filtrar por tipo y ordenar por nivel.
- Registrar un Pokémon nuevo, que también aparece en el catálogo si aún no estaba.
- Subir de nivel.
- Eliminar, con confirmación.

Cuando no hay registros o ninguno coincide con la búsqueda, se muestra un mensaje.

## Organización del código

Dentro de `src/app`:

| Carpeta | Contenido |
|---|---|
| `paginas` | Las dos pantallas: piden los datos y responden a las acciones |
| `componentes` | Piezas reutilizables, como la tarjeta, el detalle, la lista y el formulario |
| `servicios` | Llamadas a la API |
| `modelos` | Tipos de datos y funciones de apoyo |
| `pipes` | Formato del número de Pokédex |

## Decisiones técnicas

- **Páginas y componentes separados:** las páginas manejan los datos y los componentes solo los muestran, así la misma lista sirve en las dos pantallas.
- **Búsqueda, filtro y orden en el navegador:** son pocos registros y el resultado aparece al momento. Con miles, convendría hacerlo en la API con paginación.
- **Validación en ambos lados:** el formulario avisa antes de enviar y también muestra los errores que devuelve la API.

## Imágenes

Las imágenes no se guardan en este repositorio, así que se necesita internet para verlas. Si la de un Pokémon no carga, se muestra "Sin imagen"; si es la de un entrenador, su inicial. Lo demás sigue funcionando.

- Pokémon: [PokeAPI/sprites](https://github.com/PokeAPI/sprites)
- Entrenadores: [Pokémon Showdown](https://play.pokemonshowdown.com/sprites/trainers/)

Pokémon y sus imágenes pertenecen a sus respectivos dueños. Este proyecto es una prueba técnica sin fines comerciales.

## Problemas frecuentes

| Problema | Solución |
|---|---|
| Aparece un mensaje de error en lugar de los Pokémon | Comprueba que el backend esté iniciado abriendo <http://localhost:8080/api/pokemon> |
| El puerto 4200 está ocupado | Cierra el otro programa: la API solo acepta peticiones desde `http://localhost:4200` |