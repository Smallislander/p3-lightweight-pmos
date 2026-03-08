import { db } from '@/src/lib/db';
import { badRequest, created, unauthorized } from '@/src/lib/http';
import { requireSession } from '@/src/lib/auth';
import { computeDigestSummary } from '@/src/lib/digest';

export async function POST(req: Request) {
  const session = await requireSession(req);
  if (!session.ok) return session.response;

  const body = await req.json().catch(() => ({}));
  const userId = body.userId as string | undefined;
  if (!userId) return badRequest('userId is required');
  if (userId !== session.userId) return unauthorized('Cannot generate digest for a different user');

  const unresolved = await db.request.findMany({ where: { ownerUserId: userId, status: { not: 'closed' } } });
  const summary = computeDigestSummary(unresolved);

  const snapshot = await db.weeklyDigestSnapshot.create({
    data: {
      userId,
      unresolvedCount: summary.unresolvedCount,
      overdueCount: summary.overdueCount,
      agingBucketJson: JSON.stringify(summary.agingBucket)
    }
  });

  return created(snapshot);
}
