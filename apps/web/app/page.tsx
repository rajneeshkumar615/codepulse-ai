"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold">
          CodePulse AI
        </h1>

        <p className="text-gray-500">
          AI-powered Developer Intelligence Platform
        </p>

        <div className="space-x-4">
          <Link
            href="/login"
            className="rounded bg-black px-5 py-3 text-white"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded border px-5 py-3"
          >
            Register
          </Link>
        </div>
      </div>
    </main>
  );
}