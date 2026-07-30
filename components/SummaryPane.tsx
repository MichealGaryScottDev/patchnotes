"use client";

import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Sparkles, Copy, Check } from "lucide-react";

interface SummaryPaneProps {
  onGenerate: () => void;
  content: string;
  isStreaming: boolean;
}

export function SummaryPane({ onGenerate, content, isStreaming }: SummaryPaneProps) {
  const [copied, setCopied] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [content]);

  const handleCopy = async () => {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            Summary Bench
          </span>
          {isStreaming && (
            <span className="text-[10px] text-accent animate-pulse">• generating</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            className="h-7 text-[11px] px-2.5 text-muted-foreground hover:text-foreground"
            onClick={handleCopy}
            disabled={!content}
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
            ) : (
              <Copy className="w-3.5 h-3.5 mr-1.5" />
            )}
            {copied ? "Copied" : "Copy"}
          </Button>
        </div>
      </div>

      {/* Content area */}
      <div
        ref={contentRef}
        className="flex-1 overflow-y-auto p-5 bg-[#11111b]"
      >
        {!content && !isStreaming ? (
          <div className="flex flex-col items-center justify-center h-full text-center gap-3">
            <Sparkles className="w-6 h-6 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground max-w-xs">
              Select commits from the webhook log and hit Generate to create release notes.
            </p>
            <Button
              onClick={onGenerate}
              className="rounded-full h-8 text-xs px-4 bg-accent text-accent-foreground hover:bg-accent/90"
            >
              Generate Notes
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {content ? (
              <div className="prose prose-invert prose-sm max-w-none">
                <div className="font-mono text-[13px] leading-relaxed whitespace-pre-wrap text-foreground/90">
                  {content}
                  {isStreaming && (
                    <span className="inline-block w-2 h-4 bg-accent ml-0.5 animate-pulse align-middle" />
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-muted-foreground">
                <div className="w-2 h-4 bg-accent animate-pulse" />
                <span className="text-sm font-mono">Preparing summary…</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}