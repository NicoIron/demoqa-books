import { Page, Locator, expect } from '@playwright/test';
import { env } from '../config/environment';

export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.usernameInput = page.locator('#userName');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('#login');
    this.errorMessage = page.locator('#output p, #name');
  }

  async goto(): Promise<void> {
    await this.page.goto(`${env.baseUrl}${env.loginPath}`);
    await expect(this.usernameInput).toBeVisible();
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.click();
    await this.usernameInput.pressSequentially(username, { delay: 30 });
    await expect(this.usernameInput).toHaveValue(username);

    await this.passwordInput.click();
    await this.passwordInput.pressSequentially(password, { delay: 30 });
    await expect(this.passwordInput).toHaveValue(password);

    await this.loginButton.click();
  }

  async waitForLoginResult(): Promise<void> {
    await Promise.race([
      this.page.waitForURL(/\/profile/, { timeout: 15_000 }).catch(() => null),
      this.errorMessage.waitFor({ state: 'visible', timeout: 15_000 }).catch(() => null),
    ]);
  }

  async isLoginSuccessful(): Promise<boolean> {
    return this.page.url().includes('/profile');
  }

  async getErrorMessageText(): Promise<string> {
    return (await this.errorMessage.first().textContent())?.trim() ?? '';
  }
}