"use client";

import { useEffect, useState } from "react";

import ProfileSettings from "@/components/settings/ProfileSettings";
import GitHubSettings from "@/components/settings/GitHubSettings";
import AISettings from "@/components/settings/AISettings";
import WorkspaceSettings from "@/components/settings/WorkspaceSettings";
import AppearanceSettings from "@/components/settings/AppearanceSettings";
import DangerZone from "@/components/settings/DangerZone";

export default function SettingsPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/auth/profile`,
        {
          credentials: "include",
        }
      );

      const data = await res.json();

      setUser(data.user ?? data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <main className="space-y-8 p-8">
        <div className="h-12 w-72 animate-pulse rounded-xl bg-muted" />

        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-44 animate-pulse rounded-3xl bg-muted"
          />
        ))}
      </main>
    );
  }

  return (
    <main className="space-y-8 p-8">

      <div>
        <h1 className="text-4xl font-bold">
          Settings
        </h1>

        <p className="mt-2 text-muted-foreground">
          Manage your CodePulse AI workspace.
        </p>
      </div>

      <ProfileSettings />

      <GitHubSettings />

      <AISettings />

      <WorkspaceSettings />

      <AppearanceSettings />

      <DangerZone />

    </main>
  );
}