import sanitizeHtml from "sanitize-html";

/** Hosts whose players may be embedded in a blog post with an <iframe>. */
const TRUSTED_EMBED_HOSTS = [
  "www.youtube.com",
  "youtube.com",
  "www.youtube-nocookie.com",
  "player.vimeo.com",
  "www.google.com",
  "maps.google.com",
  "www.loom.com",
  "open.spotify.com",
  "www.instagram.com",
  "www.linkedin.com",
  "platform.twitter.com",
];

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    "h1", "h2", "h3", "h4", "h5", "h6",
    "p", "br", "hr", "blockquote", "pre", "code", "div", "span",
    "strong", "b", "em", "i", "u", "s", "sub", "sup", "small", "mark",
    "a", "ul", "ol", "li",
    "img", "figure", "figcaption", "picture", "source",
    "table", "caption", "colgroup", "col", "thead", "tbody", "tfoot", "tr", "th", "td",
    "iframe", "video",
  ],
  allowedAttributes: {
    "*": ["class", "id", "dir", "lang", "title", "style"],
    a: ["href", "target", "rel", "name"],
    img: ["src", "srcset", "sizes", "alt", "width", "height", "loading", "decoding"],
    source: ["src", "srcset", "type", "media", "sizes"],
    video: ["src", "poster", "controls", "muted", "loop", "playsinline", "preload", "width", "height"],
    iframe: ["src", "width", "height", "allow", "allowfullscreen", "frameborder", "loading", "referrerpolicy", "title"],
    ol: ["start", "reversed", "type"],
    th: ["colspan", "rowspan", "scope", "align"],
    td: ["colspan", "rowspan", "align"],
    col: ["span"],
    colgroup: ["span"],
  },
  // Inline styles are kept only for harmless layout properties, so pasted tables keep their look.
  allowedStyles: {
    "*": {
      "text-align": [/^(left|right|center|justify|start|end)$/],
      width: [/^\d+(\.\d+)?(px|%|em|rem)$/],
      "max-width": [/^\d+(\.\d+)?(px|%|em|rem)$/],
      "vertical-align": [/^(top|middle|bottom|baseline)$/],
      "font-weight": [/^(normal|bold|[1-9]00)$/],
      "font-style": [/^(normal|italic)$/],
    },
  },
  allowedSchemes: ["http", "https", "mailto", "tel"],
  allowedSchemesByTag: { img: ["http", "https", "data"], iframe: ["https"], video: ["https"], source: ["https"] },
  allowedSchemesAppliedToAttributes: ["href", "src", "cite", "poster"],
  allowProtocolRelative: false,
  allowedIframeHostnames: TRUSTED_EMBED_HOSTS,
  allowIframeRelativeUrls: false,
  transformTags: {
    // Links that open a new tab must not hand the article window to the target site.
    a: (tagName, attribs) => {
      if (attribs.target === "_blank") {
        const rel = new Set((attribs.rel || "").split(/\s+/).filter(Boolean));
        rel.add("noopener");
        rel.add("noreferrer");
        return { tagName, attribs: { ...attribs, rel: [...rel].join(" ") } };
      }
      return { tagName, attribs };
    },
    iframe: (tagName, attribs) => ({ tagName, attribs: { loading: "lazy", ...attribs } }),
  },
  // An iframe whose source was not a trusted embed host is removed instead of left empty.
  exclusiveFilter: (frame) => frame.tag === "iframe" && !frame.attribs.src,
  // Unknown elements disappear but their text stays; script/style content is dropped entirely.
  disallowedTagsMode: "discard",
  nonTextTags: ["script", "style", "textarea", "option", "noscript"],
};

/**
 * Cleans CMS-authored blog HTML against an allowlist before it is rendered on the public site.
 *
 * Cached by its input: parsing inline `style` attributes (common in text pasted from Word) runs
 * postcss, which calls Math.random(). Next.js refuses random values while prerendering unless they
 * come from a cached function, so without this the article page errors at build and on request.
 */
export async function sanitizePostHtml(html: string): Promise<string> {
  // The cache key is built from the arguments, and React refuses a string over ~1M characters as a
  // direct argument ("Maximum array nesting exceeded"), which broke very long posts. Wrapped in an
  // object, the same string is accepted.
  return sanitizeCached({ html: html || "" });
}

async function sanitizeCached(input: { html: string }): Promise<string> {
  "use cache";
  return sanitizeHtml(input.html, SANITIZE_OPTIONS);
}
