"use client";

import Sidebar from "@/components/Sidebar";
import Topbar from "@/components/Topbar";
 import ImportRepository from "@/components/ImportRepository";
export default function NewRepositoryPage() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="flex-1">
        <Topbar />

        <div className="mx-auto max-w-4xl p-8">
          <h1 className="text-3xl font-bold">
            Import Repository
          </h1>

          <p className="mt-2 text-muted-foreground">
            Connect a GitHub repository to CodePulse AI.
          </p>

          <div className="mt-8">
            <ImportRepository />
          </div>
        </div>
      </main>
    </div>
  );
}