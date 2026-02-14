/**
 * Prueba Web - Wikipedia Pokemon
 * Usa POM (WikipediaPokemonPage), TestDataRepository, ImageService.
 */
import { expect } from '@playwright/test';
import { test } from '../../src/fixtures/testFixtures';
import { TestDataRepository } from '../../src/repositories/TestDataRepository';
import { WikipediaPokemonPage } from '../../src/pages/WikipediaPokemonPage';
import { ImageService } from '../../src/services/ImageService';

const testDataRepo = TestDataRepository.getInstance();
const imageService = new ImageService();

test.describe('Prueba Web - Wikipedia Pokemon', () => {
  const testData = testDataRepo.getPokemonTestData();

  for (const row of testData) {
    test(`Wikipedia - ${row.name}: título, artista e imagen`, async ({
      page,
      request,
      logEncryptedKey,
    }) => {
      const wikiPage = new WikipediaPokemonPage(page);

      await wikiPage.goto(row.name);

      const pageTitle = await wikiPage.getPageTitle();
      expect(pageTitle).toContain(row.name);

      const artistCaption = await wikiPage.getArtistCaption();
      console.log('[Artista del dibujo]:', artistCaption);

      const imageUrl = await wikiPage.getImageUrlFromPage();
      const response = await request.get(imageUrl);
      expect(response.ok()).toBeTruthy();

      const ext = imageService.getExtensionFromUrl(imageUrl);
      const savePath = imageService.getSavePath(row.name, ext);

      const buffer = Buffer.from(await response.body());
      imageService.saveImage(buffer, savePath);

      const validation = imageService.validateImage(savePath, ext);
      expect(validation.valid, validation.error).toBeTruthy();

      console.log(`[Test finalizado] Fecha y hora: ${new Date().toISOString()}`);
    });
  }
});
