import type { Request as MaintenanceRequest } from '@prisma/client';

export type AgingBucket = {
  '0_2_days': number;
  '3_7_days': number;
  '8_plus_days': number;
};

export function defaultAgingBucket(): AgingBucket {
  return {
    '0_2_days': 0,
    '3_7_days': 0,
    '8_plus_days': 0
  };
}

function ageBucket(days: number): keyof AgingBucket {
  if (days <= 2) return '0_2_days';
  if (days <= 7) return '3_7_days';
  return '8_plus_days';
}

export function computeDigestSummary(unresolved: MaintenanceRequest[], nowMs = Date.now()) {
  const agingBucket = defaultAgingBucket();
  let overdueCount = 0;

  for (const request of unresolved) {
    if (request.dueAt && request.dueAt.getTime() < nowMs) overdueCount += 1;
    const ageDays = Math.floor((nowMs - request.createdAt.getTime()) / (1000 * 60 * 60 * 24));
    agingBucket[ageBucket(ageDays)] += 1;
  }

  return {
    unresolvedCount: unresolved.length,
    overdueCount,
    agingBucket
  };
}
