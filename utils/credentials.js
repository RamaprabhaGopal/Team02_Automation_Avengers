export function getValidLogin() {
  const username = process.env.LOGIN_USERNAME;
  const password = process.env.LOGIN_PASSWORD;
  const role = process.env.LOGIN_ROLE || 'Admin';

  if (!username || !password) {
    throw new Error('LOGIN_USERNAME and LOGIN_PASSWORD must be set in .env or CI secrets.');
  }
  return { username, password, role };
}
export function getRole() {
  return process.env.LOGIN_ROLE || 'Admin';
}