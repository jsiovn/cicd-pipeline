export default function Home() {
  return (
    <main>
      <h1>cicd-pipeline web</h1>
      <p>
        Next.js app built with <code>output: &quot;standalone&quot;</code>. Try{" "}
        <a href="/api/counter">/api/counter</a> a few times.
      </p>
      <p>
        Each answer shows <code>count</code> and <code>processStartedAt</code>,
        the start time of the instance that answered. On serverless, requests
        reach different instances and a new deployment starts new ones, so the
        count jumps back to 1: memory is not shared state.
      </p>
    </main>
  );
}
