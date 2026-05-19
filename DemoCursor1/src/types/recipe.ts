export type Difficulty = 'facil' | 'media' | 'dificil';

export type Category =
  | 'desayuno'
  | 'almuerzo'
  | 'cena'
  | 'postre'
  | 'snack'
  | 'bebida';

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  tags: string[];
  ingredients: string[];
  steps: string[];
  tips: string[];
  imageEmoji: string;
}
