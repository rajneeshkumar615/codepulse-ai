"use client";

import { motion } from "framer-motion";

interface Props {
  x: number;
  y: number;
  title: string;
  value: number;
  color: string;
  onHover?: () => void;
}

export default function GraphNode({
  x,
  y,
  title,
  value,
  color,
}: Props) {
  return (
    <motion.g
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{
        type: "spring",
        stiffness: 180,
        damping: 14,
      }}
    >
      <motion.circle
        cx={x}
        cy={y}
        r={34}
        fill={color}
        opacity={0.12}
        animate={{
          r: [34, 38, 34],
          opacity: [0.1, 0.18, 0.1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
        }}
      />

      <circle
        cx={x}
        cy={y}
        r={22}
        fill={color}
      />

      <text
        x={x}
        y={y - 34}
        textAnchor="middle"
        fill="#CBD5E1"
        fontSize="12"
      >
        {title}
      </text>

      <text
        x={x}
        y={y + 5}
        textAnchor="middle"
        fill="white"
        fontWeight={700}
        fontSize="16"
      >
        {value}
      </text>
    </motion.g>
  );
}