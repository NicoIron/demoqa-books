import { createBdd } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { BooksPage } from '../../pages/BooksPage';
import users from '../../test-data/users.json';

const { Given, When, Then } = createBdd();

Given('que el usuario navega a la página de libros', async ({ page }) => {
  const booksPage = new BooksPage(page);
  await booksPage.goto();
});

When('el usuario busca el libro con la palabra clave {string}', async ({ page }, keyword: string) => {
  const booksPage = new BooksPage(page);
  await booksPage.searchBook(keyword);
});

When('el usuario busca el libro con una palabra clave inexistente', async ({ page }) => {
  const booksPage = new BooksPage(page);
  await booksPage.searchBook(users.searchKeywords.nonExisting);
});

Then('debe mostrarse al menos un resultado en la tabla de libros', async ({ page }) => {
  const booksPage = new BooksPage(page);
  const titles = await booksPage.getVisibleBookTitles();
  expect(titles.length).toBeGreaterThan(0);
});

Then('el resultado mostrado debe contener la palabra clave buscada', async ({ page }) => {
  const booksPage = new BooksPage(page);
  const titles = await booksPage.getVisibleBookTitles();
  const keyword = users.searchKeywords.existing.toLowerCase();
  expect(titles.some((t) => t.toLowerCase().includes(keyword))).toBeTruthy();
});

Then('la tabla de libros debe mostrar un estado vacío', async ({ page }) => {
  const booksPage = new BooksPage(page);
  expect(await booksPage.hasNoResults()).toBeTruthy();
});

Then('no deben listarse resultados de libros', async ({ page }) => {
  const booksPage = new BooksPage(page);
  const titles = await booksPage.getVisibleBookTitles();
  expect(titles.length).toBe(0);
});
