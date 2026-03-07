import { z } from 'zod';
import { db } from '@/src/lib/db';
import { badRequest, created, ok } from '@/src/lib/http';

const schema = z.object({ unitLabel: z.string().min(1) });

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  return ok(await db.unit.findMany({ where: { propertyId: id }, orderBy: { createdAt: 'desc' } }));
}

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);
  const { id } = await context.params;
  return created(await db.unit.create({ data: { propertyId: id, unitLabel: parsed.data.unitLabel } }));
}
