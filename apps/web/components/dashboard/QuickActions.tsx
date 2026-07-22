"use client";

import { type ElementType } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Globe,
  RefreshCw,
  Brain,
  BookOpen,
  ArrowRight,
} from "lucide-react";

import {
  fadeInUp,
  staggerContainer,
  cardHover,
} from "@/lib/animation";

type Action = {
  title: string;
  description: string;
  icon: ElementType;
  accent: string;
  onClick: () => void;
};

export default function QuickActions() {
  const router = useRouter();

  const actions: Action[] = [
    {
      title: "Import Repository",
      description: "Connect a new GitHub repository for analysis.",
      icon: Globe,
      accent: "from-blue-500/20 to-cyan-500/5",
      onClick: () => router.push("/dashboard/new"),
    },
    {
      title: "Sync Repositories",
      description: "Refresh repository metadata and branches.",
      icon: RefreshCw,
      accent: "from-emerald-500/20 to-green-500/5",
      onClick: () => router.push("/dashboard/projects"),
    },
    {
      title: "Analyze Code",
      description: "Run engineering intelligence across projects.",
      icon: Brain,
      accent: "from-violet-500/20 to-fuchsia-500/5",
      onClick: () => router.push("/dashboard/projects"),
    },
    {
      title: "Documentation",
      description: "Open project architecture and developer docs.",
      icon: BookOpen,
      accent: "from-orange-500/20 to-yellow-500/5",
      onClick: () =>
        window.open(
          "https://github.com/rajneeshkumar615/codepulse-ai",
          "_blank"
        ),
    },
  ];

  return (
    <motion.section
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="rounded-3xl border border-border bg-card/60 backdrop-blur-xl p-6"
    >
      <div className="mb-6">
        <h2 className="font-display text-xl font-semibold tracking-tight">
          Quick Actions
        </h2>

        <p className="mt-1 text-sm text-foreground/50">
          Common engineering workflows
        </p>
      </div>

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
      >
        {actions.map((action) => (
          <motion.button
            key={action.title}
            onClick={action.onClick}
            variants={fadeInUp}
            initial="rest"
            whileHover="hover"
            animate="rest"
            className="group relative overflow-hidden rounded-2xl border border-border bg-background/40 p-0 text-left"
          >
            <motion.div
              variants={cardHover}
              className="relative h-full p-5"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${action.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
              />

              <div className="relative z-10">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card">
                  <action.icon size={22} />
                </div>

                <h3 className="font-display text-base font-semibold">
                  {action.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-foreground/60">
                  {action.description}
                </p>

                <div className="mt-6 flex items-center gap-2 text-sm font-medium text-info">
                  Launch
                  <ArrowRight
                    size={15}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </div>
              </div>
            </motion.div>
          </motion.button>
        ))}
      </motion.div>
    </motion.section>
  );
}