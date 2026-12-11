"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  Bold,
  CodeXml,
  Eye,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  Link2Off,
  List,
  ListOrdered,
  Minus,
  Quote,
  Redo2,
  Undo2,
} from "lucide-react";

type Mode = "visual" | "code";
type Panel = "none" | "image" | "link";

const BLOCK_OPTIONS = [
  { tag: "p", label: "Paragraph" },
  { tag: "h1", label: "Heading 1" },
  { tag: "h2", label: "Heading 2" },
  { tag: "h3", label: "Heading 3" },
  { tag: "h4", label: "Heading 4" },
] as const;
const BLOCK_TAGS = new Set(["p", "h1", "h2", "h3", "h4", "h5", "h6", "blockquote", "li", "pre", "div"]);

/**
 * Strips anything that could run script inside the admin page before HTML is shown in the
 * visual editor. The public article is sanitized again on the server with a full allowlist.
 */
function cleanForEditing(html: string): string {
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, "text/html");
  doc.querySelectorAll("script, style, object, embed, link, meta, base, form").forEach((el) => el.remove());
  doc.querySelectorAll("*").forEach((el) => {
    for (const attr of [...el.attributes]) {
      const name = attr.name.toLowerCase();
      const val = attr.value.trim().toLowerCase();
      if (name.startsWith("on")) el.removeAttribute(attr.name);
      else if ((name === "href" || name === "src" || name === "action" || name === "formaction") && /^(javascript|vbscript):/.test(val))
        el.removeAttribute(attr.name);
      else if (name === "srcdoc") el.removeAttribute(attr.name);
    }
  });
  return doc.body.innerHTML;
}

function escapeAttr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function ToolButton({
  label,
  onClick,
  active,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  active?: boolean;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={disabled}
      // Keep the editor's text selection when a toolbar button is pressed.
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={`inline-flex size-8 items-center justify-center border text-olive-deep transition-colors disabled:opacity-40 ${
        active ? "border-olive-deep bg-olive-deep text-ivory" : "border-transparent hover:border-olive-deep/20 hover:bg-ivory"
      }`}
    >
      {children}
    </button>
  );
}

/** Visual + HTML source editor for a blog post body. Stores plain HTML, the same shape as before. */
export function RichHtmlEditor({
  label,
  value,
  onChange,
  onUpload,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  onUpload: (file: File) => Promise<string>;
}) {
  const [mode, setMode] = useState<Mode>("visual");
  const [panel, setPanel] = useState<Panel>("none");
  const [block, setBlock] = useState("p");
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [linkNewTab, setLinkNewTab] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const editorRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const savedRange = useRef<Range | null>(null);
  // The last HTML this editor emitted; any other incoming value is an outside change to load.
  const lastEmitted = useRef<string | null>(null);

  // Load the stored HTML into the visual editor when it mounts, when returning from code view,
  // and when the value is replaced from outside (e.g. a post above this one is removed).
  useEffect(() => {
    const el = editorRef.current;
    if (mode !== "visual" || !el) return;
    if (lastEmitted.current === value && el.innerHTML !== "") return;
    el.innerHTML = cleanForEditing(value);
    lastEmitted.current = value;
  }, [value, mode]);

  const emit = useCallback(() => {
    const el = editorRef.current;
    if (!el) return;
    const html = el.innerHTML;
    lastEmitted.current = html;
    onChange(html);
  }, [onChange]);

  // Reflect the block type under the caret in the style dropdown.
  useEffect(() => {
    const onSelection = () => {
      const el = editorRef.current;
      const sel = document.getSelection();
      if (!el || !sel || sel.rangeCount === 0 || !el.contains(sel.anchorNode)) return;
      // Remember the caret so toolbar actions apply where the author was typing.
      savedRange.current = sel.getRangeAt(0).cloneRange();
      let node: Node | null = sel.anchorNode;
      while (node && node !== el) {
        if (node instanceof HTMLElement && BLOCK_TAGS.has(node.tagName.toLowerCase())) {
          setBlock(node.tagName.toLowerCase());
          return;
        }
        node = node.parentNode;
      }
      setBlock("p");
    };
    document.addEventListener("selectionchange", onSelection);
    return () => document.removeEventListener("selectionchange", onSelection);
  }, []);

  function saveSelection() {
    const el = editorRef.current;
    const sel = document.getSelection();
    if (el && sel && sel.rangeCount > 0 && el.contains(sel.anchorNode)) savedRange.current = sel.getRangeAt(0).cloneRange();
  }

  function restoreSelection() {
    const el = editorRef.current;
    if (!el) return;
    el.focus();
    const sel = document.getSelection();
    if (!sel) return;
    sel.removeAllRanges();
    if (savedRange.current && el.contains(savedRange.current.startContainer)) {
      sel.addRange(savedRange.current);
    } else {
      // No caret yet: insert at the end of the body.
      const range = document.createRange();
      range.selectNodeContents(el);
      range.collapse(false);
      sel.addRange(range);
    }
  }

  function exec(command: string, arg?: string) {
    editorRef.current?.focus();
    document.execCommand("defaultParagraphSeparator", false, "p");
    document.execCommand(command, false, arg);
    emit();
  }

  function applyBlock(tag: string) {
    exec("formatBlock", `<${tag}>`);
    setBlock(tag);
  }

  function openPanel(next: Panel) {
    saveSelection();
    setMessage("");
    if (next === "link") {
      const anchor = document.getSelection()?.anchorNode?.parentElement?.closest("a");
      setLinkUrl(anchor?.getAttribute("href") || "");
      setLinkNewTab(anchor?.getAttribute("target") === "_blank");
    }
    setPanel(panel === next ? "none" : next);
  }

  async function uploadImage(file: File) {
    setBusy(true);
    setMessage("");
    try {
      const url = await onUpload(file);
      setImageUrl(url);
      if (!imageAlt) setImageAlt(file.name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " "));
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  /** Upload image files that were pasted or dropped into the body and insert them at the caret. */
  async function insertImageFiles(files: File[]) {
    setBusy(true);
    setMessage("");
    try {
      for (const file of files) {
        const url = await onUpload(file);
        restoreSelection();
        exec("insertHTML", `<img src="${escapeAttr(url)}" alt="" loading="lazy" />`);
      }
      setMessage("Image added. Add a short description (alt text) in Code view if it matters for SEO.");
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  /** Pasted HTML (e.g. from Word or a web page) can carry images as data: URLs; upload them instead. */
  async function uploadEmbeddedImages() {
    const el = editorRef.current;
    if (!el) return;
    const embedded = [...el.querySelectorAll<HTMLImageElement>('img[src^="data:"]')];
    if (embedded.length === 0) return;
    setBusy(true);
    setMessage("Uploading pasted images…");
    try {
      for (const [i, img] of embedded.entries()) {
        const blob = await (await fetch(img.src)).blob();
        const ext = (blob.type.split("/")[1] || "png").replace(/[^a-z0-9]/gi, "");
        const url = await onUpload(new File([blob], `pasted-image-${i + 1}.${ext}`, { type: blob.type }));
        img.src = url;
        img.setAttribute("loading", "lazy");
      }
      setMessage("");
    } catch (e) {
      embedded.forEach((img) => img.src.startsWith("data:") && img.remove());
      setMessage(`Pasted image removed: ${e instanceof Error ? e.message : "upload failed"}. Use Insert image instead.`);
    } finally {
      setBusy(false);
      emit();
    }
  }

  function insertImage() {
    const url = imageUrl.trim();
    if (!url) {
      setMessage("Upload an image or paste its URL first.");
      return;
    }
    restoreSelection();
    exec("insertHTML", `<img src="${escapeAttr(url)}" alt="${escapeAttr(imageAlt.trim())}" loading="lazy" />`);
    setImageUrl("");
    setImageAlt("");
    setPanel("none");
  }

  function applyLink() {
    const url = linkUrl.trim();
    restoreSelection();
    if (!url) {
      exec("unlink");
    } else {
      const sel = document.getSelection();
      if (sel && sel.isCollapsed) {
        exec("insertHTML", `<a href="${escapeAttr(url)}">${url.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</a>`);
      } else {
        exec("createLink", url);
      }
      // Set or clear the new-tab target on the link under the caret.
      const anchor = document.getSelection()?.anchorNode?.parentElement?.closest("a");
      if (anchor && editorRef.current?.contains(anchor)) {
        if (linkNewTab) {
          anchor.setAttribute("target", "_blank");
          anchor.setAttribute("rel", "noopener noreferrer");
        } else {
          anchor.removeAttribute("target");
          anchor.removeAttribute("rel");
        }
        emit();
      }
    }
    setPanel("none");
  }

  function switchMode(next: Mode) {
    if (next === mode) return;
    if (mode === "visual") emit();
    setPanel("none");
    setMode(next);
  }

  const visual = mode === "visual";

  return (
    <div className="block text-sm">
      <span className="mb-1 flex flex-wrap items-center justify-between gap-2 font-medium text-olive-deep">
        {label}
        <span className="inline-flex border border-olive-deep/20 bg-white text-xs" role="tablist" aria-label="Editor mode">
          <button
            type="button"
            role="tab"
            aria-selected={visual}
            onClick={() => switchMode("visual")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 ${visual ? "bg-olive-deep text-ivory" : "text-olive-deep"}`}
          >
            <Eye className="size-3.5" /> Visual
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!visual}
            onClick={() => switchMode("code")}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 ${!visual ? "bg-olive-deep text-ivory" : "text-olive-deep"}`}
          >
            <CodeXml className="size-3.5" /> Code view
          </button>
        </span>
      </span>

      <div className="border border-olive-deep/20 bg-white">
        {visual && (
          <div className="sticky top-0 z-10 flex flex-wrap items-center gap-1 border-b border-olive-deep/15 bg-white/95 p-1.5 backdrop-blur">
            <select
              aria-label="Text style"
              value={BLOCK_OPTIONS.some((o) => o.tag === block) ? block : ""}
              onMouseDown={saveSelection}
              onChange={(e) => {
                restoreSelection();
                applyBlock(e.target.value);
              }}
              className="h-8 border border-olive-deep/20 bg-white px-2 text-sm"
            >
              {!BLOCK_OPTIONS.some((o) => o.tag === block) && <option value="">—</option>}
              {BLOCK_OPTIONS.map((o) => (
                <option key={o.tag} value={o.tag}>
                  {o.label}
                </option>
              ))}
            </select>
            <span className="mx-1 h-5 w-px bg-olive-deep/15" />
            <ToolButton label="Bold" onClick={() => exec("bold")}>
              <Bold className="size-4" />
            </ToolButton>
            <ToolButton label="Italic" onClick={() => exec("italic")}>
              <Italic className="size-4" />
            </ToolButton>
            <ToolButton label="Bulleted list" onClick={() => exec("insertUnorderedList")}>
              <List className="size-4" />
            </ToolButton>
            <ToolButton label="Numbered list" onClick={() => exec("insertOrderedList")}>
              <ListOrdered className="size-4" />
            </ToolButton>
            <ToolButton label="Quote" onClick={() => applyBlock("blockquote")}>
              <Quote className="size-4" />
            </ToolButton>
            <ToolButton label="Divider" onClick={() => exec("insertHorizontalRule")}>
              <Minus className="size-4" />
            </ToolButton>
            <span className="mx-1 h-5 w-px bg-olive-deep/15" />
            <ToolButton label="Link" active={panel === "link"} onClick={() => openPanel("link")}>
              <LinkIcon className="size-4" />
            </ToolButton>
            <ToolButton label="Remove link" onClick={() => exec("unlink")}>
              <Link2Off className="size-4" />
            </ToolButton>
            <ToolButton label="Insert image" active={panel === "image"} onClick={() => openPanel("image")}>
              <ImagePlus className="size-4" />
            </ToolButton>
            <span className="mx-1 h-5 w-px bg-olive-deep/15" />
            <ToolButton label="Undo" onClick={() => exec("undo")}>
              <Undo2 className="size-4" />
            </ToolButton>
            <ToolButton label="Redo" onClick={() => exec("redo")}>
              <Redo2 className="size-4" />
            </ToolButton>
          </div>
        )}

        {visual && panel === "image" && (
          <div className="flex flex-wrap items-end gap-3 border-b border-olive-deep/15 bg-ivory/60 p-3">
            <label className="text-xs">
              <span className="mb-1 block font-medium">Upload</span>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                disabled={busy}
                className="text-xs"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) uploadImage(file);
                }}
              />
            </label>
            <label className="min-w-48 flex-1 text-xs">
              <span className="mb-1 block font-medium">…or image URL</span>
              <input
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://… or /images/…"
                className="w-full border border-olive-deep/20 bg-white px-2 py-1.5"
              />
            </label>
            <label className="min-w-48 flex-1 text-xs">
              <span className="mb-1 block font-medium">Alt text (describe the image)</span>
              <input
                value={imageAlt}
                onChange={(e) => setImageAlt(e.target.value)}
                className="w-full border border-olive-deep/20 bg-white px-2 py-1.5"
              />
            </label>
            <button
              type="button"
              onClick={insertImage}
              disabled={busy}
              className="bg-olive-deep px-4 py-2 text-xs font-semibold text-ivory disabled:opacity-60"
            >
              {busy ? "Uploading…" : "Insert image"}
            </button>
            {imageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imageUrl} alt="" className="h-14 w-auto border border-olive-deep/10 object-contain" />
            )}
          </div>
        )}

        {visual && panel === "link" && (
          <div className="flex flex-wrap items-end gap-3 border-b border-olive-deep/15 bg-ivory/60 p-3">
            <label className="min-w-64 flex-1 text-xs">
              <span className="mb-1 block font-medium">Link URL (leave empty to remove)</span>
              <input
                autoFocus
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    applyLink();
                  }
                }}
                placeholder="/services/… or https://…"
                className="w-full border border-olive-deep/20 bg-white px-2 py-1.5"
              />
            </label>
            <label className="flex items-center gap-2 text-xs">
              <input type="checkbox" checked={linkNewTab} onChange={(e) => setLinkNewTab(e.target.checked)} />
              Open in new tab
            </label>
            <button type="button" onClick={applyLink} className="bg-olive-deep px-4 py-2 text-xs font-semibold text-ivory">
              Apply link
            </button>
          </div>
        )}

        {message && <p className="border-b border-olive-deep/15 px-3 py-2 text-xs text-red-800">{message}</p>}

        {visual ? (
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            role="textbox"
            aria-multiline="true"
            aria-label={label}
            onInput={emit}
            onPaste={(e) => {
              const files = [...e.clipboardData.files].filter((f) => f.type.startsWith("image/"));
              if (files.length > 0) {
                e.preventDefault();
                saveSelection();
                insertImageFiles(files);
              } else {
                setTimeout(uploadEmbeddedImages, 0);
              }
            }}
            onDrop={(e) => {
              const files = [...e.dataTransfer.files].filter((f) => f.type.startsWith("image/"));
              if (files.length === 0) return;
              e.preventDefault();
              const range = document.caretRangeFromPoint?.(e.clientX, e.clientY);
              if (range) savedRange.current = range;
              insertImageFiles(files);
            }}
            onBlur={saveSelection}
            className="prose-luxe max-h-[70vh] min-h-64 overflow-y-auto px-5 py-4 outline-none focus:bg-ivory/30"
          />
        ) : (
          <textarea
            aria-label={`${label} HTML source`}
            spellCheck={false}
            className="block min-h-[28rem] w-full resize-y bg-[#1f2420] px-4 py-3 font-mono text-[0.8rem] leading-relaxed text-[#e9e4d6] outline-none"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        )}
      </div>
      <p className="mt-1 text-xs text-ink-soft">
        {visual
          ? "Use Code view to paste raw HTML such as tables or embeds (YouTube, Vimeo, Google Maps). Unsafe code is removed on the live site."
          : "Editing raw HTML. Scripts, event handlers and iframes from untrusted sites are removed on the live site."}
      </p>
    </div>
  );
}
