"use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

interface PreviewFrameProps {
  content: string;
}

export function PreviewFrame({ content }: PreviewFrameProps) {
  const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>PatchNotes Release</title>
      <style>
        body {
          font-family: 'IBM Plex Sans', -apple-system, sans-serif;
          background: #1e1e2e;
          color: #cdd6f4;
          max-width: 680px;
          margin: 2rem auto;
          padding: 0 1.5rem;
          line-height: 1.6;
        }
        h1 { color: #89b4fa; font-weight: 600; font-size: 1.5rem; margin-bottom: 0.5rem; }
        h2 { color: #cdd6f4; font-weight: 600; font-size: 1.1rem; margin-top: 2rem; }
        p, li { color: #bac2de; font-size: 0.95rem; }
        code { background: #181825; padding: 0.15em 0.4em; border-radius: 4px; font-size: 0.85em; }
        pre { background: #181825; padding: 1rem; border-radius: 8px; overflow-x: auto; }
        a { color: #89b4fa; }
        .badge { display: inline-block; padding: 0.15em 0.6em; background: #89b4fa20; color: #89b4fa; border-radius: 12px; font-size: 0.75rem; font-weight: 500; }
      </style>
    </head>
    <body>
      ${content}
    </body>
    </html>
  `;

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-border">
        <div className="flex items-center gap-2">
          <ExternalLink className="w-4 h-4 text-muted-foreground" />
          <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
            Published Preview
          </span>
        </div>
        <Button
          size="sm"
          variant="ghost"
          className="h-7 text-[11px] px-2.5 text-muted-foreground hover:text-foreground"
          onClick={() => {
            const w = window.open();
            if (w) {
              w.document.write(htmlContent);
              w.document.close();
            }
          }}
          disabled={!content}
        >
          <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
          Open
        </Button>
      </div>
      <div className="flex-1 overflow-hidden bg-[#0d0d15]">
        <iframe
          srcDoc={htmlContent}
          className="w-full h-full border-0"
          title="Release Preview"
          sandbox="allow-scripts allow-same-origin"
        />
      </div>
    </div>
  );
}