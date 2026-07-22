import {
  Globe,
  FolderSync,
  ScanSearch,
  Boxes,
  BrainCircuit,
  FileText,
  ShieldCheck,
  PackageSearch,
} from "lucide-react";

export type PipelineStatus =
  | "completed"
  | "running"
  | "pending";

export interface PipelineNodeData {
  id: string;
  title: string;
  subtitle: string;
  icon: any;
  status: PipelineStatus;
  color: string;
}

export const MAIN_PIPELINE: PipelineNodeData[] = [
  {
    id: "github",
    title: "GitHub Repository",
    subtitle: "Repository imported",
    icon: Globe,
    status: "completed",
    color: "#3b82f6",
  },

  {
    id: "sync",
    title: "Repository Sync",
    subtitle: "Metadata synchronized",
    icon: FolderSync,
    status: "completed",
    color: "#06b6d4",
  },

  {
    id: "scanner",
    title: "Repository Scanner",
    subtitle: "Engineering inspection",
    icon: ScanSearch,
    status: "completed",
    color: "#8b5cf6",
  },

  {
    id: "ai",
    title: "AI Intelligence",
    subtitle: "LLM reasoning engine",
    icon: BrainCircuit,
    status: "completed",
    color: "#10b981",
  },

  {
    id: "report",
    title: "Engineering Report",
    subtitle: "Final report generated",
    icon: FileText,
    status: "completed",
    color: "#f59e0b",
  },
];

export const SCANNER_CHILDREN: PipelineNodeData[] = [
  {
    id: "static",
    title: "Static Analysis",
    subtitle: "Code quality",
    icon: ShieldCheck,
    status: "completed",
    color: "#22c55e",
  },

  {
    id: "package",
    title: "Package Analysis",
    subtitle: "Dependencies",
    icon: PackageSearch,
    status: "completed",
    color: "#3b82f6",
  },

  {
    id: "context",
    title: "Context Builder",
    subtitle: "Repository context",
    icon: Boxes,
    status: "completed",
    color: "#a855f7",
  },
];