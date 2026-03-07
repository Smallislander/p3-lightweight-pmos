import { z } from 'zod';
import { db } from '@/src/lib/db';
import { badRequest, created, ok } from '@/src/lib/http';

const schema = z.object({ userId: z.string(), name: z.string(), address: z.string() });

export async function GET() {
  return ok(await db.property.findMany({ orderBy: { createdAt: 'desc' } }));
}

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);
  return created(await db.property.create({ data: parsed.data }));
}
