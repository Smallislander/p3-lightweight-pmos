import { z } from 'zod';
import { db } from '@/src/lib/db';
import { badRequest, created, ok, unauthorized } from '@/src/lib/http';
import { requireSession } from '@/src/lib/auth';

const schema = z.object({ userId: z.string(), name: z.string(), address: z.string() });

export async function GET(req: Request) {
  const session = await requireSession(req);
  if (!session.ok) return session.response;

  return ok(await db.property.findMany({ orderBy: { createdAt: 'desc' } }));
}

export async function POST(req: Request) {
  const session = await requireSession(req);
  if (!session.ok) return session.response;

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);
  if (parsed.data.userId !== session.userId) return unauthorized('Cannot create property for a different user');

  return created(await db.property.create({ data: parsed.data }));
}
