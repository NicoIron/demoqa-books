import { Page, Locator } from '@playwright/test';

export class ProfilePage {
  readonly page: Page;
  readonly userNameLabel: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.userNameLabel = page.locator('#userName-value');
    this.logoutButton = page.locator('#submit');
  }

  async getDisplayedUsername(): Promise<string> {
    return (await this.userNameLabel.textContent())?.trim() ?? '';
  }
}
