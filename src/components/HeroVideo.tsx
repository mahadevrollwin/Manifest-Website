"use client";

import { useLayoutEffect, useRef } from "react";

// H.264 Main@L4.1 MP4, faststart, no audio — Safari-safe for muted autoplay.
const SRC_DESKTOP = "/video/manifest-hero-banner.mp4"; // 1920x1080
const SRC_MOBILE = "/video/manifest-hero-banner-mobile.mp4"; // 1080x1920
const MOBILE_QUERY = "(max-width: 767px), (max-width: 1024px) and (orientation: portrait)";
const GESTURES = ["touchend", "pointerdown", "click", "keydown"] as const;

/** Force every WebKit mute / inline flag before the browser evaluates autoplay. */
function armSafariAutoplay(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.volume = 0;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.setAttribute("x5-playsinline", "");
}

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useLayoutEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    armSafariAutoplay(video);

    let disposed = false;
    let visible = true;
    let failed = false;

    const play = () => {
      if (disposed || failed || !visible || document.hidden) return;
      armSafariAutoplay(video);
      if (video.paused || video.ended) {
        video.play()?.catch(() => {
          // Autoplay blocked (Low Power Mode / Safari Never Auto-Play). Gesture handlers retry.
        });
      }
    };

    const onGesture = () => play();
    const onPlaying = () => GESTURES.forEach((type) => window.removeEventListener(type, onGesture));
    const onError = () => {
      failed = true;
      video.removeAttribute("src");
      while (video.firstChild) video.removeChild(video.firstChild);
      video.load();
    };
    const onVisibility = () => {
      if (!document.hidden) play();
    };

    video.addEventListener("playing", onPlaying);
    video.addEventListener("loadeddata", play);
    video.addEventListener("canplay", play);
    video.addEventListener("error", onError);
    document.addEventListener("visibilitychange", onVisibility);
    GESTURES.forEach((type) => window.addEventListener(type, onGesture, { passive: true }));

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else video.pause();
    });
    observer.observe(video);

    const mobileQuery = window.matchMedia(MOBILE_QUERY);
    const applySource = () => {
      const next = mobileQuery.matches ? SRC_MOBILE : SRC_DESKTOP;
      const sourceEl = video.querySelector("source");
      const current = sourceEl?.getAttribute("src") || video.getAttribute("src") || "";
      if (current === next) {
        // Same file already selected — do not call load() (that cancels Safari's native autoplay).
        play();
        return;
      }
      failed = false;
      if (sourceEl) {
        sourceEl.setAttribute("src", next);
        sourceEl.setAttribute("type", "video/mp4");
      } else {
        video.setAttribute("src", next);
      }
      // Drop the src attribute so <source> is authoritative (HTML prefers src attr over children).
      video.removeAttribute("src");
      armSafariAutoplay(video);
      video.load();
      play();
    };
    mobileQuery.addEventListener("change", applySource);
    applySource();

    return () => {
      disposed = true;
      mobileQuery.removeEventListener("change", applySource);
      observer.disconnect();
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("loadeddata", play);
      video.removeEventListener("canplay", play);
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", onVisibility);
      GESTURES.forEach((type) => window.removeEventListener(type, onGesture));
    };
  }, []);

  return (
    // Animate the wrapper, not the <video> — CSS transforms on <video> break Safari compositing / autoplay.
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 animate-ken-burns will-change-transform">
        <video
          ref={ref}
          className="hero-video absolute inset-0 size-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-poster.jpg"
          disablePictureInPicture
          disableRemotePlayback
          // React does not emit these; required for older WebKit autoplay checks.
          {...{
            "webkit-playsinline": "",
            "x5-playsinline": "",
          }}
          tabIndex={-1}
        >
          {/* Initial source so Safari has a playable MIME type before JS runs. */}
          <source src={SRC_DESKTOP} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
