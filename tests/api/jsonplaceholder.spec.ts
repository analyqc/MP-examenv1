/**
 * API Tests - Parte 2: JSONPlaceholder
 * Usa JSONPlaceholderClient (patrón reutilizable).
 */
import { expect } from '@playwright/test';
import { test } from '../../src/fixtures/testFixtures';
import { JSONPlaceholderClient } from '../../src/clients/JSONPlaceholderClient';

test.describe('JSONPlaceholder - POST', () => {
  test('debe crear un post y retornar status 201 con el objeto creado', async ({ request, logEncryptedKey }) => {
    const client = new JSONPlaceholderClient(request);
    const payload = {
      title: 'Test Post from Challenge',
      body: 'Contenido del post de prueba para el challenge de automatización',
      userId: 1,
    };

    const { status, body } = await client.createPost(payload);

    expect(status).toBe(201);
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(payload.title);
    expect(body.body).toBe(payload.body);
    expect(body.userId).toBe(payload.userId);

    console.log(`[Test finalizado] Fecha y hora: ${new Date().toISOString()}`);
  });
});
