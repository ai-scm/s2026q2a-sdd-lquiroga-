# Recetario — Catálogo de recetas (Astro + TypeScript)

Aplicación web con **Astro 5** y **TypeScript** que muestra un catálogo de recetas con datos precargados, búsqueda, filtros y sugerencias.

**Requisito:** Node.js 20.3+ (o 22+). Astro 6 exige Node 22.12+; este proyecto usa Astro 5 para compatibilidad con Node 20.

## Características

- **10 recetas de ejemplo** en español (desayuno, almuerzo, cena, postre, snack, bebida)
- **Sugerencias destacadas** en la portada
- **Búsqueda en vivo** por título, descripción, etiquetas e ingredientes
- **Filtros** por categoría, dificultad y tiempo máximo
- **Ejemplos de búsqueda** con un clic (`chocolate`, `vegano`, `rápido`, etc.)
- **Página de detalle** con ingredientes, pasos y consejos
- **Recetas similares** según categoría, etiquetas y dificultad

## Comandos

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
npm run preview
```

## Estructura

```
src/
  data/recipes.ts      # Recetas precargadas
  types/recipe.ts      # Tipos TypeScript
  lib/suggestions.ts   # Búsqueda y sugerencias
  lib/labels.ts        # Etiquetas y formato
  components/          # RecipeCard, SuggestionsList
  layouts/Layout.astro
  pages/
    index.astro
    recetas/[slug].astro
```

## Añadir recetas

Edita `src/data/recipes.ts` y añade un objeto que cumpla el tipo `Recipe`. Cada receta necesita un `slug` único para la URL `/recetas/[slug]`.
