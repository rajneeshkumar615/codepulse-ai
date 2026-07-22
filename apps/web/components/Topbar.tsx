"use client";

import { motion } from "framer-motion";
import {
  Search,
  Bell,
  Command,
  Sparkles,
  ChevronRight,
  Circle,
} from "lucide-react";

export default function Topbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/70 backdrop-blur-2xl">
      <div className="flex h-20 items-center justify-between px-6 lg:px-10">

        {/* Left */}

        <div className="flex items-center gap-6">

          <div>

            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-foreground/40">

              <span>Workspace</span>

              <ChevronRight size={12} />

              <span className="text-info">
                Dashboard
              </span>

            </div>

            <h1 className="mt-1 text-2xl font-bold tracking-tight">
              Engineering Dashboard
            </h1>

          </div>

        </div>

        {/* Right */}

        <div className="flex items-center gap-4">

          {/* Search */}

          <motion.button
            whileHover={{ scale: 1.02 }}
            className="hidden md:flex items-center gap-3 rounded-2xl border border-border bg-card/60 px-4 py-3 text-sm text-foreground/50 transition-all hover:border-info/30 hover:text-foreground"
          >
            <Search size={16} />

            <span className="min-w-[180px] text-left">
              Search repositories...
            </span>

            <div className="flex items-center gap-1 rounded-lg border border-border bg-background px-2 py-1 text-[10px] font-semibold">
              <Command size={11} />
              K
            </div>
          </motion.button>

          {/* AI Status */}

          <div className="hidden xl:flex items-center gap-2 rounded-full border border-success/20 bg-success/10 px-4 py-2">

            <Circle
              size={8}
              className="fill-green-500 text-green-500 animate-pulse"
            />

            <span className="text-xs font-semibold text-success">
              AI Engine Ready
            </span>

          </div>

          {/* AI */}

          <motion.button
            whileHover={{ rotate: 15 }}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-card hover:border-info/30"
          >
            <Sparkles
              size={18}
              className="text-info"
            />
          </motion.button>

          {/* Notifications */}

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-border bg-card hover:border-warning/30"
          >
            <Bell size={18} />

            <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-red-500" />
          </motion.button>

          {/* User */}

          <motion.div
            whileHover={{ scale: 1.04 }}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card px-3 py-2"
          >
            <div className="relative">

              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-info to-cyan-500" />

              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-green-500" />

            </div>

            <div className="hidden lg:block">

              <p className="text-sm font-semibold">
                Developer
              </p>

              <p className="text-xs text-foreground/50">
                Engineering Workspace
              </p>

            </div>

          </motion.div>

        </div>

      </div>
    </header>
  );
}