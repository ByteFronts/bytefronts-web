"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

// Copies a server address. The address stays on the button the whole time (so the width
// never jumps); only the icon swaps to a tick, and screen readers hear "Copied".
export default function CopyAddress({ address, className }: { address: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be blocked; the address is still visible to copy by hand.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-2.5 font-mono text-sm text-primary transition-colors outline-none hover:bg-secondary focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
        className,
      )}
      aria-label={`Copy server address ${address}`}
    >
      {address}
      <span className="relative size-4 shrink-0" aria-hidden>
        <Copy className={cn("absolute inset-0 size-4 transition-all", copied && "scale-50 opacity-0")} />
        <Check className={cn("absolute inset-0 size-4 transition-all", !copied && "scale-50 opacity-0")} />
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
