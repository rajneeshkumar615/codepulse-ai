"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animation";
import { cn } from "@/lib/utils";

interface SectionProps {
  title: string;
  subtitle?: string;
  className?: string;
  children: ReactNode;
}

export default function Section({
  title,
  subtitle,
  className,
  children,
}: SectionProps) {
  return (
    <motion.section
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={cn(className)}
    >
      <div className="mb-4">
        <h2 className="font-display text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-1 text-sm text-foreground/50">
            {subtitle}
          </p>
        )}
      </div>

      {children}
    </motion.section>
  );
}