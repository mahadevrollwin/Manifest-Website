"use client";

import { useEffect, useMemo, useState } from "react";
import { publishLargeSection } from "@/lib/cms/client-publish";
import { clearDraft, readDraft, saveDraft, type Draft } from "@/lib/cms/draft-store";
import { uploadEmbeddedImages } from "@/lib/cms/embedded-images";
import { isPostLive } from "@/content/posts";
import { ArabicStatusProvider } from "./ArabicStatus";
import { PostPublishing, PostScheduleBadge, SchedulingContext, formatWhen, postKey, type EditorPost } from "./PostPublishing";
import { RichHtmlEditor } from "./RichHtmlEditor";

type Props = {
  sectionPath: string;
  sectionLabel: string;
};

function isImageKey(key: string) {
  return /image|poster|photo|src|logo|video|icon|url/i.test(key) && !/googleReviewsUrl|directionsUrl|mapEmbed|href/i.test(key);
}

function Field({
  label,
  value,
  onChange,
  onUpload,
}: {
  label: string;
  value: unknown;
  onChange: (v: unknown) => void;
  onUpload: (file: File) => Promise<string>;
}) {
  if (typeof value === "boolean") {
    return (
      <label className="flex items-center gap-3 text-sm">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} />
        <span className="font-medium text-olive-deep">{label}</span>
      </label>
    );
  }
  if (typeof value === "number") {
    return (
      <label className="block text-sm">
        <span className="mb-1 block font-medium text-olive-deep">{label}</span>
        <input
          type="number"
          className="w-full border border-olive-deep/20 bg-white px-3 py-2"
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => onChange(e.target.value === "" ? 0 : Number(e.target.value))}
        />
      </label>
    );
  }
  if (typeof value === "string" && label === "html") {
    // Blog post bodies get the visual editor with an HTML code view.
    return <RichHtmlEditor label="Body" value={value} onChange={onChange} onUpload={onUpload} />;
  }
  if (typeof value === "string") {
    const multiline = value.length > 80 || value.includes("\n") || /html|intro|text|description|quote|message|blurb|answer|^a$/i.test(label);
    const image = isImageKey(label);
    return (
      <label className="block text-sm">
        <span className="mb-1 flex flex-wrap items-center justify-between gap-2 font-medium text-olive-deep">
          {label}
          {image && (
            <span className="font-normal text-ink-soft">
              <input
                type="file"
                accept="image/*,video/*"
                className="text-xs"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const url = await onUpload(file);
                  onChange(url);
                }}
              />
            </span>
          )}
        </span>
        {multiline ? (
          <textarea
            className="min-h-28 w-full border border-olive-deep/20 bg-white px-3 py-2 font-mono text-[0.85rem] leading-relaxed"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : (
          <input
            className="w-full border border-olive-deep/20 bg-white px-3 py-2"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
        {image && value && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="mt-2 max-h-32 max-w-full border border-olive-deep/10 object-contain" />
        )}
      </label>
    );
  }
  if (Array.isArray(value)) {
    return (
      <fieldset className="space-y-4 border border-olive-deep/15 p-4">
        <legend className="px-2 text-sm font-semibold text-olive-deep">
          {label}{" "}
          <span className="font-normal text-ink-soft">({value.length})</span>
        </legend>
        {value.map((item, index) => (
          <div key={index} className="space-y-3 border border-dashed border-olive-deep/20 bg-ivory/50 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wide text-ink-soft uppercase">
                Item {index + 1}
                {label === "posts" && <PostScheduleBadge post={item as EditorPost} />}
              </span>
              <button
                type="button"
                className="text-xs text-red-800 underline"
                onClick={() => onChange(value.filter((_, i) => i !== index))}
              >
                Remove
              </button>
            </div>
            <Field
              label={`${label}[${index}]`}
              value={item}
              onChange={(v) => {
                const next = [...value];
                next[index] = v;
                onChange(next);
              }}
              onUpload={onUpload}
            />
            {label === "posts" && (
              <PostPublishing
                index={index}
                post={item as EditorPost}
                onChange={(v) => onChange(value.map((old, i) => (i === index ? v : old)))}
              />
            )}
          </div>
        ))}
        <button
          type="button"
          className="text-sm font-semibold text-olive-deep underline"
          onClick={() => {
            const prototype = value[0];
            const blank =
              typeof prototype === "string"
                ? ""
                : typeof prototype === "number"
                  ? 0
                  : prototype && typeof prototype === "object"
                    ? Object.fromEntries(
                        Object.entries(prototype as object).map(([k, v]) => [
                          k,
                          typeof v === "boolean" ? false : typeof v === "number" ? 0 : Array.isArray(v) ? [] : "",
                        ]),
                      )
                    : "";
            onChange([...value, blank]);
          }}
        >
          Add item
        </button>
      </fieldset>
    );
  }
  if (value && typeof value === "object") {
    // `updatedAt` on a post is stamped automatically on publish, so it is not an editable field;
    // `publishAt` has its own date and time control (PostPublishing).
    const entries = Object.entries(value as Record<string, unknown>).filter(([k]) => k !== "updatedAt" && k !== "publishAt");
    return (
      <fieldset className="space-y-4 border border-olive-deep/15 p-4">
        <legend className="px-2 text-sm font-semibold text-olive-deep">{label}</legend>
        {entries.map(([k, v]) => (
          <Field
            key={k}
            label={k}
            value={v}
            onChange={(next) => onChange({ ...(value as object), [k]: next })}
            onUpload={onUpload}
          />
        ))}
      </fieldset>
    );
  }
  return (
    <p className="text-sm text-ink-soft">
      Unsupported value for <code>{label}</code>
    </p>
  );
}

export function JsonSectionEditor({ sectionPath, sectionLabel }: Props) {
  const [value, setValue] = useState<unknown>(null);
  const [updatedAt, setUpdatedAt] = useState("");
  const [storage, setStorage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "saving" | "saved" | "error">("loading");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [published, setPublished] = useState<string | null>(null);
  const [pendingDraft, setPendingDraft] = useState<Draft | null>(null);
  const [draftFailed, setDraftFailed] = useState(false);
  // Which post's own publish/schedule button was used last, so its result shows next to it.
  const [activePost, setActivePost] = useState<number | null>(null);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 15_000);
    return () => clearInterval(timer);
  }, []);

  // Posts as last published, to tell a post that is on the website now from a new one.
  const publishedPosts = useMemo(() => {
    if (sectionPath !== "posts" || published === null) return new Map<string, EditorPost>();
    return new Map((JSON.parse(published) as EditorPost[]).map((p) => [postKey(p), p]));
  }, [sectionPath, published]);

  // Keep unpublished edits in this browser (debounced) until they are published.
  useEffect(() => {
    // While an older draft waits for Restore/Discard, leave it untouched.
    if (value === null || published === null || pendingDraft) return;
    const timer = setTimeout(() => {
      if (JSON.stringify(value) === published) {
        void clearDraft(sectionPath);
        return;
      }
      void saveDraft(sectionPath, value).then((ok) => setDraftFailed(!ok));
    }, 800);
    return () => clearTimeout(timer);
  }, [value, published, pendingDraft, sectionPath]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setStatus("loading");
      setError("");
      try {
        const res = await fetch(`/api/cms/content/?path=${encodeURIComponent(sectionPath)}`, { cache: "no-store" });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Failed to load");
        if (!cancelled) {
          const draft = await readDraft(sectionPath);
          const publishedJson = JSON.stringify(data.value);
          setPendingDraft(draft && JSON.stringify(draft.value) !== publishedJson ? draft : null);
          setPublished(publishedJson);
          setValue(data.value);
          setUpdatedAt(data.updatedAt || "");
          setStorage(data.storage || "");
          setStatus("idle");
        }
      } catch (e) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : "Failed to load");
          setStatus("error");
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [sectionPath]);

  const title = useMemo(() => sectionLabel, [sectionLabel]);

  async function upload(file: File) {
    if (file.size > 4_000_000) {
      const message = `"${file.name}" is too large (max 4 MB). Resize or compress it first.`;
      setError(message);
      throw new Error(message);
    }
    const body = new FormData();
    body.set("file", file);
    const res = await fetch("/api/cms/upload/", { method: "POST", body });
    const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
    if (!res.ok || !data.url) {
      const message = data.error || `Upload failed (${res.status})`;
      setError(message);
      throw new Error(message);
    }
    return data.url;
  }

  async function publish(fromPost: number | null = null) {
    setActivePost(fromPost);
    setError("");
    setNotice("");
    const scheduled = sectionPath === "posts" ? (value as EditorPost[]).filter((p) => !isPostLive(p, Date.now())) : [];
    const incomplete = scheduled.find((p) => Number.isNaN(Date.parse(p.publishAt!)) || !postKey(p));
    if (incomplete) {
      setError(
        postKey(incomplete)
          ? `Choose a full date and time for the scheduled post "${incomplete.title || incomplete.slug}".`
          : "Give the scheduled post a title first.",
      );
      setStatus("error");
      return;
    }
    const newlyScheduled = scheduled.filter((p) => publishedPosts.get(postKey(p))?.publishAt !== p.publishAt);
    setStatus("saving");
    try {
      // Images pasted straight into a post body can be embedded as huge data: URLs. Upload them as
      // normal image files and use their URLs instead, so the post publishes with every image kept.
      const { value: toPublish, count } = await uploadEmbeddedImages(value, upload, (done, total) =>
        setNotice(`Uploading embedded images (${done} of ${total})…`),
      );
      if (count > 0) setValue(toPublish);
      // Sent compressed and in pieces, so a section of any size gets past the request size limit.
      const data = await publishLargeSection(sectionPath, toPublish, setNotice);
      if (!data.ok) throw new Error(data.error || "Save failed");
      setPublished(JSON.stringify(toPublish));
      void clearDraft(sectionPath);
      setPendingDraft(null);
      setNotice(
        [
          ...newlyScheduled.map((p) => `"${p.title || p.slug}" is scheduled for ${formatWhen(p.publishAt!)}.`),
          count > 0 ? `${count} embedded image${count === 1 ? " was" : "s were"} uploaded and linked.` : "",
        ]
          .filter(Boolean)
          .join(" "),
      );
      setUpdatedAt(data.updatedAt || "");
      setStorage(data.storage || storage);
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 2500);
    } catch (e) {
      setNotice("");
      setError(e instanceof Error ? e.message : "Save failed");
      setStatus("error");
    }
  }

  if (status === "loading" && value === null) {
    return <p className="text-sm text-ink-soft">Loading {title}…</p>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-olive-deep/10 pb-4">
        <div>
          <h1 className="text-2xl text-olive-deep">{title}</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Path <code className="text-xs">{sectionPath}</code>
            {updatedAt && (
              <>
                {" "}
                · Last publish <bdi>{new Date(updatedAt).toLocaleString()}</bdi>
              </>
            )}
            {storage && <> · Storage: {storage}</>}
          </p>
          {storage === "local" && (
            <p className="mt-2 max-w-xl text-sm text-amber-900">
              Local storage only works on your computer. On Vercel, create a <strong>Blob</strong> store (or Redis/KV)
              so publishes survive and appear on the live site.
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => publish()}
          disabled={status === "saving"}
          className="bg-olive-deep px-5 py-2.5 text-sm font-semibold text-ivory disabled:opacity-60"
        >
          {status === "saving" ? "Publishing…" : status === "saved" ? "Published" : "Publish changes"}
        </button>
      </div>
      {pendingDraft && (
        <div className="flex flex-wrap items-center gap-3 border-s-2 border-champagne bg-white px-3 py-2 text-sm text-olive-deep">
          <span>
            You have unpublished changes saved in this browser (<bdi>{new Date(pendingDraft.savedAt).toLocaleString()}</bdi>).
          </span>
          <button
            type="button"
            className="font-semibold underline"
            onClick={() => {
              setValue(pendingDraft.value);
              setPendingDraft(null);
            }}
          >
            Restore them
          </button>
          <button
            type="button"
            className="text-ink-soft underline"
            onClick={() => {
              void clearDraft(sectionPath);
              setPendingDraft(null);
            }}
          >
            Discard
          </button>
        </div>
      )}
      {draftFailed && (
        <p className="text-sm text-amber-900">
          This browser could not keep a backup of your unpublished edits. Keep this tab open until you publish.
        </p>
      )}
      {notice && <p className="text-sm text-ink-soft">{notice}</p>}
      {error && (
        <p role="alert" className="border-s-2 border-champagne ps-3 text-sm text-olive-deep">
          {error}
        </p>
      )}
      {value !== null && (
        <SchedulingContext.Provider value={{ now, publishedPosts, status, notice, error, activePost, publish }}>
          <ArabicStatusProvider enabled={sectionPath === "posts"}>
            <Field label={sectionPath.split(".").at(-1) || sectionPath} value={value} onChange={setValue} onUpload={upload} />
          </ArabicStatusProvider>
        </SchedulingContext.Provider>
      )}
    </div>
  );
}
