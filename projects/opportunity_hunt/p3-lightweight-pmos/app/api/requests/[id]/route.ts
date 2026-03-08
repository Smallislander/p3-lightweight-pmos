import { z } from 'zod';
import { db } from '@/src/lib/db';
import { badRequest, ok, unauthorized } from '@/src/lib/http';
import { trackEvent } from '@/src/lib/events';
import { requireSession } from '@/src/lib/auth';
import { isValidStatusTransition } from '@/src/lib/requests';

const patchSchema = z.object({
  priority: z.enum(['low', 'medium', 'high']).optional(),
  ownerUserId: z.string().optional(),
  status: z.enum(['open', 'in_progress', 'waiting', 'closed']).optional(),
  dueAt: z.string().datetime().nullable().optional(),
  actorUserId: z.string().optional()
});

export async function GET(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await requireSession(req);
  if (!session.ok) return session.response;

  const { id } = await context.params;
  const row = await db.request.findUnique({ where: { id }, include: { unit: true, tenant: true, owner: true } });
  if (!row) return badRequest('Request not found');
  return ok(row);
}

export async function PATCH(req: Request, context: { params: Promise<{ id: string }> }) {
  const session = await requireSession(req);
  if (!session.ok) return session.response;

  const parsed = patchSchema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);
  const { id } = await context.params;

  const existing = await db.request.findUnique({ where: { id } });
  if (!existing) return badRequest('Request not found');

  const data = parsed.data;
  if (data.actorUserId && data.actorUserId !== session.userId) {
    return unauthorized('actorUserId must match the active session');
  }
  if (data.status && !isValidStatusTransition(existing.status, data.status)) {
    return badRequest(`Invalid status transition: ${existing.status} -> ${data.status}`);
  }

  const updated = await db.request.update({
    where: { id },
    data: {
      ...(data.priority ? { priority: data.priority } : {}),
      ...(data.ownerUserId ? { ownerUserId: data.ownerUserId } : {}),
      ...(data.status ? { status: data.status } : {}),
      ...(data.dueAt !== undefined ? { dueAt: data.dueAt ? new Date(data.dueAt) : null } : {}),
      ...(data.status === 'closed' && existing.status !== 'closed' ? { closedAt: new Date() } : {})
    }
  });

  const actor = data.actorUserId ?? session.userId;

  if (data.priority && data.priority !== existing.priority) {
    await db.requestEvent.create({ data: { requestId: id, actorUserId: actor, eventType: 'priority_changed', eventPayloadJson: JSON.stringify({ from: existing.priority, to: data.priority }) } });
  }
  if (data.ownerUserId && data.ownerUserId !== existing.ownerUserId) {
    await db.requestEvent.create({ data: { requestId: id, actorUserId: actor, eventType: 'owner_changed', eventPayloadJson: JSON.stringify({ from: existing.ownerUserId, to: data.ownerUserId }) } });
  }
  if (data.status && data.status !== existing.status) {
    await db.requestEvent.create({ data: { requestId: id, actorUserId: actor, eventType: 'status_changed', eventPayloadJson: JSON.stringify({ from: existing.status, to: data.status }) } });
    if (data.status === 'closed') {
      const closedCount = await db.request.count({ where: { ownerUserId: updated.ownerUserId, status: 'closed' } });
      if (closedCount === 1) {
        await trackEvent('first_request_closed', updated.ownerUserId, { requestId: id });
      }
    }
  }

  return ok(updated);
}
