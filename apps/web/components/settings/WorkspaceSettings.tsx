"use client";

export default function WorkspaceSettings() {
  return (
    <div className="rounded-2xl border bg-card p-6">

      <h2 className="mb-6 text-xl font-semibold">
        Workspace
      </h2>

      <input
        placeholder="Workspace Name"
        className="w-full rounded-xl border p-3"
      />

      <button className="mt-6 rounded-xl bg-cyan-600 px-5 py-3 text-white">
        Update Workspace
      </button>

    </div>
  );
}