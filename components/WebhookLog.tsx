"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface LogEntry {
  id: string;
  message: string;
  timestamp: string;
  repo: string;
}

const SAMPLE_ENTRIES: LogEntry[] = [
  { id: "1", message: "fix: correct edge case in auth flow", timestamp: "2s ago", repo: "patchfunc/core" },
  { id: "2", message: "feat: add webhook signature verification", timestamp: "8s ago", repo: "patchfunc/core" },
  { id: "3", message: "chore: bump deps to latest", timestamp: "12s ago", repo: "patchfunc/web" },
  { id: "4", message: "docs: update API reference section", timestamp: "21s ago", repo: "patchfunc/docs" },
];

export function WebhookLog() {
  const [entries, setEntries] = useState<LogEntry[]>([]);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < SAMPLE_ENTRIES.length) {
        setEntries((prev) => [...prev, SAMPLE_ENTRIES[index]]);
        index++;
      } else {
        clearInterval(timer);
      }
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="space-y-0.5 max-h-44 overflow-y-auto pr-1">
      {entries.map((entry, i) => (
        <div
          key={entry.id}
          className={cn(
            "flex flex-col gap-0.5 px-3 py-2 rounded-md bg-[#11111b] ring-1 ring-border transition-all duration-500",
            i === entries.length - 1 && "animate-in fade-in slide-in-from-top-1"
          )}
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-[11px] text-foreground font-mono truncate leading-tight">
              {entry.message}
            </span>
            <span className="text-[9px] text-muted-foreground flex-shrink-0 tabular-nums">
              {entry.timestamp}
            </span>
          </div>
          <span className="text-[10px] text-accent/70 font-mono truncate">
            {entry.repo}
          </span>
        </div>
      ))}
      {entries.length === 0 && (
        <div className="flex items-center justify-center py-8">
          <p className="text-[10px] text-muted-foreground italic">
            Waiting for webhook events…
          </p>
        </div>
      )}
    </div>
  );
}