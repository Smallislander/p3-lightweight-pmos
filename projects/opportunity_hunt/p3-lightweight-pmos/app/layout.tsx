import './globals.css';
import Link from 'next/link';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <h1>P3 Lightweight PMOS (Scaffold)</h1>
        <nav>
          <Link href="/signup">Signup</Link>
          <Link href="/login">Login</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/requests">Requests</Link>
          <Link href="/digest">Digest</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
