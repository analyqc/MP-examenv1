/**
 * API Client: encapsula las interacciones con PokeAPI.
 * Patrón similar a POM para APIs - reutilizable y testeable.
 */
import type { APIRequestContext } from '@playwright/test';
import { API } from '../config';

export interface PokemonResponse {
  id: number;
  name: string;
  abilities: unknown[];
}

export class PokeAPIClient {
  constructor(private readonly request: APIRequestContext) {}

  /**
   * GET /pokemon/{idOrName}
   */
  async getPokemon(
    idOrName: number | string
  ): Promise<{ body: PokemonResponse; responseTimeMs: number; status: number }> {
    const url = `${API.POKEAPI_BASE}/${idOrName}`;
    const startTime = Date.now();
    const response = await this.request.get(url);
    const responseTimeMs = Date.now() - startTime;
    const status = response.status();
    const body = (await response.json()) as PokemonResponse;

    if (process.env.DEBUG) {
      console.log('[DEBUG][PokeAPI][REQUEST]', {
        method: 'GET',
        url,
      });
      console.log('[DEBUG][PokeAPI][RESPONSE_META]', {
        status,
        responseTimeMs,
      });
      console.log('[DEBUG][PokeAPI][RESPONSE_BODY]', body);
    }

    return { body, responseTimeMs, status };
  }
}
