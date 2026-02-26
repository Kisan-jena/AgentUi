import type { User } from '../types/user.types';

// ---------------------------------------------------------------------------
// Dummy data — mirrors real api/v1 endpoints
// ---------------------------------------------------------------------------

const DUMMY_USER: User = {
  id: 'user_1',
  name: 'Kisan Jena',
  email: 'kisan@example.com',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=kisan',
};

const delay = (ms = 200) => new Promise<void>((r) => setTimeout(r, ms));

// ---------------------------------------------------------------------------
// GET  /api/v1/user
// ---------------------------------------------------------------------------
export async function getCurrentUser(): Promise<User> {
  await delay();
  return DUMMY_USER;
}

// ---------------------------------------------------------------------------
// POST /api/v1/user/logout
// ---------------------------------------------------------------------------
export async function logout(): Promise<void> {
  await delay(150);
  console.log('[api/v1/user/logout] User logged out');
}
