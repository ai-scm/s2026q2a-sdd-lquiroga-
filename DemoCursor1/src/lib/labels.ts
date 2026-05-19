import type { Category, Difficulty } from '../types/recipe';

export const categoryLabels: Record<Category, string> = {
  desayuno: 'Desayuno',
  almuerzo: 'Almuerzo',
  cena: 'Cena',
  postre: 'Postre',
  snack: 'Snack',
  bebida: 'Bebida',
};

export const difficultyLabels: Record<Difficulty, string> = {
  facil: 'Fácil',
  media: 'Media',
  dificil: 'Difícil',
};

export function formatMinutes(minutes: number): string {
  if (minutes === 0) return 'Sin cocción';
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h} h ${m} min` : `${h} h`;
}

export function totalTime(recipe: {
  prepTimeMinutes: number;
  cookTimeMinutes: number;
}): number {
  return recipe.prepTimeMinutes + recipe.cookTimeMinutes;
}
