"use client";

import { useState, useCallback } from "react";
import { Sidebar } from "@/components/Sidebar";
import { RepoStrip } from "@/components/RepoStrip";
import { SummaryPane } from "@/components/SummaryPane";
import { PreviewFrame } from "@/components/PreviewFrame";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

export default function Home() {
  const [summaryContent, setSummaryContent] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [showPreview, setShowPreview] = useState(false);

  const handleGenerate = useCallback(async () => {
    if (isStreaming) return;
    setIsStreaming(true);
    setSummaryContent("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Write a developer-friendly changelog summary for the following commits. 
          Format the output as Markdown with sections: Bug Fixes, Features, Chores, Documentation.
          Use clear, concise bullet points. No fluff, just the facts. Keep the tone professional and minimal.

          Commits:
          - fix: correct edge case in auth token refresh flow
          - feat: add webhook signature verification with HMAC-SHA256
          - chore: bump dependencies to latest stable versions
          - docs: update API reference with new webhook endpoint details

          Generate a release note for version 2.1.0 titled "Webhook Verification & Auth Fix".`,
          system: "You are PatchNotes — a concise changelog generator for open-source maintainers. Output valid Markdown only. Be direct, minimal, and developer-friendly. No introductions, no fluff.",
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "AI failed");

      // Simulate streaming by revealing characters
      const text = data.text;
      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < text.length) {
          setSummaryContent(text.slice(0, currentIndex + 1));
          currentIndex++;
        } else {
          clearInterval(interval);
          setIsStreaming(false);
        }
      }, 12);
    } catch (err) {
      console.error(err);
      setSummaryContent("## Error\n\nFailed to generate summary. Please try again.");
      setIsStreaming(false);
    }
  }, [isStreaming]);

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1 pl-56 flex flex-col min-h-screen">
        {/* Top toolbar */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-[#181825]/80 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <h1 className="text-sm font-semibold text-foreground tracking-tight">
              Workbench
            </h1>
            <span className="text-[11px] text-muted-foreground">
              Release notes generator
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              className="h-8 text-xs px-3 text-muted-foreground hover:text-foreground"
              onClick={() => setShowPreview(!showPreview)}
            >
              {showPreview ? "Hide Preview" : "Show Preview"}
            </Button>
            <Button
              size="sm"
              onClick={handleGenerate}
              disabled={isStreaming}
              className="h-8 rounded-full text-xs px-4 bg-accent text-accent-foreground hover:bg-accent/90 font-medium"
            >
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              {isStreaming ? "Generating…" : "Generate"}
            </Button>
          </div>
        </div>

        {/* Main content area */}
        <div className={`flex-1 flex ${showPreview ? 'flex-row' : 'flex-col'} overflow-hidden`}>
          {showPreview ? (
            <>
              <div className="flex-1 border-r border-border">
                <SummaryPane
                  onGenerate={handleGenerate}
                  content={summaryContent}
                  isStreaming={isStreaming}
                />
              </div>
              <div className="w-[480px] flex-shrink-0">
                <PreviewFrame content={summaryContent} />
              </div>
            </>
          ) : (
            <div className="flex-1">
              <SummaryPane
                onGenerate={handleGenerate}
                content={summaryContent}
                isStreaming={isStreaming}
              />
            </div>
          )}
        </div>

        {/* Bottom tray */}
        <RepoStrip />
      </main>
    </div>
  );
}