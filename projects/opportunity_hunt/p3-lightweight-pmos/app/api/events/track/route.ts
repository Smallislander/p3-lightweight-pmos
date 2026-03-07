import { z } from 'zod';
import { trackEvent } from '@/src/lib/events';
import { badRequest, created } from '@/src/lib/http';

const schema = z.object({
  eventName: z.enum([
    'signup_started',
    'first_request_created',
    'first_request_closed',
    'weekly_digest_opened',
    'return_session_week1',
    'return_session_week2'
  ]),
  userId: z.string().optional(),
  payload: z.record(z.any()).optional()
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);
  await trackEvent(parsed.data.eventName, parsed.data.userId, parsed.data.payload ?? {});
  return created({ ok: true });
}
