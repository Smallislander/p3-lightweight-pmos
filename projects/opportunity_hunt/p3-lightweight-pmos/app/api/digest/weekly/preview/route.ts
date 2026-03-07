import { db } from '@/src/lib/db';
import { badRequest, ok } from '@/src/lib/http';
import { trackEvent } from '@/src/lib/events';

function ageBucket(days: number) {
  if (days <= 2) return '0_2_days';
  if (days <= 7) return '3_7_days';
  return '8_plus_days';
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const userId = searchParams.get('user_id');
  if (!userId) return badRequest('user_id is required');

  const unresolved = await db.request.findMany({
    where: { ownerUserId: userId, status: { not: 'closed' } },
    orderBy: { updatedAt: 'desc' }
  });

  const now = Date.now();
  const overdueCount = unresolved.filter((r) => r.dueAt && r.dueAt.getTime() < now).length;
  const aging = unresolved.reduce<Record<string, number>>((acc, r) => {
    const ageDays = Math.floor((now - r.createdAt.getTime()) / (1000 * 60 * 60 * 24));
    const key = ageBucket(ageDays);
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  await trackEvent('weekly_digest_opened', userId, { unresolvedCount: unresolved.length });

  return ok({ unresolvedCount: unresolved.length, overdueCount, agingBucket: aging, requests: unresolved });
}
