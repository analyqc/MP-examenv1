/**
 * API Tests - Parte 1: PokeAPI
 * Usa PokeAPIClient y TestDataRepository (patrón reutilizable).
 */
import { expect } from '@playwright/test';
import { test } from '../../src/fixtures/testFixtures';
import { TestDataRepository } from '../../src/repositories/TestDataRepository';
import { PokeAPIClient } from '../../src/clients/PokeAPIClient';
import { VALIDATION } from '../../src/config';

const testDataRepo = TestDataRepository.getInstance();

test.describe('PokeAPI - GET Pokemon', () => {
  const testData = testDataRepo.getPokemonTestData();

  for (const row of testData) {
    test(`GET por id ${row.id} - ${row.name}`, async ({ request, logEncryptedKey }) => {
      const client = new PokeAPIClient(request);
      const { body, responseTimeMs } = await client.getPokemon(row.id);

      expect(body.id).toBe(row.id);
      expect(body.name.toLowerCase()).toBe(row.name.toLowerCase());
      expect(body.abilities).toBeDefined();
      expect(Array.isArray(body.abilities)).toBeTruthy();
      expect(responseTimeMs).toBeLessThan(VALIDATION.MAX_RESPONSE_TIME_MS);

      console.log(`[Test finalizado] Fecha y hora: ${new Date().toISOString()}`);
    });

    test(`GET por nombre ${row.name}`, async ({ request, logEncryptedKey }) => {
      const client = new PokeAPIClient(request);
      const { body, responseTimeMs } = await client.getPokemon(row.name);

      expect(body.id).toBe(row.id);
      expect(body.name.toLowerCase()).toBe(row.name.toLowerCase());
      expect(body.abilities).toBeDefined();
      expect(Array.isArray(body.abilities)).toBeTruthy();
      expect(responseTimeMs).toBeLessThan(VALIDATION.MAX_RESPONSE_TIME_MS);

      console.log(`[Test finalizado] Fecha y hora: ${new Date().toISOString()}`);
    });
  }
});
