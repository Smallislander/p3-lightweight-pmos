export default function SignupPage() {
  return (
    <main>
      <h2>Signup</h2>
      <p className="small">POST /api/auth/signup</p>
      <pre>{`curl -X POST http://localhost:3000/api/auth/signup -H 'content-type: application/json' -d '{"email":"owner@example.com","name":"Owner","role":"owner"}'`}</pre>
    </main>
  );
}
