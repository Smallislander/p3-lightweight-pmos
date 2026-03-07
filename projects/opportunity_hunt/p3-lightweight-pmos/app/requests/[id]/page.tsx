import { db } from '@/src/lib/db';

export default async function RequestDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const request = await db.request.findUnique({ where: { id }, include: { events: { orderBy: { createdAt: 'desc' } } } });

  if (!request) return <main>Request not found.</main>;

  return (
    <main>
      <h2>{request.title}</h2>
      <p>{request.description}</p>
      <p>Status: {request.status} | Priority: {request.priority}</p>
      <p className="small">PATCH /api/requests/{id} for status/priority/owner/due_at</p>
      <h3>Timeline</h3>
      {request.events.map((e) => (
        <div className="card" key={e.id}>
          <div>{e.eventType}</div>
          <pre>{e.eventPayloadJson}</pre>
        </div>
      ))}
    </main>
  );
}
