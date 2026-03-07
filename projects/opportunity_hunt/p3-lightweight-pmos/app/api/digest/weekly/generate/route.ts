import { db } from '@/src/lib/db';
import { badRequest, created } from '@/src/lib/http';

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const userId = body.userId as string | undefined;
  if (!userId) return badRequest('userId is required');

  const unresolved = await db.request.findMany({ where: { ownerUserId: userId, status: { not: 'closed' } } });
  const overdueCount = unresolved.filter((r) => r.dueAt && r.dueAt.getTime() < Date.now()).length;

  const snapshot = await db.weeklyDigestSnapshot.create({
    data: {
      userId,
      unresolvedCount: unresolved.length,
      overdueCount,
      agingBucketJson: JSON.stringify({ placeholder: 'MVP scaffold' })
    }
  });

  return created(snapshot);
}
