// Shared by the dashboard page (server) and SavedNotice (client). Keep it free of "use client"
// so the server can call isSavedKind; functions exported from a client module can't run on the server.
export const SAVED_MESSAGES = {
  added: "Server added. It's now listed for players.",
  updated: "Changes saved.",
  deleted: "Server deleted.",
} as const;

export type SavedKind = keyof typeof SAVED_MESSAGES;

export function isSavedKind(value: unknown): value is SavedKind {
  return typeof value === "string" && value in SAVED_MESSAGES;
}
