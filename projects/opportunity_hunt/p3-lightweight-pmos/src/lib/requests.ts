import type { RequestPriority, RequestStatus, Request as MaintenanceRequest } from '@prisma/client';

const priorityRank: Record<RequestPriority, number> = {
  high: 3,
  medium: 2,
  low: 1
};

const allowedTransitions: Record<RequestStatus, RequestStatus[]> = {
  open: ['in_progress', 'waiting', 'closed'],
  in_progress: ['waiting', 'closed'],
  waiting: ['in_progress', 'closed'],
  closed: []
};

function isOverdue(request: Pick<MaintenanceRequest, 'status' | 'dueAt'>, nowMs: number) {
  return request.status !== 'closed' && !!request.dueAt && request.dueAt.getTime() < nowMs;
}

export function sortRequestsDefault<T extends Pick<MaintenanceRequest, 'status' | 'dueAt' | 'priority' | 'updatedAt'>>(requests: T[]) {
  const nowMs = Date.now();

  return [...requests].sort((a, b) => {
    const overdueDiff = Number(isOverdue(b, nowMs)) - Number(isOverdue(a, nowMs));
    if (overdueDiff !== 0) return overdueDiff;

    const priorityDiff = priorityRank[b.priority] - priorityRank[a.priority];
    if (priorityDiff !== 0) return priorityDiff;

    return b.updatedAt.getTime() - a.updatedAt.getTime();
  });
}

export function isValidStatusTransition(from: RequestStatus, to: RequestStatus) {
  if (from === to) return true;
  return allowedTransitions[from].includes(to);
}
