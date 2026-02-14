/**
 * BasePage: clase base del patrón Page Object Model.
 * Contiene funcionalidad común para todas las páginas web.
 * Facilita extensión y reutilización.
 */
import type { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  /**
   * Obtiene el título actual de la página.
   */
  async getTitle(): Promise<string> {
    return this.page.title();
  }

  /**
   * Navega a una URL.
   */
  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Espera a que la página esté lista.
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded');
  }
}
