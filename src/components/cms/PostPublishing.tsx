"use client";

import { createContext, useContext } from "react";
import { isPostLive, slugify } from "@/content/posts";
import { ArabicStatus } from "./ArabicStatus";

export type EditorPost = { slug?: string; title?: string; date?: string; publishAt?: string };

/** `publishAt` while "Schedule" is chosen but the date or time is still incomplete. Never published. */
const INCOMPLETE = "incomplete";

type Scheduling = {
  now: number;
  /** Posts as last published, by postKey. */
  publishedPosts: Map<string, EditorPost>;
  status: "idle" | "loading" | "saving" | "saved" | "error";
  notice: string;
  error: string;
  activePost: number | null;
  publish: (fromPost: number) => void;
};

export const SchedulingContext = createContext<Scheduling | null>(null);

/** The slug a post is published under (derived from the title while the slug is empty). */
export function postKey(post: EditorPost) {
  return slugify(post.slug || "") || slugify(post.title || "");
}

export function formatWhen(iso: string, timeZone?: string) {
  return new Date(iso).toLocaleString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone,
  });
}

const pad = (n: number, width = 2) => String(n).padStart(width, "0");

/** Value of a datetime-local input (`YYYY-MM-DDTHH:mm`) in the browser's time zone. */
function toLocalInput(d: Date) {
  if (Number.isNaN(d.getTime())) return "";
  return `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export function PostScheduleBadge({ post }: { post: EditorPost }) {
  const ctx = useContext(SchedulingContext);
  if (!ctx || isPostLive(post, ctx.now)) return null;
  return (
    <span className="bg-champagne px-2 py-0.5 text-olive-deep normal-case">
      Scheduled{post.publishAt !== INCOMPLETE && <>: {formatWhen(post.publishAt!)}</>}
    </span>
  );
}

/** "Publish now" or "Schedule for later", with the date and time, for one blog post. */
export function PostPublishing({
  index,
  post,
  onChange,
}: {
  index: number;
  post: EditorPost;
  onChange: (post: EditorPost) => void;
}) {
  const ctx = useContext(SchedulingContext);
  if (!ctx) return null;
  const { now, publishedPosts, status, notice, error, activePost, publish } = ctx;

  const before = publishedPosts.get(postKey(post));
  const liveNow = Boolean(before && isPostLive(before, now));
  // A schedule that has already run is simply a published post.
  const scheduling = Boolean(post.publishAt) && !(liveNow && before?.publishAt === post.publishAt);
  const complete = scheduling && post.publishAt !== INCOMPLETE;
  const past = complete && isPostLive(post, now);
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  function setSchedule(local: string) {
    const when = new Date(local);
    if (Number.isNaN(when.getTime())) onChange({ ...post, publishAt: INCOMPLETE });
    // The date shown on the article follows the day it goes live.
    else onChange({ ...post, publishAt: when.toISOString(), date: local.slice(0, 10) });
  }

  /** Schedules the post this many minutes from now, rounded up to a whole minute. */
  function scheduleIn(minutes: number) {
    setSchedule(toLocalInput(new Date(Math.ceil(Date.now() / 60_000 + minutes) * 60_000)));
  }

  function scheduleTomorrow() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(9, 0, 0, 0);
    setSchedule(toLocalInput(tomorrow));
  }

  const shortcuts: [string, () => void][] = [
    ["In 30 minutes", () => scheduleIn(30)],
    ["In 1 hour", () => scheduleIn(60)],
    ["In 3 hours", () => scheduleIn(180)],
    ["Tomorrow 9:00 AM", scheduleTomorrow],
  ];

  function choosePublish() {
    const { publishAt: _removed, ...rest } = post;
    void _removed;
    const today = toLocalInput(new Date(now)).slice(0, 10);
    onChange({ ...rest, date: (liveNow && before?.date) || today });
  }

  const saving = status === "saving";
  return (
    <fieldset className="space-y-3 border border-olive-deep/15 bg-white p-4 text-sm">
      <legend className="px-2 font-semibold text-olive-deep">Publishing</legend>
      <div className="flex flex-wrap gap-x-6 gap-y-2">
        <label className="flex items-center gap-2">
          <input
            type="radio"
            name={`publishing-${index}`}
            checked={!scheduling}
            onChange={choosePublish}
          />
          {liveNow ? "Published" : "Publish now"}
        </label>
        <label className="flex items-center gap-2">
          <input type="radio" name={`publishing-${index}`} checked={scheduling} onChange={() => scheduleIn(30)} />
          Schedule for later
        </label>
      </div>
      {scheduling && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            {shortcuts.map(([label, choose]) => (
              <button
                key={label}
                type="button"
                onClick={choose}
                className="border border-olive-deep/20 px-3 py-1.5 text-olive-deep hover:border-champagne"
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-ink-soft">Or pick any date and time, including later today.</p>
          <label className="block">
            <span className="mb-1 block font-medium text-olive-deep">Go live on (your time, {timeZone})</span>
            <input
              type="datetime-local"
              className="border border-olive-deep/20 bg-white px-3 py-2"
              value={complete ? toLocalInput(new Date(post.publishAt!)) : ""}
              onChange={(e) => setSchedule(e.target.value)}
            />
          </label>
          {complete && !past && timeZone !== "Asia/Dubai" && (
            <p className="text-ink-soft">Dubai time: {formatWhen(post.publishAt!, "Asia/Dubai")}</p>
          )}
          {past && <p className="text-amber-900">This time has already passed, so the post will go live right away.</p>}
          {complete && !past && liveNow && (
            <p className="text-amber-900">This post is on the website now. Scheduling it hides it until this time.</p>
          )}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => publish(index)}
          disabled={saving}
          className="bg-olive-deep px-5 py-2.5 font-semibold text-ivory disabled:opacity-60"
        >
          {saving ? "Saving…" : scheduling && !past ? "Schedule post" : liveNow ? "Publish changes" : "Publish post"}
        </button>
        <span className="text-ink-soft">Saves every change on this page.</span>
      </div>
      <ArabicStatus post={post} />
      {activePost === index && (error || notice || status === "saved") && (
        <p role="status" className={error ? "text-amber-900" : "text-olive-deep"}>
          {error || notice || "Published."}
        </p>
      )}
    </fieldset>
  );
}
