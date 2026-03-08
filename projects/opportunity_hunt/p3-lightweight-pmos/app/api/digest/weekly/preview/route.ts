import { db } from '@/src/lib/db';
import { badRequest, ok, unauthorized } from '@/src/lib/http';
import { trackEvent } from '@/src/lib/events';
import { requireSession } from '@/src/lib/auth';
import { computeDigestSummary } from '@/src/lib/digest';

export async function GET(req: Request) {
  const session = await requireSession(req);
  if (!session.ok) return session.response;

  const { searchParams } = new URL(req.url);
  const userId = searchParams.get('user_id');
  if (!userId) return badRequest('user_id is required');
  if (userId !== session.userId) return unauthorized('Cannot preview digest for a different user');

  const unresolved = await db.request.findMany({
    where: { ownerUserId: userId, status: { not: 'closed' } },
    orderBy: { updatedAt: 'desc' }
  });

  const summary = computeDigestSummary(unresolved);

  await trackEvent('weekly_digest_opened', userId, { unresolvedCount: unresolved.length });

  return ok({ ...summary, requests: unresolved });
}
