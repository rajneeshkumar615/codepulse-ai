"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  FolderGit2,
  Activity,
  Settings,
  Sparkles,
  Cpu,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Repositories",
    href: "/repositories",
    icon: FolderGit2,
  },
  {
    label: "Activity",
    href: "/activity",
    icon: Activity,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex w-72 shrink-0 flex-col border-r border-border bg-card/70 backdrop-blur-xl">

      {/* Logo */}

      <div className="border-b border-border px-6 py-7">
        <div className="flex items-center gap-4">

          <motion.div
            whileHover={{ rotate: 8, scale: 1.08 }}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-info to-cyan-500 text-white shadow-lg"
          >
            <Cpu size={22} />
          </motion.div>

          <div>
            <h1 className="font-display text-lg font-bold tracking-tight">
              CodePulse AI
            </h1>

            <p className="text-xs text-foreground/50">
              Developer Intelligence
            </p>
          </div>

        </div>
      </div>

      {/* Workspace */}

      <div className="px-6 pt-7">

        <div className="rounded-2xl border border-info/20 bg-gradient-to-br from-info/10 via-info/5 to-transparent p-5">

          <div className="flex items-center gap-2 text-info">

            <Sparkles size={16} />

            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
              Workspace
            </span>

          </div>

          <h2 className="mt-4 text-3xl font-bold">
            AI
          </h2>

          <p className="mt-2 text-sm leading-6 text-foreground/60">
            Engineering analytics, repository health, architecture intelligence
            and AI-powered recommendations.
          </p>

        </div>

      </div>

      {/* Navigation */}

      <nav className="mt-8 flex-1 px-4">

        <div className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/40">
          Navigation
        </div>

        <div className="space-y-2">

          {NAV_ITEMS.map((item) => {

            const active =
              pathname === item.href ||
              pathname?.startsWith(item.href + "/");

            return (
              <motion.div
                key={item.href}
                whileHover={{ x: 4 }}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300",
                    active
                      ? "bg-info text-white shadow-lg shadow-info/20"
                      : "text-foreground/60 hover:bg-background hover:text-foreground"
                  )}
                >
                  <div className="flex items-center gap-3">

                    <item.icon size={18} />

                    <span className="font-medium">
                      {item.label}
                    </span>

                  </div>

                  <ChevronRight
                    size={16}
                    className={cn(
                      "transition-transform",
                      active && "translate-x-1"
                    )}
                  />

                </Link>
              </motion.div>
            );
          })}

        </div>

      </nav>

      {/* Footer */}

      <div className="border-t border-border p-6">

        <div className="rounded-2xl border border-border bg-background/50 p-4">

          <div className="flex items-center gap-3">

            <div className="relative">

              <div className="h-11 w-11 rounded-full bg-gradient-to-br from-info to-cyan-500" />

              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-card bg-green-500" />

            </div>

            <div>

              <p className="font-medium">
                Engineering Mode
              </p>

              <p className="text-xs text-foreground/50">
                System Operational
              </p>

            </div>

          </div>

        </div>

      </div>

    </aside>
  );
}