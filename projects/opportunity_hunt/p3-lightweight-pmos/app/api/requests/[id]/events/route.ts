import { z } from 'zod';
import { db } from '@/src/lib/db';
import { badRequest, created, ok, unauthorized } from '@/src/lib/http';
import { requireSession } from '@/src/lib/auth';

const schema = z.object({
  actorUserId: z.string().optional(),
  eventType: z.enum(['created', 'priority_changed', 'owner_changed', 'status_changed', 'note_added']).default('note_added'),
  payload: z.record(z.any()).default({})
});

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await requireSession(req);
  if (!session.ok) return session.response;

  const { id } = await context.params;
  const request = await db.request.findUnique({ where: { id }, select: { id: true } });
  if (!request) return badRequest('Request not found');

  return ok(await db.requestEvent.findMany({ where: { requestId: id }, orderBy: { createdAt: 'desc' } }));
}

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await requireSession(req);
  if (!session.ok) return session.response;

  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);

  const { id } = await context.params;
  const request = await db.request.findUnique({ where: { id }, select: { id: true } });
  if (!request) return badRequest('Request not found');
  if (parsed.data.actorUserId && parsed.data.actorUserId !== session.userId) {
    return unauthorized('actorUserId must match the active session');
  }

  const row = await db.requestEvent.create({
    data: {
      requestId: id,
      actorUserId: parsed.data.actorUserId ?? session.userId,
      eventType: parsed.data.eventType,
      eventPayloadJson: JSON.stringify(parsed.data.payload)
    }
  });
  return created(row);
}
