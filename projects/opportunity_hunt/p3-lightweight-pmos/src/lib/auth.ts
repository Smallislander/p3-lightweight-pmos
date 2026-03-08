import { db } from '@/src/lib/db';
import { unauthorized } from '@/src/lib/http';

const DEV_SESSION_PREFIX = 'dev-session-';

export async function requireSession(req: Request): Promise<{ ok: true; userId: string } | { ok: false; response: Response }> {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return { ok: false, response: unauthorized('Missing bearer token') };
  }

  const token = authHeader.slice('Bearer '.length).trim();
  if (!token.startsWith(DEV_SESSION_PREFIX)) {
    return { ok: false, response: unauthorized('Invalid session token') };
  }

  const userId = token.slice(DEV_SESSION_PREFIX.length);
  if (!userId) {
    return { ok: false, response: unauthorized('Invalid session token') };
  }

  const user = await db.user.findUnique({ where: { id: userId }, select: { id: true } });
  if (!user) {
    return { ok: false, response: unauthorized('Session user not found') };
  }

  return { ok: true, userId };
}
