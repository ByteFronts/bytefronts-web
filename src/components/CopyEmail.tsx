"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

// Click copies the email and the button confirms with a pop and a drawn checkmark.
// If the clipboard is blocked it falls back to opening the mail app.
export default function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  return (
    <button
      type="button"
      onClick={copy}
      title="Click to copy"
      className={`inline-flex min-w-[15.5rem] items-center justify-center gap-2 ${className} ${copied ? "anim-pop" : ""}`}
    >
      {copied ? (
        <Check key="ok" size={16} strokeWidth={3} className="draw-check" aria-hidden />
      ) : (
        <Copy size={16} aria-hidden />
      )}
      <span aria-live="polite">{copied ? "Copied to clipboard" : email}</span>
    </button>
  );
}
