/**
 * Configuración centralizada por ambiente.
 * Permite ejecutar la suite contra distintos entornos sin tocar el código
 * de las páginas ni de los steps. Se selecciona con la variable TEST_ENV.
 *
 * Uso:
 *   TEST_ENV=qa npm run test:bdd
 */

export type EnvironmentName = 'qa' | 'staging' | 'prod';

interface EnvironmentConfig {
  baseUrl: string;
  loginPath: string;
  booksPath: string;
  registerPath: string;
}

const environments: Record<EnvironmentName, EnvironmentConfig> = {
  qa: {
    baseUrl: 'https://demoqa.com',
    loginPath: '/login',
    booksPath: '/books',
    registerPath: '/register',
  },
  staging: {
    baseUrl: 'https://demoqa.com',
    loginPath: '/login',
    booksPath: '/books',
    registerPath: '/register',
  },
  prod: {
    baseUrl: 'https://demoqa.com',
    loginPath: '/login',
    booksPath: '/books',
    registerPath: '/register',
  },
};

const envName = (process.env.TEST_ENV as EnvironmentName) || 'qa';

export const env: EnvironmentConfig = environments[envName] ?? environments.qa;
export const currentEnvironmentName = envName;
