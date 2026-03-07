export default function DigestPage() {
  return (
    <main>
      <h2>Weekly Digest Preview</h2>
      <p className="small">GET /api/digest/weekly/preview | POST /api/digest/weekly/generate</p>
      <pre>{`curl http://localhost:3000/api/digest/weekly/preview?user_id=<USER_ID>`}</pre>
    </main>
  );
}
