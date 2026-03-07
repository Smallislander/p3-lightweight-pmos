import { db } from '@/src/lib/db';

export default async function DashboardPage() {
  const [open, inProgress, waiting, overdue] = await Promise.all([
    db.request.count({ where: { status: 'open' } }),
    db.request.count({ where: { status: 'in_progress' } }),
    db.request.count({ where: { status: 'waiting' } }),
    db.request.count({ where: { status: { not: 'closed' }, dueAt: { lt: new Date() } } })
  ]);

  return (
    <main>
      <h2>Dashboard</h2>
      <div className="grid">
        <div className="card"><strong>Open</strong><div>{open}</div></div>
        <div className="card"><strong>In Progress</strong><div>{inProgress}</div></div>
        <div className="card"><strong>Waiting</strong><div>{waiting}</div></div>
        <div className="card"><strong>Overdue</strong><div>{overdue}</div></div>
      </div>
    </main>
  );
}
