import { db } from './db';

export async function trackEvent(eventName: string, userId?: string, payload: Record<string, unknown> = {}) {
  await db.metricEvent.create({
    data: {
      userId,
      eventName,
      payloadJson: JSON.stringify(payload)
    }
  });
}
