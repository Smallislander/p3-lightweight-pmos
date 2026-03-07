import { db } from '@/src/lib/db';

export default async function UnitPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const unit = await db.unit.findUnique({ where: { id }, include: { requests: { orderBy: { updatedAt: 'desc' } } } });
  if (!unit) return <main>Unit not found.</main>;

  return (
    <main>
      <h2>Unit {unit.unitLabel}</h2>
      <h3>Related Requests</h3>
      {unit.requests.map((r) => (
        <div className="card" key={r.id}>{r.title} — {r.status}</div>
      ))}
    </main>
  );
}
