/**
 * API Client: encapsula las interacciones con JSONPlaceholder.
 * Patrón reutilizable para pruebas API.
 */
import type { APIRequestContext } from '@playwright/test';
import { API } from '../config';

export interface CreatePostPayload {
  title: string;
  body: string;
  userId: number;
}

export interface PostResponse {
  id: number;
  title: string;
  body: string;
  userId: number;
}

export class JSONPlaceholderClient {
  constructor(private readonly request: APIRequestContext) {}

  /**
   * POST /posts - Crear un nuevo post
   */
  async createPost(payload: CreatePostPayload): Promise<{ status: number; body: PostResponse }> {
    const url = API.JSONPLACEHOLDER_POSTS;

    if (process.env.DEBUG) {
      console.log('[DEBUG][JSONPlaceholder][REQUEST]', {
        method: 'POST',
        url,
        payload,
      });
    }

    const response = await this.request.post(url, {
      data: payload,
      headers: { 'Content-type': 'application/json; charset=UTF-8' },
    });
    const status = response.status();
    const body = (await response.json()) as PostResponse;

    if (process.env.DEBUG) {
      console.log('[DEBUG][JSONPlaceholder][RESPONSE_META]', { status });
      console.log('[DEBUG][JSONPlaceholder][RESPONSE_BODY]', body);
    }

    return { status, body };
  }
}
