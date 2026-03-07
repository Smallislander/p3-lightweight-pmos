import { z } from 'zod';
import { db } from '@/src/lib/db';
import { badRequest, created } from '@/src/lib/http';
import { trackEvent } from '@/src/lib/events';

const schema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  role: z.enum(['owner', 'assistant']).default('owner')
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json());
  if (!parsed.success) return badRequest(parsed.error.message);

  const user = await db.user.create({ data: parsed.data });
  await trackEvent('signup_started', user.id, { email: user.email });
  return created(user);
}
