import { z } from 'zod';
import { db } from '@/src/lib/db';
import { badRequest, ok } from '@/src/lib/http';

const schema = z.object({ email: z.string().email() });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);

  const user = await db.user.findUnique({ where: { email: parsed.data.email } });
  if (!user) return badRequest('User not found');

  return ok({ user, token: `dev-session-${user.id}` });
}
