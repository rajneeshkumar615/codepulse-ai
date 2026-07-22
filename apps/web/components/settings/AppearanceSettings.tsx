"use client";

export default function AppearanceSettings() {
  return (
    <div className="rounded-2xl border bg-card p-6">

      <h2 className="mb-6 text-xl font-semibold">
        Appearance
      </h2>

      <div className="flex gap-4">

        <button className="rounded-xl border px-5 py-3">
          System
        </button>

        <button className="rounded-xl border px-5 py-3">
          Light
        </button>

        <button className="rounded-xl border px-5 py-3">
          Dark
        </button>

      </div>

    </div>
  );
}