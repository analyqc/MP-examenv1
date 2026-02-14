/**
 * Fixtures personalizados para el challenge.
 * La clave encriptada se loguea ANTES de cada test mediante fixture (no beforeEach).
 * Ver: https://playwright.dev/docs/test-fixtures
 */
import { test as base } from '@playwright/test';
import { encryptWithSHA256, getSecretKey } from '../utils/encryption';

export interface EncryptedKeyFixtures {
  logEncryptedKey: void;
}

/**
 * Fixture que loguea la clave secreta encriptada (SHA256) antes de cada test.
 * La clave en sí nunca se expone - solo su hash.
 */
export const test = base.extend<EncryptedKeyFixtures>({
  logEncryptedKey: [
    async ({}, use) => {
      const secretKey = getSecretKey();
      const encrypted = encryptWithSHA256(secretKey);
      console.log('[Clave encriptada SHA256]:', encrypted);
      await use();
    },
    { auto: true },
  ],
});

export { expect } from '@playwright/test';
