"use client";

interface ProfileSettingsProps {
  user?: any;
}

export default function ProfileSettings({ user }: ProfileSettingsProps) {
  return (
    <div className="rounded-2xl border bg-card p-6">
      <h2 className="mb-6 text-xl font-semibold">Profile</h2>

      <div className="grid gap-5 md:grid-cols-2">
        <input
          placeholder="Full Name"
          className="rounded-xl border p-3"
        />

        <input
          placeholder="Email"
          className="rounded-xl border p-3"
        />

        <input
          placeholder="Company"
          className="rounded-xl border p-3"
        />

        <input
          placeholder="Role"
          className="rounded-xl border p-3"
        />
      </div>

      <button className="mt-6 rounded-xl bg-cyan-600 px-5 py-3 text-white">
        Save Profile
      </button>
    </div>
  );
}