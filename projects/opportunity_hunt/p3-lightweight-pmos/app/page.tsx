import Link from 'next/link';

export default function Home() {
  return (
    <main>
      <p>Minimal runnable scaffold for Day 2-3 build.</p>
      <ul>
        <li><Link href="/dashboard">Go to dashboard</Link></li>
      </ul>
    </main>
  );
}
