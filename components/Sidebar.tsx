"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  FileText,
  GitCommitHorizontal,
  Layers,
  Share2,
} from "lucide-react";
import { WebhookLog } from "./WebhookLog";

const navItems = [
  { id: "workbench", label: "Workbench", icon: Layers, active: true },
  { id: "preview", label: "Live Preview", icon: FileText, href: "/preview" },
  { id: "share", label: "Publish", icon: Share2 },
];

export function Sidebar() {
  const [activeItem, setActiveItem] = useState("workbench");

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-56 bg-[#181825] border-r border-border flex flex-col z-40 overflow-hidden">
      {/* Header */}
      <div className="px-4 pt-5 pb-3 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#1e1e2e] ring-1 ring-border flex items-center justify-center overflow-hidden flex-shrink-0">
          <Image
            src="/logo.svg"
            alt="PatchNotes"
            width={28}
            height={28}
            className="w-7 h-7"
          />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-semibold text-foreground tracking-tight">
            PatchNotes
          </span>
          <span className="text-[11px] text-muted-foreground">v0.1.0</span>
        </div>
      </div>

      <Separator />

      {/* Navigation */}
      <nav className="px-2 py-3 flex-1 space-y-1">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={item.href || "#"}
            onClick={(e) => {
              if (!item.href) e.preventDefault();
              setActiveItem(item.id);
            }}
            className={cn(
              "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              activeItem === item.id
                ? "bg-accent/10 text-accent"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            )}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
            {item.id === "share" && (
              <Badge className="ml-auto text-[10px] px-1.5 py-0 bg-muted-foreground/20 text-muted-foreground border-0">
                soon
              </Badge>
            )}
          </a>
        ))}
      </nav>

      {/* Webhook Log Mini */}
      <div className="px-3 pb-3 border-t border-border flex-shrink-0">
        <div className="flex items-center gap-1.5 py-3">
          <GitCommitHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
          <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            Incoming
          </span>
          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        </div>
        <WebhookLog />
      </div>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-border">
        <p className="text-[10px] text-muted-foreground leading-tight">
          Built for maintainers.
          <br />
          No login required.
        </p>
      </div>
    </aside>
  );
}