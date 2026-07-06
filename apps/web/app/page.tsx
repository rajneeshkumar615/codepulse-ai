export default async function Home() {
  const res = await fetch("http://localhost:4000/health", {
    cache: "no-store",
  });

  const data = await res.json();

  return (
    <main style={{ padding: 20 }}>
      <h1>CodePulse AI</h1>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  );
}