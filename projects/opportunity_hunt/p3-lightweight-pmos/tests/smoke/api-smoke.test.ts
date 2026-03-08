import test, { after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { db } from '@/src/lib/db';

import { POST as signupPost } from '@/app/api/auth/signup/route';
import { POST as loginPost } from '@/app/api/auth/login/route';
import { POST as propertyPost } from '@/app/api/properties/route';
import { POST as unitPost } from '@/app/api/properties/[id]/units/route';
import { POST as tenantPost } from '@/app/api/units/[id]/tenants/route';
import { GET as requestsGet, POST as requestsPost } from '@/app/api/requests/route';
import { GET as requestGet, PATCH as requestPatch } from '@/app/api/requests/[id]/route';
import { GET as requestEventsGet, POST as requestEventsPost } from '@/app/api/requests/[id]/events/route';
import { GET as digestPreviewGet } from '@/app/api/digest/weekly/preview/route';
import { POST as digestGeneratePost } from '@/app/api/digest/weekly/generate/route';
import { POST as trackEventPost } from '@/app/api/events/track/route';

const contextWithId = (id: string) => ({ params: Promise.resolve({ id }) });

async function json(res: Response) {
  return res.json();
}

function authedRequest(url: string, method: string, token: string, body?: unknown) {
  const headers = new Headers({ authorization: `Bearer ${token}` });
  if (body !== undefined) headers.set('content-type', 'application/json');
  return new Request(url, {
    method,
    headers,
    ...(body !== undefined ? { body: JSON.stringify(body) } : {})
  });
}

async function signupAndLogin(
  email: string,
  name: string,
  role: 'owner' | 'assistant'
): Promise<{ id: string; token: string; email: string }> {
  const signupRes = await signupPost(
    new Request('http://local/api/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, name, role })
    })
  );
  assert.equal(signupRes.status, 201);
  const user = await json(signupRes);

  const loginRes = await loginPost(
    new Request('http://local/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email })
    })
  );
  assert.equal(loginRes.status, 200);
  const session = await json(loginRes);

  return { id: user.id, token: session.token, email: user.email };
}

async function resetDb() {
  await db.metricEvent.deleteMany();
  await db.weeklyDigestSnapshot.deleteMany();
  await db.requestEvent.deleteMany();
  await db.request.deleteMany();
  await db.tenant.deleteMany();
  await db.unit.deleteMany();
  await db.property.deleteMany();
  await db.user.deleteMany();
}

beforeEach(async () => {
  await resetDb();
});

after(async () => {
  await resetDb();
  await db.$disconnect();
});

test('request lifecycle + timeline events smoke', async () => {
  const owner = await signupAndLogin('owner+lifecycle@example.com', 'Owner Lifecycle', 'owner');
  const assistant = await signupAndLogin('assistant+lifecycle@example.com', 'Assistant Lifecycle', 'assistant');

  const propertyRes = await propertyPost(
    authedRequest('http://local/api/properties', 'POST', owner.token, {
      userId: owner.id,
      name: 'Lifecycle Property',
      address: '1 Test Way'
    })
  );
  assert.equal(propertyRes.status, 201);
  const property = await json(propertyRes);

  const unitRes = await unitPost(
    authedRequest('http://local/api/properties/id/units', 'POST', owner.token, { unitLabel: 'A1' }),
    contextWithId(property.id)
  );
  assert.equal(unitRes.status, 201);
  const unit = await json(unitRes);

  const tenantRes = await tenantPost(
    authedRequest('http://local/api/units/id/tenants', 'POST', owner.token, {
      fullName: 'Taylor Tenant',
      email: 'tenant@example.com'
    }),
    contextWithId(unit.id)
  );
  assert.equal(tenantRes.status, 201);
  const tenant = await json(tenantRes);

  const createReqRes = await requestsPost(
    authedRequest('http://local/api/requests', 'POST', owner.token, {
      unitId: unit.id,
      tenantId: tenant.id,
      title: 'No hot water',
      description: 'Hot water is intermittent',
      issueType: 'maintenance',
      priority: 'medium',
      ownerUserId: owner.id
    })
  );
  assert.equal(createReqRes.status, 201);
  const createdReq = await json(createReqRes);

  const patchRes = await requestPatch(
    authedRequest('http://local/api/requests/id', 'PATCH', owner.token, {
      priority: 'high',
      ownerUserId: assistant.id,
      status: 'in_progress',
      actorUserId: owner.id
    }),
    contextWithId(createdReq.id)
  );
  assert.equal(patchRes.status, 200);

  const noteRes = await requestEventsPost(
    authedRequest('http://local/api/requests/id/events', 'POST', assistant.token, {
      actorUserId: assistant.id,
      eventType: 'note_added',
      payload: { note: 'Vendor scheduled' }
    }),
    contextWithId(createdReq.id)
  );
  assert.equal(noteRes.status, 201);

  const closedRes = await requestPatch(
    authedRequest('http://local/api/requests/id', 'PATCH', assistant.token, {
      status: 'closed',
      actorUserId: assistant.id
    }),
    contextWithId(createdReq.id)
  );
  assert.equal(closedRes.status, 200);

  const requestDetailsRes = await requestGet(
    authedRequest('http://local/api/requests/id', 'GET', assistant.token),
    contextWithId(createdReq.id)
  );
  assert.equal(requestDetailsRes.status, 200);
  const requestDetails = await json(requestDetailsRes);
  assert.equal(requestDetails.status, 'closed');
  assert.equal(requestDetails.priority, 'high');
  assert.equal(requestDetails.ownerUserId, assistant.id);
  assert.ok(requestDetails.closedAt);

  const timelineRes = await requestEventsGet(
    authedRequest('http://local/api/requests/id/events', 'GET', assistant.token),
    contextWithId(createdReq.id)
  );
  assert.equal(timelineRes.status, 200);
  const timeline = await json(timelineRes);
  const eventTypes = timeline.map((e: { eventType: string }) => e.eventType);
  assert.ok(eventTypes.includes('created'));
  assert.ok(eventTypes.includes('priority_changed'));
  assert.ok(eventTypes.includes('owner_changed'));
  assert.ok(eventTypes.includes('status_changed'));
  assert.ok(eventTypes.includes('note_added'));

  const reqListRes = await requestsGet(
    authedRequest(`http://local/api/requests?owner=${assistant.id}`, 'GET', assistant.token)
  );
  assert.equal(reqListRes.status, 200);
  const reqList = await json(reqListRes);
  assert.equal(reqList.length, 1);
  assert.equal(reqList[0].id, createdReq.id);

  const ownerMetrics = await db.metricEvent.findMany({ where: { userId: owner.id }, orderBy: { createdAt: 'asc' } });
  const allMetrics = await db.metricEvent.findMany({ orderBy: { createdAt: 'asc' } });
  assert.ok(ownerMetrics.some((m) => m.eventName === 'signup_started'));
  assert.ok(ownerMetrics.some((m) => m.eventName === 'first_request_created'));
  assert.ok(allMetrics.some((m) => m.eventName === 'first_request_closed'));
});

test('request ordering + digest preview/generate parity + instrumentation smoke', async () => {
  const owner = await signupAndLogin('owner+digest@example.com', 'Owner Digest', 'owner');

  const property = await json(
    await propertyPost(
      authedRequest('http://local/api/properties', 'POST', owner.token, {
        userId: owner.id,
        name: 'Digest Property',
        address: '42 Forecast Dr'
      })
    )
  );

  const unit = await json(
    await unitPost(
      authedRequest('http://local/api/properties/id/units', 'POST', owner.token, { unitLabel: '2B' }),
      contextWithId(property.id)
    )
  );

  const tenant = await json(
    await tenantPost(
      authedRequest('http://local/api/units/id/tenants', 'POST', owner.token, { fullName: 'Digest Tenant' }),
      contextWithId(unit.id)
    )
  );

  const overdueDueAt = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();
  const futureDueAt = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString();

  const nonOverdueHigh = await json(
    await requestsPost(
      authedRequest('http://local/api/requests', 'POST', owner.token, {
        unitId: unit.id,
        tenantId: tenant.id,
        title: 'Future high priority',
        description: 'This should sort below overdue requests',
        issueType: 'maintenance',
        priority: 'high',
        ownerUserId: owner.id,
        dueAt: futureDueAt
      })
    )
  );

  const overdueLow = await json(
    await requestsPost(
      authedRequest('http://local/api/requests', 'POST', owner.token, {
        unitId: unit.id,
        tenantId: tenant.id,
        title: 'Overdue low priority',
        description: 'This should sort below overdue high priority',
        issueType: 'billing',
        priority: 'low',
        ownerUserId: owner.id,
        dueAt: overdueDueAt
      })
    )
  );

  const overdueHigh = await json(
    await requestsPost(
      authedRequest('http://local/api/requests', 'POST', owner.token, {
        unitId: unit.id,
        tenantId: tenant.id,
        title: 'Overdue high priority',
        description: 'This should be first in default list ordering',
        issueType: 'lease',
        priority: 'high',
        ownerUserId: owner.id,
        dueAt: overdueDueAt
      })
    )
  );

  const listRes = await requestsGet(authedRequest('http://local/api/requests', 'GET', owner.token));
  assert.equal(listRes.status, 200);
  const sortedRequests = await json(listRes);
  assert.equal(sortedRequests[0].id, overdueHigh.id);
  assert.equal(sortedRequests[1].id, overdueLow.id);
  assert.equal(sortedRequests[2].id, nonOverdueHigh.id);

  await requestPatch(
    authedRequest('http://local/api/requests/id', 'PATCH', owner.token, {
      status: 'closed',
      actorUserId: owner.id
    }),
    contextWithId(overdueLow.id)
  );

  const previewRes = await digestPreviewGet(
    authedRequest(`http://local/api/digest/weekly/preview?user_id=${owner.id}`, 'GET', owner.token)
  );
  assert.equal(previewRes.status, 200);
  const preview = await json(previewRes);
  assert.equal(preview.unresolvedCount, 2);
  assert.equal(preview.overdueCount, 1);
  assert.deepEqual(Object.keys(preview.agingBucket).sort(), ['0_2_days', '3_7_days', '8_plus_days']);

  const generateRes = await digestGeneratePost(
    authedRequest('http://local/api/digest/weekly/generate', 'POST', owner.token, { userId: owner.id })
  );
  assert.equal(generateRes.status, 201);
  const snapshot = await json(generateRes);
  assert.equal(snapshot.userId, owner.id);
  assert.equal(snapshot.unresolvedCount, 2);
  assert.equal(snapshot.overdueCount, 1);
  assert.deepEqual(JSON.parse(snapshot.agingBucketJson), preview.agingBucket);

  const customTrackRes = await trackEventPost(
    authedRequest('http://local/api/events/track', 'POST', owner.token, {
      eventName: 'return_session_week1',
      userId: owner.id,
      payload: { source: 'smoke-test' }
    })
  );
  assert.equal(customTrackRes.status, 201);

  const metrics = await db.metricEvent.findMany({ where: { userId: owner.id } });
  const metricNames = metrics.map((m) => m.eventName);
  assert.ok(metricNames.includes('signup_started'));
  assert.ok(metricNames.includes('first_request_created'));
  assert.ok(metricNames.includes('first_request_closed'));
  assert.ok(metricNames.includes('weekly_digest_opened'));
  assert.ok(metricNames.includes('return_session_week1'));
});

test('negative-path smoke: invalid payloads, unknown request IDs, bad transitions, and auth guard', async () => {
  const owner = await signupAndLogin('owner+negative@example.com', 'Owner Negative', 'owner');
  const assistant = await signupAndLogin('assistant+negative@example.com', 'Assistant Negative', 'assistant');

  const unauthenticatedListRes = await requestsGet(new Request('http://local/api/requests', { method: 'GET' }));
  assert.equal(unauthenticatedListRes.status, 401);

  const property = await json(
    await propertyPost(
      authedRequest('http://local/api/properties', 'POST', owner.token, {
        userId: owner.id,
        name: 'Negative Property',
        address: '9 Edge Case Ln'
      })
    )
  );

  const unit = await json(
    await unitPost(
      authedRequest('http://local/api/properties/id/units', 'POST', owner.token, { unitLabel: 'N1' }),
      contextWithId(property.id)
    )
  );

  const invalidCreateRes = await requestsPost(
    authedRequest('http://local/api/requests', 'POST', owner.token, {
      unitId: unit.id,
      description: 'Missing title should fail',
      issueType: 'maintenance',
      ownerUserId: owner.id
    })
  );
  assert.equal(invalidCreateRes.status, 400);

  const spoofedOwnerCreateRes = await requestsPost(
    authedRequest('http://local/api/requests', 'POST', owner.token, {
      unitId: unit.id,
      title: 'Spoofed owner should fail',
      description: 'Attempt to create request for another user',
      issueType: 'maintenance',
      priority: 'medium',
      ownerUserId: assistant.id
    })
  );
  assert.equal(spoofedOwnerCreateRes.status, 401);

  const knownReq = await json(
    await requestsPost(
      authedRequest('http://local/api/requests', 'POST', owner.token, {
        unitId: unit.id,
        title: 'Known request for negative paths',
        description: 'Used to validate transitions',
        issueType: 'other',
        priority: 'medium',
        ownerUserId: owner.id
      })
    )
  );

  const unknownRequestId = 'req_unknown_123';

  const unknownGetRes = await requestGet(
    authedRequest('http://local/api/requests/id', 'GET', owner.token),
    contextWithId(unknownRequestId)
  );
  assert.equal(unknownGetRes.status, 400);

  const unknownEventPostRes = await requestEventsPost(
    authedRequest('http://local/api/requests/id/events', 'POST', owner.token, {
      eventType: 'note_added',
      payload: { note: 'Should fail because request does not exist' }
    }),
    contextWithId(unknownRequestId)
  );
  assert.equal(unknownEventPostRes.status, 400);

  const closeRes = await requestPatch(
    authedRequest('http://local/api/requests/id', 'PATCH', owner.token, {
      status: 'closed',
      actorUserId: owner.id
    }),
    contextWithId(knownReq.id)
  );
  assert.equal(closeRes.status, 200);

  const invalidTransitionRes = await requestPatch(
    authedRequest('http://local/api/requests/id', 'PATCH', owner.token, {
      status: 'in_progress',
      actorUserId: owner.id
    }),
    contextWithId(knownReq.id)
  );
  assert.equal(invalidTransitionRes.status, 400);
});
