"use client";

export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex h-[70vh] flex-col items-center justify-center text-center">

      <h2 className="text-2xl font-bold">
        Failed to load repositories
      </h2>

      <p className="mt-2 text-muted-foreground">
        Something went wrong while loading your repositories.
      </p>

      <button
        onClick={() => reset()}
        className="mt-6 rounded-xl bg-cyan-600 px-5 py-2 text-white transition hover:bg-cyan-700"
      >
        Try Again
      </button>

    </div>
  );
}