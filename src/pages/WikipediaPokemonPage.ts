/**
 * Page Object Model: página de Pokémon en Wikipedia.
 * Extiende BasePage para reutilizar funcionalidad común.
 * https://en.wikipedia.org/wiki/{pokemonName}
 */
import type { Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { WEB } from '../config';

export class WikipediaPokemonPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async goto(pokemonName: string): Promise<void> {
    const url = `${WEB.WIKIPEDIA_BASE}/${encodeURIComponent(pokemonName)}`;
    await this.navigate(url);
    await this.waitForPageLoad();
  }

  async getPageTitle(): Promise<string> {
    return this.getTitle();
  }

  /**
   * Obtiene el texto del artista/dibujante desde el infobox.
   * Ej: "Pikachu artwork by Ken Sugimori"
   */
  async getArtistCaption(): Promise<string> {
    const caption = this.page.locator('.infobox-caption, .infobox-image .infobox-caption').first();
    return (await caption.textContent()) ?? '';
  }

  /**
   * Obtiene la URL de la imagen interactuando con elementos web (locators sobre el img del infobox).
   * Cumple: "La descarga debe ser interactuando con los elementos web, no hardcodear la URL".
   * La URL se obtiene dinámicamente del atributo src del elemento img localizado en la página.
   */
  async getImageUrlFromPage(): Promise<string> {
    const imageLocator = this.page.locator(
      'table.infobox img, .infobox-image img, .mw-parser-output .infobox img'
    ).first();
    await imageLocator.waitFor({ state: 'visible', timeout: 10000 });

    let src = await imageLocator.getAttribute('src') ?? await imageLocator.getAttribute('data-src');
    if (!src) {
      throw new Error('No se encontró la URL de la imagen en la página');
    }

    if (src.startsWith('//')) return `https:${src}`;
    if (src.startsWith('/')) return `https://en.wikipedia.org${src}`;
    return src;
  }

}
