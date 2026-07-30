"use client";

import { cn } from "@/lib/utils";
import { GitBranch } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const repos = [
  { name: "patchfunc/core", status: "active", commits: 24 },
  { name: "patchfunc/web", status: "idle", commits: 8 },
  { name: "patchfunc/cli", status: "active", commits: 15 },
  { name: "patchfunc/docs", status: "done", commits: 3 },
];

export function RepoStrip() {
  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-[#181825] border-t border-border overflow-x-auto">
      <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider flex-shrink-0">
        Repos
      </span>
      {repos.map((repo) => (
        <div
          key={repo.name}
          className={cn(
            "flex items-center gap-2 px-3 py-2 rounded-full bg-[#11111b] ring-1 ring-border cursor-pointer hover:ring-accent/40 transition-all flex-shrink-0",
            repo.status === "active" && "ring-accent/60"
          )}
        >
          <div className="w-5 h-5 rounded-md bg-background ring-1 ring-border flex items-center justify-center flex-shrink-0">
            <GitBranch className="w-3 h-3 text-accent" />
          </div>
          <span className="text-[11px] font-medium text-foreground leading-none">
            {repo.name.split("/")[1]}
          </span>
          <Badge
            className={cn(
              "text-[9px] px-1.5 py-0 border-0 font-medium",
              repo.status === "active" ? "bg-emerald-500/20 text-emerald-400" : "bg-muted-foreground/20 text-muted-foreground"
            )}
          >
            {repo.commits}
          </Badge>
        </div>
      ))}
    </div>
  );
}