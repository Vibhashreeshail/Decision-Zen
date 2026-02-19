
import { DecisionList } from './types';

export const DEFAULT_LISTS: DecisionList[] = [
  {
    id: 'dinner-1',
    title: 'Dinner Options',
    icon: '🍕',
    items: [
      { id: '1', name: 'Sushi' },
      { id: '2', name: 'Tacos' },
      { id: '3', name: 'Pasta' },
      { id: '4', name: 'Salad' },
      { id: '5', name: 'Burgers' }
    ]
  },
  {
    id: 'movie-1',
    title: 'Movie Night',
    icon: '🎬',
    items: [
      { id: '1', name: 'Inception' },
      { id: '2', name: 'The Godfather' },
      { id: '3', name: 'Spirited Away' },
      { id: '4', name: 'Everything Everywhere All At Once' }
    ]
  }
];

export const APP_THEME = {
  primary: 'indigo-600',
  secondary: 'emerald-500',
  accent: 'rose-500',
  background: 'slate-50'
};

export const AVAILABLE_ICONS = ['✨', '🍕', '🎬', '✈️', '🎮', '📚', '💪', '🎵', '💼', '🏠', '🎁', '💡', '🍔', '🍷', '🧘', '🎲'];
