"use client";

import { useMemo, useState } from "react";
import {
  Folder,
  FolderOpen,
  FileCode,
  Search,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

interface TreeNode {
  path: string;
  type: "tree" | "blob";
}

interface Props {
  tree: any;
}

type Node = {
  name: string;
  path: string;
  type: "folder" | "file";
  children: Record<string, Node>;
};

export default function RepositoryExplorer({ tree }: Props) {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({
    root: true,
  });

  const [search, setSearch] = useState("");

  const items: TreeNode[] =
    Array.isArray(tree)
      ? tree
      : Array.isArray(tree?.tree)
      ? tree.tree
      : Array.isArray(tree?.context?.tree)
      ? tree.context.tree
      : [];

  const root = useMemo(() => {
    const root: Node = {
      name: "root",
      path: "root",
      type: "folder",
      children: {},
    };

    items.forEach((item) => {
      const parts = item.path.split("/");

      let current = root;

      parts.forEach((part, index) => {
        const full = parts.slice(0, index + 1).join("/");

        if (!current.children[part]) {
          current.children[part] = {
            name: part,
            path: full,
            type:
              index === parts.length - 1 && item.type === "blob"
                ? "file"
                : "folder",
            children: {},
          };
        }

        current = current.children[part];
      });
    });

    return root;
  }, [items]);

  function toggle(path: string) {
    setExpanded((prev) => ({
      ...prev,
      [path]: !prev[path],
    }));
  }

function render(node: Node, depth = 0) {
      return Object.values(node.children)
      .filter((child) =>
        child.path.toLowerCase().includes(search.toLowerCase())
      )
      .sort((a, b) => {
        if (a.type === b.type) return a.name.localeCompare(b.name);
        return a.type === "folder" ? -1 : 1;
      })
      .flatMap((child) => {
        const open = expanded[child.path];

        const row = (
          <div key={child.path}>
            <button
              onClick={() =>
                child.type === "folder" && toggle(child.path)
              }
              className="group flex w-full items-center justify-between rounded-xl px-3 py-2 hover:bg-muted/60 transition"
              style={{
                paddingLeft: depth * 18 + 12,
              }}
            >
              <div className="flex items-center gap-2 overflow-hidden">
                {child.type === "folder" ? (
                  <>
                    {open ? (
                      <ChevronDown className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    )}

                    {open ? (
                      <FolderOpen className="h-5 w-5 text-yellow-400" />
                    ) : (
                      <Folder className="h-5 w-5 text-yellow-400" />
                    )}
                  </>
                ) : (
                  <>
                    <span className="w-4" />

                    <FileCode className="h-5 w-5 text-blue-400" />
                  </>
                )}

                <span className="truncate font-mono text-sm">
                  {child.name}
                </span>
              </div>

              <span
                className={`rounded-full px-2 py-1 text-[10px] font-semibold ${
                  child.type === "folder"
                    ? "bg-yellow-500/10 text-yellow-400"
                    : "bg-blue-500/10 text-blue-400"
                }`}
              >
                {child.type}
              </span>
            </button>

            {child.type === "folder" &&
              open &&
              render(child, depth + 1)}
          </div>
        );

        return row;
      });
  }

  return (
    <section className="rounded-3xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">
            Repository Explorer
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Interactive repository structure
          </p>
        </div>

        <div className="rounded-xl border border-border bg-background/60 px-4 py-2 text-center">
          <p className="text-xs uppercase tracking-wider text-muted-foreground">
            Files
          </p>

          <p className="text-2xl font-bold">
            {items.length}
          </p>
        </div>
      </div>

      <div className="relative mt-6">
        <Search className="absolute left-4 top-3 h-4 w-4 text-muted-foreground" />

        <input
          placeholder="Search files..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-border bg-background py-2 pl-10 pr-4 outline-none focus:border-blue-500"
        />
      </div>

      <div className="mt-6 max-h-[550px] overflow-y-auto rounded-2xl border border-border bg-background/40 p-2">
        {items.length === 0 ? (
          <div className="flex h-56 items-center justify-center">
            <div className="text-center">
              <Folder className="mx-auto mb-3 h-12 w-12 text-muted-foreground" />

              <p className="font-semibold">
                Repository tree unavailable
              </p>

              <p className="mt-2 text-sm text-muted-foreground">
                Sync repository to generate explorer.
              </p>
            </div>
          </div>
        ) : (
          render(root)
        )}
      </div>
    </section>
  );
}