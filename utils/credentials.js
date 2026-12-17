import { logger } from './logger.js';

export function getValidLogin() {
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;
  const role = process.env.LOGIN_ROLE || 'Admin';

  if (!username || !password) {
    const missing = [!username && 'LOGIN_USERNAME', !password && 'LOGIN_PASSWORD']
      .filter(Boolean)
      .join(', ');
    logger.error(`Missing credentials in .env or CI secrets: ${missing}`);
    throw new Error('LOGIN_USERNAME and LOGIN_PASSWORD must be set in .env or CI secrets.');
  }

  logger.debug(`Valid login loaded: username="${username}", role="${role}"`);
  return { username, password, role };
}

export function getRole() {
  const role = process.env.LOGIN_ROLE || 'Admin';
  logger.debug(`Using role: ${role}`);
  return role;
}