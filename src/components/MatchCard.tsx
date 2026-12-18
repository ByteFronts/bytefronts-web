"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { useCountUp } from "./useCountUp";

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type Tag = { text: string; active?: boolean };

// Interactive match preview: click tags to toggle them and watch the match
// score react; the card also tilts toward the pointer.
export default function MatchCard({
  label,
  name,
  subtitle,
  match,
  tags,
  avatar = "discord",
}: {
  label: string;
  name: string;
  subtitle: string;
  match: number;
  tags: Tag[];
  avatar?: "discord" | "brand";
}) {
  const [active, setActive] = useState(() => new Set(tags.filter((t) => t.active).map((t) => t.text)));
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [bump, setBump] = useState(0);

  const initial = tags.filter((t) => t.active).length;
  const target = Math.max(40, Math.min(99, match + (active.size - initial) * 3));
  const score = useCountUp(target, Math.max(0, target - 35));

  const toggle = (text: string) => {
    setActive((prev) => {
      const next = new Set(prev);
      if (next.has(text)) next.delete(text);
      else next.add(text);
      return next;
    });
    setBump((b) => b + 1);
  };

  return (
    <div className="anim-swap">
      <p className="mb-2 text-xs text-muted-foreground">{label}</p>
      <Card
        className="gap-0 bg-surface p-4"
        style={{
          transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transition: "transform 0.15s ease-out",
        }}
        onPointerMove={(e) => {
          if (reducedMotion()) return;
          const r = e.currentTarget.getBoundingClientRect();
          setTilt({
            x: ((e.clientX - r.left) / r.width - 0.5) * 8,
            y: -((e.clientY - r.top) / r.height - 0.5) * 8,
          });
        }}
        onPointerLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden
            className={`h-9 w-9 shrink-0 rounded-full ${avatar === "brand" ? "bg-primary" : "bg-discord"}`}
          />
          <div className="min-w-0 flex-1">
            <p className="truncate font-display font-semibold">{name}</p>
            <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
          </div>
          <Badge key={bump} variant="secondary" className="anim-pop tabular-nums text-primary" aria-live="polite">
            {score}% match
          </Badge>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {tags.map((t, i) => {
            const on = active.has(t.text);
            return (
              <button
                key={t.text}
                type="button"
                aria-pressed={on}
                style={{ animationDelay: `${150 + i * 90}ms` }}
                onClick={() => toggle(t.text)}
                className={`anim-tag-in inline-flex h-6 cursor-pointer items-center rounded-full border px-2.5 text-xs font-medium transition-colors ${
                  on
                    ? "border-transparent bg-primary text-primary-foreground hover:bg-primary/85"
                    : "border-border bg-transparent text-foreground/80 hover:bg-secondary"
                }`}
              >
                {t.text}
              </button>
            );
          })}
        </div>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-secondary">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-500 ease-out"
            style={{ width: `${score}%` }}
          />
        </div>
      </Card>
    </div>
  );
}
