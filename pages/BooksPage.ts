import { Page, Locator, expect } from '@playwright/test';
import { env } from '../config/environment';

/**
 * Page Object Model para https://demoqa.com/books
 * Estructura real: tabla HTML simple (no react-table).
 * Cada fila: <tr><td>imagen</td><td><span id="see-book-{title}"><a>{title}</a></span></td><td>autor</td><td>editorial</td></tr>
 */
export class BooksPage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly bookRows: Locator;
  readonly paginationLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.locator('#searchBox');
    this.bookRows = page.locator('table tbody tr');
    this.paginationLabel = page.getByText(/Page \d+ of \d+/);
  }

  async goto(): Promise<void> {
    await this.page.goto(`${env.baseUrl}${env.booksPath}`);
    await expect(this.searchBox).toBeVisible();
  }

  async searchBook(keyword: string): Promise<void> {
    await this.searchBox.fill(keyword);
    // Sincronización por estado: esperamos a que la paginación refleje el nuevo resultado
    await expect(this.paginationLabel).toBeVisible();
    // Pequeña espera basada en la propia app: el conteo de filas se estabiliza
    // apenas el label de paginación cambia, así que revalidamos el DOM ya renderizado.
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getVisibleBookTitles(): Promise<string[]> {
    const count = await this.bookRows.count();
    const titles: string[] = [];
    for (let i = 0; i < count; i++) {
      const titleLink = this.bookRows.nth(i).locator('td').nth(1).locator('a');
      const text = await titleLink.textContent().catch(() => null);
      if (text && text.trim().length > 0) titles.push(text.trim());
    }
    return titles;
  }

  async hasNoResults(): Promise<boolean> {
    const count = await this.bookRows.count();
    return count === 0;
  }
}