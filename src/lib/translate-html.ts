import sanitizeHtml from "sanitize-html";

/**
 * Splits post HTML into plain sentences for translation and puts the translated ones back.
 *
 * The translator never sees the page structure: headings, lists, tables, images and link addresses stay
 * exactly as they are in the English post. Bold text and links inside a sentence are sent as numbered
 * markers (<t1>…</t1>) so they can move with the words they belong to.
 */

const INLINE = new Set(["strong", "b", "em", "i", "u", "s", "sub", "sup", "small", "mark", "code", "a"]);

/** Same content without the styling that text pasted from Word carries (often megabytes of it). */
function toSemanticHtml(html: string) {
  const clean = sanitizeHtml(html, {
    allowedTags: [
      "h1", "h2", "h3", "h4", "h5", "h6", "p", "div", "br", "hr", "blockquote", "pre", "ul", "ol", "li",
      "img", "figure", "figcaption", "picture", "source", "iframe", "video",
      "table", "caption", "thead", "tbody", "tfoot", "tr", "th", "td",
      ...INLINE,
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "srcset", "sizes", "alt", "width", "height", "loading", "decoding"],
      source: ["src", "srcset", "type", "media", "sizes"],
      video: ["src", "poster", "controls", "muted", "loop", "playsinline", "preload", "width", "height"],
      iframe: ["src", "width", "height", "allow", "allowfullscreen", "loading", "referrerpolicy"],
      ol: ["start", "reversed", "type"],
      th: ["colspan", "rowspan", "scope"],
      td: ["colspan", "rowspan"],
    },
    allowedSchemesByTag: { img: ["http", "https", "data"] },
  });
  let out = clean.replace(/&nbsp;|\u00a0/g, " ").replace(/\s+/g, " ");
  // Word splits one bold phrase into several; join them and drop formatting around nothing.
  for (let before = ""; before !== out; ) {
    before = out;
    out = out
      .replace(/<\/(strong|b|em|i|u|s)>( ?)<\1>/g, "$2")
      .replace(/<(strong|b|em|i|u|s|sub|sup|small|mark|code|a)(?: [^>]*)?>( ?)<\/\1>/g, "$2");
  }
  return out;
}

export type HtmlSegments = {
  texts: string[];
  /** Rebuilds the HTML from the translated texts, in the same order. */
  join: (translated: string[]) => string;
};

export function splitHtml(html: string): HtmlSegments {
  const parts: ({ raw: string } | { text: number; tags: string[]; lead: string; tail: string })[] = [];
  const texts: string[] = [];
  let run: string[] = [];

  const flush = () => {
    const joined = run.join("");
    run = [];
    // Nothing to translate in spaces, numbers and punctuation.
    if (!/\p{L}/u.test(joined.replace(/<[^>]*>|&\w+;/g, ""))) {
      parts.push({ raw: joined });
      return;
    }
    const tags: string[] = [];
    const open: number[] = [];
    const text = joined.replace(/<(\/?)[^>]*>/g, (tag, close: string) => {
      if (close) return `</t${open.pop() ?? 0}>`;
      tags.push(tag);
      open.push(tags.length);
      return `<t${tags.length}>`;
    });
    parts.push({ text: texts.length, tags, lead: /^ /.test(text) ? " " : "", tail: / $/.test(text) ? " " : "" });
    texts.push(text.trim());
  };

  for (const token of toSemanticHtml(html).match(/<[^>]*>|[^<]+/g) ?? []) {
    const name = /^<\/?([a-z0-9]+)/i.exec(token)?.[1]?.toLowerCase();
    if (!name || INLINE.has(name)) {
      run.push(token);
      continue;
    }
    flush();
    const alt = name === "img" ? / alt="([^"]*\p{L}[^"]*)"/u.exec(token) : null;
    if (alt) {
      // The picture description is translated too.
      const at = alt.index + ' alt="'.length;
      parts.push({ raw: token.slice(0, at) }, { text: texts.length, tags: [], lead: "", tail: "" }, { raw: token.slice(at + alt[1]!.length) });
      texts.push(alt[1]!);
    } else {
      parts.push({ raw: token });
    }
  }
  flush();

  return {
    texts,
    join: (translated) =>
      parts
        .map((part) => {
          if ("raw" in part) return part.raw;
          const text = escapeText(translated[part.text] ?? "").replace(/<(\/?)t(\d+)>/g, (_, close: string, n: string) => {
            const tag = part.tags[Number(n) - 1];
            if (!tag) return "";
            return close ? `</${/^<([a-z0-9]+)/i.exec(tag)![1]}>` : tag;
          });
          return part.lead + text + part.tail;
        })
        .join(""),
  };
}

/** Escapes everything the translator wrote except the numbered markers. */
function escapeText(text: string) {
  return text
    .replace(/&(?!(?:[a-z]+|#\d+|#x[0-9a-f]+);)/gi, "&amp;")
    .replace(/<(?!\/?t\d+>)/g, "&lt;")
    .replace(/(<\/?t\d+)?>/g, (m, tag) => (tag ? m : "&gt;"))
    .replace(/"/g, "&quot;");
}

/** Whether the translation kept every marker of the source, each opened and closed in a valid order. */
export function markersMatch(source: string, translated: string) {
  const markers = (s: string) => s.match(/<\/?t\d+>/g) ?? [];
  const got = markers(translated);
  if ([...markers(source)].sort().join() !== [...got].sort().join()) return false;
  const open: string[] = [];
  for (const m of got) {
    if (!m.startsWith("</")) open.push(m.slice(1));
    else if (open.pop() !== m.slice(2)) return false;
  }
  return open.length === 0;
}

export function stripMarkers(text: string) {
  return text.replace(/<\/?t\d+>/g, "");
}
