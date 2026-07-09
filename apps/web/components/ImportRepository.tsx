"use client";

import { useState } from "react";
import { apiPost } from "@/lib/api";

export default function ImportRepository() {
  const [name, setName] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [loading, setLoading] = useState(false);

  async function importRepo() {
    if (!name || !githubUrl) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      await apiPost("/api/projects", {
        name,
        githubUrl,
      });

      alert("Repository imported successfully!");

      setName("");
      setGithubUrl("");

      window.location.reload();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="rounded-xl border bg-white p-6">
      <h2 className="text-xl font-semibold mb-4">
        Import Repository
      </h2>

      <input
        className="w-full rounded border p-3 mb-4"
        placeholder="Project Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="w-full rounded border p-3 mb-4"
        placeholder="GitHub Repository URL"
        value={githubUrl}
        onChange={(e) => setGithubUrl(e.target.value)}
      />

      <button
        onClick={importRepo}
        disabled={loading}
        className="rounded bg-black px-5 py-3 text-white"
      >
        {loading ? "Importing..." : "Import Repository"}
      </button>
    </div>
  );
}