export type AcceptanceScenario = {
  key: string;
  description: string;
  owner: { id: string; email: string; name: string; role: 'owner' | 'assistant' };
  assistant?: { id: string; email: string; name: string; role: 'owner' | 'assistant' };
  property: { id: string; name: string; address: string };
  unit: { id: string; unitLabel: string };
  tenant?: { id: string; fullName: string; email?: string; phone?: string };
  requests: Array<{
    id: string;
    title: string;
    description: string;
    issueType: 'maintenance' | 'billing' | 'lease' | 'other';
    priority: 'low' | 'medium' | 'high';
    status: 'open' | 'in_progress' | 'waiting' | 'closed';
    dueAt?: Date;
    createdAtOffsetDays: number;
    closedAtOffsetDays?: number;
    ownerUserId?: string;
  }>;
};

const now = Date.now();
const dayMs = 24 * 60 * 60 * 1000;
const ago = (days: number) => new Date(now - days * dayMs);

export const acceptanceScenarios: AcceptanceScenario[] = [
  {
    key: 's1-new-maintenance-request',
    description: 'Fresh maintenance request created and still open',
    owner: { id: 'usr_owner_s1', email: 'owner.s1@example.com', name: 'Owner Scenario 1', role: 'owner' },
    property: { id: 'prop_s1', name: 'Maple Apartments', address: '101 Maple St' },
    unit: { id: 'unit_s1', unitLabel: '1A' },
    tenant: { id: 'tenant_s1', fullName: 'Taylor Tenant', email: 'taylor@example.com', phone: '555-0101' },
    requests: [
      {
        id: 'req_s1_open',
        title: 'Kitchen sink leak',
        description: 'Slow leak under sink cabinet',
        issueType: 'maintenance',
        priority: 'high',
        status: 'open',
        dueAt: ago(-1),
        createdAtOffsetDays: 0
      }
    ]
  },
  {
    key: 's2-reassignment-and-progress',
    description: 'Request reassigned from owner to assistant and moved in progress',
    owner: { id: 'usr_owner_s2', email: 'owner.s2@example.com', name: 'Owner Scenario 2', role: 'owner' },
    assistant: { id: 'usr_asst_s2', email: 'assistant.s2@example.com', name: 'Assistant Scenario 2', role: 'assistant' },
    property: { id: 'prop_s2', name: 'Pine Lofts', address: '202 Pine Ave' },
    unit: { id: 'unit_s2', unitLabel: '4C' },
    tenant: { id: 'tenant_s2', fullName: 'Jordan Tenant', email: 'jordan@example.com' },
    requests: [
      {
        id: 'req_s2_progress',
        title: 'Hallway light outage',
        description: 'Light fixture near entry is out',
        issueType: 'maintenance',
        priority: 'medium',
        status: 'in_progress',
        dueAt: ago(-2),
        createdAtOffsetDays: 3,
        ownerUserId: 'usr_asst_s2'
      }
    ]
  },
  {
    key: 's3-weekly-digest-mix',
    description: 'Mixed request set for digest aging and overdue counts',
    owner: { id: 'usr_owner_s3', email: 'owner.s3@example.com', name: 'Owner Scenario 3', role: 'owner' },
    property: { id: 'prop_s3', name: 'Cedar Homes', address: '303 Cedar Blvd' },
    unit: { id: 'unit_s3', unitLabel: '2B' },
    tenant: { id: 'tenant_s3', fullName: 'Morgan Tenant', email: 'morgan@example.com' },
    requests: [
      {
        id: 'req_s3_overdue',
        title: 'HVAC filter replacement',
        description: 'Airflow is weak and noisy',
        issueType: 'maintenance',
        priority: 'high',
        status: 'open',
        dueAt: ago(1),
        createdAtOffsetDays: 10
      },
      {
        id: 'req_s3_waiting',
        title: 'Rent ledger discrepancy',
        description: 'Tenant reported duplicate charge',
        issueType: 'billing',
        priority: 'medium',
        status: 'waiting',
        dueAt: ago(-3),
        createdAtOffsetDays: 5
      },
      {
        id: 'req_s3_closed',
        title: 'Mailbox key replacement',
        description: 'Lost key replaced',
        issueType: 'other',
        priority: 'low',
        status: 'closed',
        createdAtOffsetDays: 12,
        closedAtOffsetDays: 8
      }
    ]
  }
];

export function scenarioRequestCreatedAt(createdAtOffsetDays: number): Date {
  return ago(createdAtOffsetDays);
}

export function scenarioClosedAt(closedAtOffsetDays: number): Date {
  return ago(closedAtOffsetDays);
}
