import { createHash, timingSafeEqual } from 'node:crypto';

const sha = (s) => createHash('sha256').update(String(s)).digest();

// Admin check for reading/updating/deleting leads.
// Returns 'ok' | 'denied' | 'disabled' (when ADMIN_PASSWORD is not configured).
export function checkAdmin(request) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return 'disabled';
  const given = request.headers.get('x-admin-password') ?? '';
  return timingSafeEqual(sha(given), sha(expected)) ? 'ok' : 'denied';
}

export function adminError(state) {
  if (state === 'disabled') {
    return Response.json({ error: 'ადმინისტრატორის პაროლი არ არის გამართული (ADMIN_PASSWORD).' }, { status: 503 });
  }
  return Response.json({ error: 'არასწორი პაროლი' }, { status: 401 });
}
