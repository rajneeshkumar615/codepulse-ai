"use client";

export default function AISettings() {
  return (
    <div className="rounded-2xl border bg-card p-6">

      <h2 className="mb-6 text-xl font-semibold">
        AI Preferences
      </h2>

      <div className="space-y-5">

        <label className="flex justify-between">
          <span>Detailed Analysis</span>
          <input type="checkbox" defaultChecked />
        </label>

        <label className="flex justify-between">
          <span>Engineering Roadmap</span>
          <input type="checkbox" defaultChecked />
        </label>

        <label className="flex justify-between">
          <span>AI Chat Context</span>
          <input type="checkbox" defaultChecked />
        </label>

      </div>

    </div>
  );
}