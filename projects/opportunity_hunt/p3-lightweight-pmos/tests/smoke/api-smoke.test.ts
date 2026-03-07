import test, { beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { db } from '@/src/lib/db';

import { POST as signupPost } from '@/app/api/auth/signup/route';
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
  const ownerRes = await signupPost(new Request('http://local/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email: 'owner+lifecycle@example.com', name: 'Owner Lifecycle', role: 'owner' })
  }));
  assert.equal(ownerRes.status, 201);
  const owner = await json(ownerRes);

  const assistantRes = await signupPost(new Request('http://local/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email: 'assistant+lifecycle@example.com', name: 'Assistant Lifecycle', role: 'assistant' })
  }));
  const assistant = await json(assistantRes);

  const propertyRes = await propertyPost(new Request('http://local/api/properties', {
    method: 'POST',
    body: JSON.stringify({ userId: owner.id, name: 'Lifecycle Property', address: '1 Test Way' })
  }));
  const property = await json(propertyRes);

  const unitRes = await unitPost(
    new Request('http://local/api/properties/id/units', {
      method: 'POST',
      body: JSON.stringify({ unitLabel: 'A1' })
    }),
    contextWithId(property.id)
  );
  const unit = await json(unitRes);

  const tenantRes = await tenantPost(
    new Request('http://local/api/units/id/tenants', {
      method: 'POST',
      body: JSON.stringify({ fullName: 'Taylor Tenant', email: 'tenant@example.com' })
    }),
    contextWithId(unit.id)
  );
  const tenant = await json(tenantRes);

  const createReqRes = await requestsPost(new Request('http://local/api/requests', {
    method: 'POST',
    body: JSON.stringify({
      unitId: unit.id,
      tenantId: tenant.id,
      title: 'No hot water',
      description: 'Hot water is intermittent',
      issueType: 'maintenance',
      priority: 'medium',
      ownerUserId: owner.id
    })
  }));
  assert.equal(createReqRes.status, 201);
  const createdReq = await json(createReqRes);

  const patchRes = await requestPatch(
    new Request('http://local/api/requests/id', {
      method: 'PATCH',
      body: JSON.stringify({
        priority: 'high',
        ownerUserId: assistant.id,
        status: 'in_progress',
        actorUserId: owner.id
      })
    }),
    contextWithId(createdReq.id)
  );
  assert.equal(patchRes.status, 200);

  const noteRes = await requestEventsPost(
    new Request('http://local/api/requests/id/events', {
      method: 'POST',
      body: JSON.stringify({ actorUserId: assistant.id, eventType: 'note_added', payload: { note: 'Vendor scheduled' } })
    }),
    contextWithId(createdReq.id)
  );
  assert.equal(noteRes.status, 201);

  const closedRes = await requestPatch(
    new Request('http://local/api/requests/id', {
      method: 'PATCH',
      body: JSON.stringify({ status: 'closed', actorUserId: assistant.id })
    }),
    contextWithId(createdReq.id)
  );
  assert.equal(closedRes.status, 200);

  const requestDetailsRes = await requestGet(new Request('http://local/api/requests/id', { method: 'GET' }), contextWithId(createdReq.id));
  const requestDetails = await json(requestDetailsRes);
  assert.equal(requestDetails.status, 'closed');
  assert.equal(requestDetails.priority, 'high');
  assert.equal(requestDetails.ownerUserId, assistant.id);
  assert.ok(requestDetails.closedAt);

  const timelineRes = await requestEventsGet(new Request('http://local/api/requests/id/events', { method: 'GET' }), contextWithId(createdReq.id));
  const timeline = await json(timelineRes);
  const eventTypes = timeline.map((e: { eventType: string }) => e.eventType);
  assert.ok(eventTypes.includes('created'));
  assert.ok(eventTypes.includes('priority_changed'));
  assert.ok(eventTypes.includes('owner_changed'));
  assert.ok(eventTypes.includes('status_changed'));
  assert.ok(eventTypes.includes('note_added'));

  const reqListRes = await requestsGet(new Request(`http://local/api/requests?owner=${assistant.id}`, { method: 'GET' }));
  const reqList = await json(reqListRes);
  assert.equal(reqList.length, 1);
  assert.equal(reqList[0].id, createdReq.id);

  const ownerMetrics = await db.metricEvent.findMany({ where: { userId: owner.id }, orderBy: { createdAt: 'asc' } });
  const allMetrics = await db.metricEvent.findMany({ orderBy: { createdAt: 'asc' } });
  assert.ok(ownerMetrics.some((m) => m.eventName === 'signup_started'));
  assert.ok(ownerMetrics.some((m) => m.eventName === 'first_request_created'));
  assert.ok(allMetrics.some((m) => m.eventName === 'first_request_closed'));
});

test('weekly digest preview + generate + instrumentation smoke', async () => {
  const ownerRes = await signupPost(new Request('http://local/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ email: 'owner+digest@example.com', name: 'Owner Digest', role: 'owner' })
  }));
  const owner = await json(ownerRes);

  const property = await json(
    await propertyPost(new Request('http://local/api/properties', {
      method: 'POST',
      body: JSON.stringify({ userId: owner.id, name: 'Digest Property', address: '42 Forecast Dr' })
    }))
  );

  const unit = await json(
    await unitPost(
      new Request('http://local/api/properties/id/units', { method: 'POST', body: JSON.stringify({ unitLabel: '2B' }) }),
      contextWithId(property.id)
    )
  );

  const tenant = await json(
    await tenantPost(
      new Request('http://local/api/units/id/tenants', { method: 'POST', body: JSON.stringify({ fullName: 'Digest Tenant' }) }),
      contextWithId(unit.id)
    )
  );

  const overdueDueAt = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();
  const futureDueAt = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString();

  const openReq = await json(await requestsPost(new Request('http://local/api/requests', {
    method: 'POST',
    body: JSON.stringify({
      unitId: unit.id,
      tenantId: tenant.id,
      title: 'Roof leak',
      description: 'Water stain near bedroom',
      issueType: 'maintenance',
      priority: 'high',
      ownerUserId: owner.id,
      dueAt: overdueDueAt
    })
  })));

  const waitingReq = await json(await requestsPost(new Request('http://local/api/requests', {
    method: 'POST',
    body: JSON.stringify({
      unitId: unit.id,
      tenantId: tenant.id,
      title: 'Lease addendum question',
      description: 'Need clarification on clause',
      issueType: 'lease',
      priority: 'medium',
      ownerUserId: owner.id,
      dueAt: futureDueAt
    })
  })));

  await requestPatch(
    new Request('http://local/api/requests/id', { method: 'PATCH', body: JSON.stringify({ status: 'waiting', actorUserId: owner.id }) }),
    contextWithId(waitingReq.id)
  );

  await requestPatch(
    new Request('http://local/api/requests/id', { method: 'PATCH', body: JSON.stringify({ status: 'closed', actorUserId: owner.id }) }),
    contextWithId(openReq.id)
  );

  const unresolvedReq = await json(await requestsPost(new Request('http://local/api/requests', {
    method: 'POST',
    body: JSON.stringify({
      unitId: unit.id,
      tenantId: tenant.id,
      title: 'Parking gate remote',
      description: 'Remote battery failing',
      issueType: 'other',
      priority: 'low',
      ownerUserId: owner.id,
      dueAt: overdueDueAt
    })
  })));

  const previewRes = await digestPreviewGet(new Request(`http://local/api/digest/weekly/preview?user_id=${owner.id}`, { method: 'GET' }));
  assert.equal(previewRes.status, 200);
  const preview = await json(previewRes);
  assert.equal(preview.unresolvedCount, 2);
  assert.equal(preview.overdueCount, 1);
  assert.ok(preview.agingBucket);

  const generateRes = await digestGeneratePost(new Request('http://local/api/digest/weekly/generate', {
    method: 'POST',
    body: JSON.stringify({ userId: owner.id })
  }));
  assert.equal(generateRes.status, 201);
  const snapshot = await json(generateRes);
  assert.equal(snapshot.userId, owner.id);
  assert.equal(snapshot.unresolvedCount, 2);

  const customTrackRes = await trackEventPost(new Request('http://local/api/events/track', {
    method: 'POST',
    body: JSON.stringify({ eventName: 'return_session_week1', userId: owner.id, payload: { source: 'smoke-test' } })
  }));
  assert.equal(customTrackRes.status, 201);

  const metrics = await db.metricEvent.findMany({ where: { userId: owner.id } });
  const metricNames = metrics.map((m) => m.eventName);
  assert.ok(metricNames.includes('signup_started'));
  assert.ok(metricNames.includes('first_request_created'));
  assert.ok(metricNames.includes('first_request_closed'));
  assert.ok(metricNames.includes('weekly_digest_opened'));
  assert.ok(metricNames.includes('return_session_week1'));

  const requestEvents = await db.requestEvent.findMany({ where: { requestId: unresolvedReq.id } });
  assert.ok(requestEvents.some((e) => e.eventType === 'created'));
});
