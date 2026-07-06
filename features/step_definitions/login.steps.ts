import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProfilePage } from '../../pages/ProfilePage';
import users from '../../test-data/users.json';

const { Given, When, Then } = createBdd();

Given('que el usuario navega a la página de login', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();
});

When('el usuario ingresa un nombre de usuario y contraseña válidos', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(users.validUser.username, users.validUser.password);
});

When('el usuario ingresa credenciales inválidas', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.login(users.invalidUser.username, users.invalidUser.password);
});

When('hace clic en el botón de iniciar sesión', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.waitForLoginResult();
});

Then('el usuario debe ser redirigido a su página de perfil', async ({ page }) => {
  const loginPage = new LoginPage(page);
  expect(await loginPage.isLoginSuccessful()).toBeTruthy();
});

Then('el nombre de usuario mostrado debe coincidir con el ingresado', async ({ page }) => {
  const profilePage = new ProfilePage(page);
  const displayedName = await profilePage.getDisplayedUsername();
  expect(displayedName).toContain(users.validUser.username);
});

Then('el sistema debe mostrar un mensaje de error de credenciales inválidas', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const errorText = await loginPage.getErrorMessageText();
  expect(errorText.toLowerCase()).toContain('invalid');
});

Then('el usuario debe permanecer en la página de login', async ({ page }) => {
  expect(page.url()).toContain('/login');
});
