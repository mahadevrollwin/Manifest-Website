import { isCmsAuthenticated } from "@/lib/cms/auth";
import { stageCmsBytes } from "@/lib/cms/store";

export const maxDuration = 60;

/** Pieces are sent well under Vercel's 4.5 MB request cap. */
const MAX_PIECE_BYTES = 4_000_000;

/** Stores one gzip piece of a large publish and returns its id (see publishCmsSectionStaged). */
export async function POST(request: Request) {
  if (!(await isCmsAuthenticated())) return Response.json({ error: "Unauthorized" }, { status: 401 });
  const bytes = Buffer.from(await request.arrayBuffer());
  if (bytes.length === 0) return Response.json({ error: "Empty piece" }, { status: 400 });
  if (bytes.length > MAX_PIECE_BYTES) return Response.json({ error: "Piece too large" }, { status: 413 });
  try {
    return Response.json({ id: await stageCmsBytes(bytes) });
  } catch (error) {
    return Response.json({ error: error instanceof Error ? error.message : "Staging failed" }, { status: 500 });
  }
}
