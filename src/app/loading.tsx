/**
 * Shown the instant a link is clicked, while the new page streams in.
 * Every page opens on a dark hero, so this is a dark hero-shaped placeholder:
 * the screen stays dark from click to paint instead of flashing the ivory body.
 */
export default function Loading() {
  return (
    <div aria-hidden className="grain relative isolate min-h-svh overflow-hidden bg-[#141a0f]">
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#141a0f] via-transparent to-transparent" />
    </div>
  );
}
