/**
 * Constantes del proyecto reutilizables.
 */

export const API = {
  POKEAPI_BASE: 'https://pokeapi.co/api/v2/pokemon',
  JSONPLACEHOLDER_POSTS: 'https://jsonplaceholder.typicode.com/posts',
} as const;

export const WEB = {
  WIKIPEDIA_BASE: 'https://en.wikipedia.org/wiki',
} as const;

export const VALIDATION = {
  MAX_RESPONSE_TIME_MS: 10000,
  MAX_IMAGE_SIZE_BYTES: 500000,
  VALID_IMAGE_EXTENSIONS: ['.jpg', '.jpeg', '.png', '.svg'] as const,
} as const;
