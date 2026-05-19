import type { Recipe } from '../types/recipe';
import { recipes } from '../data/recipes';

export interface Suggestion {
  recipe: Recipe;
  reason: string;
}

const categoryLabels: Record<Recipe['category'], string> = {
  desayuno: 'desayuno',
  almuerzo: 'almuerzo',
  cena: 'cena',
  postre: 'postre',
  snack: 'snack',
  bebida: 'bebida',
};

function scoreOverlap(a: string[], b: string[]): number {
  const setB = new Set(b.map((t) => t.toLowerCase()));
  return a.filter((t) => setB.has(t.toLowerCase())).length;
}

/** Recetas similares por categoría, etiquetas y dificultad. */
export function getSimilarRecipes(
  source: Recipe,
  limit = 3,
): Suggestion[] {
  const others = recipes.filter((r) => r.id !== source.id);

  const scored = others
    .map((recipe) => {
      let score = 0;
      const reasons: string[] = [];

      if (recipe.category === source.category) {
        score += 3;
        reasons.push(`misma categoría (${categoryLabels[recipe.category]})`);
      }
      const tagOverlap = scoreOverlap(recipe.tags, source.tags);
      if (tagOverlap > 0) {
        score += tagOverlap * 2;
        reasons.push(`${tagOverlap} etiqueta(s) en común`);
      }
      if (recipe.difficulty === source.difficulty) {
        score += 1;
        reasons.push('misma dificultad');
      }

      const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;
      const sourceTime = source.prepTimeMinutes + source.cookTimeMinutes;
      if (Math.abs(totalTime - sourceTime) <= 15) {
        score += 1;
        reasons.push('tiempo similar');
      }

      return {
        recipe,
        score,
        reason:
          reasons.length > 0
            ? `Porque comparte ${reasons.slice(0, 2).join(' y ')}.`
            : 'Otra receta que te puede gustar.',
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map(({ recipe, reason }) => ({ recipe, reason }));
}

/** Sugerencias destacadas para la portada. */
export function getFeaturedSuggestions(): Suggestion[] {
  const picks: { slug: string; reason: string }[] = [
    {
      slug: 'tortilla-espanola',
      reason: 'Clásico español, fácil y para toda la familia.',
    },
    {
      slug: 'smoothie-verde',
      reason: 'Desayuno saludable listo en 5 minutos.',
    },
    {
      slug: 'pasta-carbonara',
      reason: 'Cena italiana con sabor auténtico.',
    },
    {
      slug: 'brownies-chocolate',
      reason: 'Postre casero que siempre triunfa.',
    },
  ];

  return picks
    .map(({ slug, reason }) => {
      const recipe = recipes.find((r) => r.slug === slug);
      return recipe ? { recipe, reason } : null;
    })
    .filter((s): s is Suggestion => s !== null);
}

/** Búsqueda por texto en título, descripción y etiquetas. */
export function searchRecipes(query: string): Recipe[] {
  const q = query.trim().toLowerCase();
  if (!q) return recipes;

  return recipes.filter(
    (r) =>
      r.title.toLowerCase().includes(q) ||
      r.description.toLowerCase().includes(q) ||
      r.tags.some((t) => t.toLowerCase().includes(q)) ||
      r.ingredients.some((i) => i.toLowerCase().includes(q)),
  );
}

/** Filtro rápido por categoría o dificultad. */
export function filterRecipes(options: {
  category?: Recipe['category'] | '';
  difficulty?: Recipe['difficulty'] | '';
  maxMinutes?: number;
}): Recipe[] {
  return recipes.filter((r) => {
    if (options.category && r.category !== options.category) return false;
    if (options.difficulty && r.difficulty !== options.difficulty) return false;
    if (options.maxMinutes) {
      const total = r.prepTimeMinutes + r.cookTimeMinutes;
      if (total > options.maxMinutes) return false;
    }
    return true;
  });
}

/** Ejemplos de búsqueda para inspirar al usuario. */
export const searchExamples = [
  'chocolate',
  'vegano',
  'rápido',
  'desayuno',
  'pasta',
];
