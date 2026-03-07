import Link from 'next/link';
import { db } from '@/src/lib/db';

export default async function RequestsPage() {
  const requests = await db.request.findMany({
    orderBy: [{ dueAt: 'asc' }, { priority: 'desc' }, { updatedAt: 'desc' }],
    include: { unit: true, owner: true }
  });

  return (
    <main>
      <h2>Requests</h2>
      <p className="small">GET/POST /api/requests</p>
      {requests.map((r) => (
        <div className="card" key={r.id}>
          <Link href={`/requests/${r.id}`}>{r.title}</Link>
          <div>Priority: {r.priority} | Status: {r.status}</div>
          <div>Owner: {r.owner.name} | Unit: {r.unit.unitLabel}</div>
          <div>Due: {r.dueAt ? r.dueAt.toISOString().slice(0, 10) : '—'}</div>
        </div>
      ))}
      {requests.length === 0 && <p>No requests yet. Use POST /api/requests to create one.</p>}
    </main>
  );
}
