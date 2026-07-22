"use client";

import { Search, X, Command } from "lucide-react";
import { useState } from "react";

interface RepositorySearchProps {
  value?: string;
  onChange?: (value: string) => void;
  total?: number;
}

export default function RepositorySearch({
  value = "",
  onChange,
  total = 0,
}: RepositorySearchProps) {
  const [focused, setFocused] = useState(false);

  return (
    <div className="space-y-3">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-lg font-semibold">
            Repository Explorer
          </h2>

          <p className="text-sm text-muted-foreground">
            {total} repositories available
          </p>
        </div>

      </div>

      {/* Search */}

      <div
        className={`group relative overflow-hidden rounded-2xl border bg-card transition-all duration-300 ${
          focused
            ? "border-cyan-500 shadow-lg shadow-cyan-500/10"
            : "border-border"
        }`}
      >

        <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground transition group-focus-within:text-cyan-500" />

        <input
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder="Search repositories, framework, language..."
          className="h-14 w-full bg-transparent pl-14 pr-28 text-sm outline-none placeholder:text-muted-foreground"
        />

        <div className="absolute right-4 top-1/2 flex -translate-y-1/2 items-center gap-3">

          {value && (
            <button
              onClick={() => onChange?.("")}
              className="rounded-md p-1 hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          <div className="hidden items-center gap-1 rounded-lg border bg-background px-2 py-1 text-xs text-muted-foreground md:flex">
            <Command className="h-3 w-3" />
            K
          </div>

        </div>

      </div>

    </div>
  );
}