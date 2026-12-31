"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { ArabicStatus as Status } from "@/lib/cms/translate-posts";
import { postKey, type EditorPost } from "./PostPublishing";

const TEXT: Record<Status["state"], string> = {
  manual: "Arabic: written by hand. Changes to the English text are not copied to it.",
  ready: "Arabic: translated automatically.",
  working: "Arabic: being translated now…",
  waiting: "Arabic: will be translated in a minute.",
  failed: "Arabic: the translation did not work yet and will be tried again automatically.",
};

const StatusContext = createContext<Record<string, Status>>({});

/** Keeps the Arabic state of the published posts up to date while the posts editor is open. */
export function ArabicStatusProvider({ enabled, children }: { enabled: boolean; children: React.ReactNode }) {
  const [statuses, setStatuses] = useState<Record<string, Status>>({});
  useEffect(() => {
    if (!enabled) return;
    let stopped = false;
    const load = async () => {
      if (document.hidden) return;
      const data = await fetch("/api/cms/translate/?status=1", { cache: "no-store" })
        .then((res) => (res.ok ? (res.json() as Promise<{ posts: Record<string, Status> }>) : null))
        .catch(() => null);
      if (data && !stopped) setStatuses(data.posts);
    };
    void load();
    const timer = setInterval(load, 30_000);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [enabled]);
  return <StatusContext.Provider value={statuses}>{children}</StatusContext.Provider>;
}

export function ArabicStatus({ post }: { post: EditorPost }) {
  const status = useContext(StatusContext)[postKey(post)];
  if (!status) return <p className="text-ink-soft">Arabic: translated automatically after you publish or schedule.</p>;
  return (
    <p className={status.state === "failed" ? "text-amber-900" : "text-ink-soft"}>
      {TEXT[status.state]}
      {status.error && <span className="mt-1 block text-xs break-words">Reason: {status.error}</span>}
    </p>
  );
}
