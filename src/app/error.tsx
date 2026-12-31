'use client';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-black text-white p-6 space-y-4">
      <h1 className="text-xl font-bold">Something went wrong</h1>
      <pre className="text-red-400 text-xs whitespace-pre-wrap break-words">
        {error.message}
      </pre>
      <button onClick={reset} className="px-4 py-2 bg-zinc-800 rounded-xl">
        Try again
      </button>
    </div>
  );
}