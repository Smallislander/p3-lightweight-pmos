import { z } from 'zod';
import { db } from '@/src/lib/db';
import { badRequest, created, ok } from '@/src/lib/http';

const schema = z.object({
  actorUserId: z.string().optional(),
  eventType: z.enum(['created', 'priority_changed', 'owner_changed', 'status_changed', 'note_added']).default('note_added'),
  payload: z.record(z.any()).default({})
});

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  return ok(await db.requestEvent.findMany({ where: { requestId: id }, orderBy: { createdAt: 'desc' } }));
}

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);

  const { id } = await context.params;
  const row = await db.requestEvent.create({
    data: {
      requestId: id,
      actorUserId: parsed.data.actorUserId,
      eventType: parsed.data.eventType,
      eventPayloadJson: JSON.stringify(parsed.data.payload)
    }
  });
  return created(row);
}
