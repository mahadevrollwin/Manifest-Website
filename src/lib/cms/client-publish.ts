import { publishCmsSectionStaged, type PublishResult } from "./actions";

/** Each piece stays well under Vercel's 4.5 MB request limit. */
const PIECE_BYTES = 3_000_000;

async function gzip(text: string): Promise<Uint8Array> {
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/**
 * Publishes a CMS section of any size: the JSON is gzip-compressed in the browser, sent in pieces
 * to /api/cms/stage/, then published from those pieces on the server.
 */
export async function publishLargeSection(
  sectionPath: string,
  value: unknown,
  onProgress?: (message: string) => void,
): Promise<PublishResult> {
  const packed = await gzip(JSON.stringify(value));
  const total = Math.max(1, Math.ceil(packed.length / PIECE_BYTES));
  const pieces: string[] = [];
  for (let i = 0; i < total; i++) {
    if (total > 1) onProgress?.(`Uploading content (${i + 1} of ${total})…`);
    const piece = packed.slice(i * PIECE_BYTES, (i + 1) * PIECE_BYTES);
    const res = await fetch("/api/cms/stage/", {
      method: "POST",
      headers: { "Content-Type": "application/octet-stream" },
      body: piece,
    });
    const data = (await res.json().catch(() => ({}))) as { id?: string; error?: string };
    if (!res.ok || !data.id) throw new Error(data.error || `Upload failed (${res.status})`);
    pieces.push(data.id);
  }
  onProgress?.("Saving…");
  return publishCmsSectionStaged(sectionPath, pieces);
}
