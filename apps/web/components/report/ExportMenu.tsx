"use client";

import { useState, useRef, useEffect } from "react";
import {
  Download,
  FileJson,
  FileText,
  FileSpreadsheet,
  ChevronDown,
} from "lucide-react";

interface ExportMenuProps {
  onJson: () => void;
  onMarkdown: () => void;
  onPdf: () => void;
}

export default function ExportMenu({
  onJson,
  onMarkdown,
  onPdf,
}: ExportMenuProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handler(e: MouseEvent) {
      if (!ref.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    }

    window.addEventListener("click", handler);

    return () => window.removeEventListener("click", handler);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-xl border border-border px-5 py-2 transition hover:bg-muted"
      >
        <Download size={16} />
        Export
        <ChevronDown size={16} />
      </button>

      {open && (
        <div className="absolute right-0 mt-3 w-56 overflow-hidden rounded-2xl border border-border bg-card shadow-xl z-50">

          <button
            onClick={() => {
              onPdf();
              setOpen(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-muted"
          >
            <FileSpreadsheet size={18} />
            Export PDF
          </button>

          <button
            onClick={() => {
              onMarkdown();
              setOpen(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-muted"
          >
            <FileText size={18} />
            Export Markdown
          </button>

          <button
            onClick={() => {
              onJson();
              setOpen(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-muted"
          >
            <FileJson size={18} />
            Export JSON
          </button>

        </div>
      )}
    </div>
  );
}