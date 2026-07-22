"use client";

import { motion } from "framer-motion";

interface Props {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

export default function AnimatedParticles({
  fromX,
  fromY,
  toX,
  toY,
}: Props) {
  return (
    <motion.circle
      r={4}
      fill="#38BDF8"
      animate={{
        cx: [fromX, toX],
        cy: [fromY, toY],
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "linear",
      }}
    />
  );
}