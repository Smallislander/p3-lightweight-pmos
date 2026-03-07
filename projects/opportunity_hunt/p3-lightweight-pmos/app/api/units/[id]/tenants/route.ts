import { z } from 'zod';
import { db } from '@/src/lib/db';
import { badRequest, created, ok } from '@/src/lib/http';

const schema = z.object({
  fullName: z.string().min(1),
  email: z.string().email().optional(),
  phone: z.string().optional()
});

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  return ok(await db.tenant.findMany({ where: { unitId: id }, orderBy: { createdAt: 'desc' } }));
}

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);
  const { id } = await context.params;
  return created(await db.tenant.create({ data: { ...parsed.data, unitId: id } }));
}
