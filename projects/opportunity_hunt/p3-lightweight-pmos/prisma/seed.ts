import { PrismaClient, RequestEventType } from '@prisma/client';
import {
  acceptanceScenarios,
  scenarioClosedAt,
  scenarioRequestCreatedAt
} from './fixtures/acceptance-scenarios';

const db = new PrismaClient();

async function main() {
  await db.metricEvent.deleteMany();
  await db.weeklyDigestSnapshot.deleteMany();
  await db.requestEvent.deleteMany();
  await db.request.deleteMany();
  await db.tenant.deleteMany();
  await db.unit.deleteMany();
  await db.property.deleteMany();
  await db.user.deleteMany();

  for (const scenario of acceptanceScenarios) {
    await db.user.create({ data: scenario.owner });
    if (scenario.assistant) {
      await db.user.create({ data: scenario.assistant });
    }

    await db.property.create({
      data: {
        ...scenario.property,
        userId: scenario.owner.id
      }
    });

    await db.unit.create({
      data: {
        ...scenario.unit,
        propertyId: scenario.property.id
      }
    });

    if (scenario.tenant) {
      await db.tenant.create({
        data: {
          ...scenario.tenant,
          unitId: scenario.unit.id
        }
      });
    }

    for (const req of scenario.requests) {
      const createdAt = scenarioRequestCreatedAt(req.createdAtOffsetDays);
      const closedAt = req.closedAtOffsetDays !== undefined ? scenarioClosedAt(req.closedAtOffsetDays) : null;

      const ownerUserId = req.ownerUserId ?? scenario.owner.id;
      await db.request.create({
        data: {
          id: req.id,
          unitId: scenario.unit.id,
          tenantId: scenario.tenant?.id,
          title: req.title,
          description: req.description,
          issueType: req.issueType,
          priority: req.priority,
          status: req.status,
          ownerUserId,
          dueAt: req.dueAt,
          createdAt,
          updatedAt: createdAt,
          closedAt
        }
      });

      await db.requestEvent.create({
        data: {
          requestId: req.id,
          actorUserId: ownerUserId,
          eventType: RequestEventType.created,
          eventPayloadJson: JSON.stringify({ seeded: true, scenario: scenario.key, title: req.title }),
          createdAt
        }
      });

      if (req.status !== 'open') {
        await db.requestEvent.create({
          data: {
            requestId: req.id,
            actorUserId: ownerUserId,
            eventType: RequestEventType.status_changed,
            eventPayloadJson: JSON.stringify({ from: 'open', to: req.status, seeded: true }),
            createdAt: new Date(createdAt.getTime() + 1000)
          }
        });
      }
    }
  }

  await db.metricEvent.createMany({
    data: [
      {
        userId: 'usr_owner_s1',
        eventName: 'signup_started',
        payloadJson: JSON.stringify({ seeded: true })
      },
      {
        userId: 'usr_owner_s3',
        eventName: 'weekly_digest_opened',
        payloadJson: JSON.stringify({ seeded: true })
      }
    ]
  });

  console.log(`Seeded ${acceptanceScenarios.length} acceptance scenarios.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
