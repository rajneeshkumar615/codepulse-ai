"use client";

export default function DangerZone() {
  return (
    <div className="rounded-2xl border border-red-500/30 bg-red-500/5 p-6">

      <h2 className="text-xl font-semibold text-red-500">
        Danger Zone
      </h2>

      <p className="mt-3 text-sm text-muted-foreground">
        Permanently remove your account and all associated repositories.
      </p>

      <button className="mt-6 rounded-xl bg-red-600 px-5 py-3 text-white hover:bg-red-700">
        Delete Account
      </button>

    </div>
  );
}