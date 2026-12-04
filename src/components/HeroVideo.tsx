"use client";

import { useLayoutEffect, useRef } from "react";

// H.264 Main@L4.1 MP4, faststart, no audio — Safari-safe for muted autoplay.
const SRC_DESKTOP = "/video/manifest-hero-banner.mp4";
const SRC_MOBILE = "/video/manifest-hero-banner-mobile.mp4";
const MOBILE_QUERY = "(max-width: 767px), (max-width: 1024px) and (orientation: portrait)";
const GESTURES = ["touchend", "pointerdown", "click", "keydown"] as const;

/**
 * Build the <video> as raw HTML so Safari sees real lowercase
 * autoplay/muted/playsinline attributes (React SSR emits camelCase).
 */
function buildVideoHtml(src: string) {
  return (
    `<video class="hero-video absolute inset-0 size-full object-cover"` +
    ` autoplay muted loop playsinline webkit-playsinline x5-playsinline` +
    ` preload="auto" poster="/images/hero-poster.jpg"` +
    ` disablepictureinpicture disableremoteplayback` +
    ` tabindex="-1" aria-hidden="true"` +
    ` src="${src}"></video>`
  );
}

function armSilentAutoplay(video: HTMLVideoElement) {
  video.defaultMuted = true;
  video.muted = true;
  video.volume = 0;
  video.autoplay = true;
  video.loop = true;
  video.playsInline = true;
  video.setAttribute("autoplay", "");
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.setAttribute("x5-playsinline", "");
  video.removeAttribute("controls");
  video.controls = false;
}

export function HeroVideo() {
  const hostRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData) return;

    const mobileQuery = window.matchMedia(MOBILE_QUERY);
    const initialSrc = mobileQuery.matches ? SRC_MOBILE : SRC_DESKTOP;
    host.innerHTML = buildVideoHtml(initialSrc);

    const video = host.querySelector("video");
    if (!video) return;

    armSilentAutoplay(video);

    let disposed = false;
    let visible = true;
    let failed = false;
    let retries = 0;
    let retryTimer: ReturnType<typeof setInterval> | undefined;

    const stopRetries = () => {
      if (retryTimer !== undefined) {
        clearInterval(retryTimer);
        retryTimer = undefined;
      }
    };

    const play = () => {
      if (disposed || failed || !visible || document.hidden) return;
      armSilentAutoplay(video);
      if (!video.paused && !video.ended) {
        stopRetries();
        return;
      }
      video.play()?.then(stopRetries).catch(() => {
        // Safari Low Power Mode / Never Auto-Play: keep retrying briefly, then gesture handlers.
      });
    };

    const startRetries = () => {
      stopRetries();
      retries = 0;
      retryTimer = setInterval(() => {
        if (disposed || failed || (!video.paused && video.currentTime > 0)) {
          stopRetries();
          return;
        }
        retries += 1;
        play();
        if (retries >= 20) stopRetries();
      }, 250);
    };

    const onGesture = () => play();
    const onPlaying = () => {
      stopRetries();
      GESTURES.forEach((type) => window.removeEventListener(type, onGesture));
    };
    const onError = () => {
      failed = true;
      stopRetries();
      video.removeAttribute("src");
      video.load();
    };
    const onVisibility = () => {
      if (!document.hidden) play();
    };

    video.addEventListener("playing", onPlaying);
    video.addEventListener("loadeddata", play);
    video.addEventListener("canplay", play);
    video.addEventListener("canplaythrough", play);
    video.addEventListener("error", onError);
    document.addEventListener("visibilitychange", onVisibility);
    GESTURES.forEach((type) => window.addEventListener(type, onGesture, { passive: true }));

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else video.pause();
    });
    observer.observe(video);

    const applySource = () => {
      const next = mobileQuery.matches ? SRC_MOBILE : SRC_DESKTOP;
      const current = video.getAttribute("src") || "";
      if (current === next) {
        play();
        return;
      }
      failed = false;
      video.setAttribute("src", next);
      armSilentAutoplay(video);
      video.load();
      startRetries();
      play();
    };
    mobileQuery.addEventListener("change", applySource);

    startRetries();
    play();

    return () => {
      disposed = true;
      stopRetries();
      mobileQuery.removeEventListener("change", applySource);
      observer.disconnect();
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("loadeddata", play);
      video.removeEventListener("canplay", play);
      video.removeEventListener("canplaythrough", play);
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", onVisibility);
      GESTURES.forEach((type) => window.removeEventListener(type, onGesture));
      host.innerHTML = "";
    };
  }, []);

  return (
    // Animate the wrapper — CSS transforms on <video> break Safari compositing / autoplay.
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 animate-ken-burns will-change-transform">
        {/*
          SSR + first paint: lowercase autoplay/muted/playsinline (not React camelCase).
          useLayoutEffect may swap the src for the mobile cut.
        */}
        <div
          ref={hostRef}
          className="absolute inset-0"
          dangerouslySetInnerHTML={{ __html: buildVideoHtml(SRC_DESKTOP) }}
        />
      </div>
    </div>
  );
}
