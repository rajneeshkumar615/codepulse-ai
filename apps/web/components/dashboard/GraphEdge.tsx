"use client";

interface Props {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
}

export default function GraphEdge({
  fromX,
  fromY,
  toX,
  toY,
}: Props) {
  return (
    <line
      x1={fromX}
      y1={fromY}
      x2={toX}
      y2={toY}
      stroke="#334155"
      strokeWidth={2}
      opacity={0.55}
    />
  );
}