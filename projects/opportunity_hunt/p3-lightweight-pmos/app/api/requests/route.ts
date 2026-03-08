import { z } from 'zod';
import { db } from '@/src/lib/db';
import { badRequest, created, ok, unauthorized } from '@/src/lib/http';
import { trackEvent } from '@/src/lib/events';
import { requireSession } from '@/src/lib/auth';
import { sortRequestsDefault } from '@/src/lib/requests';

const createSchema = z.object({
  unitId: z.string(),
  tenantId: z.string().optional(),
  title: z.string().min(1),
  description: z.string().min(1),
  issueType: z.enum(['maintenance', 'billing', 'lease', 'other']),
  priority: z.enum(['low', 'medium', 'high']).default('medium'),
  ownerUserId: z.string(),
  dueAt: z.string().datetime().optional()
});

export async function GET(req: Request) {
  const session = await requireSession(req);
  if (!session.ok) return session.response;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status') as 'open' | 'in_progress' | 'waiting' | 'closed' | null;
  const priority = searchParams.get('priority') as 'low' | 'medium' | 'high' | null;
  const owner = searchParams.get('owner');
  const propertyId = searchParams.get('property_id');

  const requests = await db.request.findMany({
    where: {
      ...(status ? { status } : {}),
      ...(priority ? { priority } : {}),
      ...(owner ? { ownerUserId: owner } : {}),
      ...(propertyId ? { unit: { propertyId } } : {})
    },
    include: { unit: true, owner: true },
    orderBy: { updatedAt: 'desc' }
  });

  return ok(sortRequestsDefault(requests));
}

export async function POST(req: Request) {
  const session = await requireSession(req);
  if (!session.ok) return session.response;

  const parsed = createSchema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);

  const data = parsed.data;
  if (data.ownerUserId !== session.userId) {
    return unauthorized('ownerUserId must match the active session');
  }

  const createdRequest = await db.request.create({
    data: {
      ...data,
      dueAt: data.dueAt ? new Date(data.dueAt) : undefined
    }
  });

  await db.requestEvent.create({
    data: {
      requestId: createdRequest.id,
      actorUserId: data.ownerUserId,
      eventType: 'created',
      eventPayloadJson: JSON.stringify({ title: data.title, issueType: data.issueType })
    }
  });

  const userRequestCount = await db.request.count({ where: { ownerUserId: data.ownerUserId } });
  if (userRequestCount === 1) {
    await trackEvent('first_request_created', data.ownerUserId, { requestId: createdRequest.id });
  }

  return created(createdRequest);
}
