"use client";

import { Sidebar } from "@/components/Sidebar";
import { RepoStrip } from "@/components/RepoStrip";
import { PreviewFrame } from "@/components/PreviewFrame";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";

export default function PreviewPage() {
  const [content, setContent] = useState("");

  useEffect(() => {
    // In a real app this would load from localStorage or session state
    setContent(`<h1>v2.1.0 — Webhook Verification & Auth Fix</h1>
<p><span class="badge">release</span> <span class="badge">2025-01-15</span></p>
<h2>Bug Fixes</h2>
<ul>
<li>Fixed edge case in auth token refresh flow where expired tokens caused 401 loops</li>
<li>Corrected HMAC signature comparison timing vulnerability</li>
</ul>
<h2>Features</h2>
<ul>
<li>Added webhook signature verification with HMAC-SHA256</li>
<li>Webhook secrets can now be rotated via the dashboard</li>
</ul>
<h2>Chores</h2>
<ul>
<li>Bumped dependencies to latest stable versions</li>
<li>Updated CI pipeline to Node 20 LTS</li>
</ul>
<h2>Documentation</h2>
<ul>
<li>Updated API reference with new webhook endpoint details</li>
<li>Added migration guide for v2.0 → v2.1</li>
</ul>`);
  }, []);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 pl-56 flex flex-col min-h-screen">
        <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-[#181825]/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <Button
              size="sm"
              variant="ghost"
              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
              onClick={() => (window.location.href = "/")}
            >
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <h1 className="text-sm font-semibold text-foreground tracking-tight">
              Live Preview
            </h1>
            <span className="text-[11px] text-muted-foreground">
              v2.1.0
            </span>
          </div>
          <Button
            size="sm"
            className="h-8 rounded-full text-xs px-4 bg-accent text-accent-foreground hover:bg-accent/90 font-medium"
            onClick={() => {
              navigator.clipboard.writeText(window.location.href);
            }}
          >
            Copy Share Link
          </Button>
        </div>
        <div className="flex-1 p-5 bg-[#11111b] overflow-auto">
          <div className="max-w-2xl mx-auto rounded-xl ring-1 ring-border overflow-hidden shadow-2xl shadow-black/40">
            <PreviewFrame content={content} />
          </div>
        </div>
        <RepoStrip />
      </main>
    </div>
  );
}