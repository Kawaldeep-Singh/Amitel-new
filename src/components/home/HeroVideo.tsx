"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { ImageOrPlaceholder } from "@/components/ui/ImageOrPlaceholder";

type NetworkInformation = EventTarget & { saveData?: boolean; effectiveType?: string };

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const [videoAllowed, setVideoAllowed] = useState(false);
  const [videoAvailable, setVideoAvailable] = useState(true);
  const [canPlay, setCanPlay] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const smallViewport = window.matchMedia("(max-width: 639px)");
    const updateVideoPermission = () => {
      const slowConnection = ["slow-2g", "2g", "3g"].includes(connection?.effectiveType ?? "");
      setVideoAllowed(!reducedMotion.matches && !smallViewport.matches && !connection?.saveData && !slowConnection);
    };
    updateVideoPermission();
    reducedMotion.addEventListener("change", updateVideoPermission);
    smallViewport.addEventListener("change", updateVideoPermission);
    connection?.addEventListener("change", updateVideoPermission);
    return () => {
      reducedMotion.removeEventListener("change", updateVideoPermission);
      smallViewport.removeEventListener("change", updateVideoPermission);
      connection?.removeEventListener("change", updateVideoPermission);
    };
  }, []);

  useEffect(() => {
    if (!videoAllowed) return;
    const element = video.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(element);
    const updateTabVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", updateTabVisibility);
    updateTabVisibility();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateTabVisibility);
    };
  }, [videoAllowed]);

  useEffect(() => {
    const element = video.current;
    if (!element || !videoAllowed || !videoAvailable || !canPlay) return;
    if (inView && tabVisible && !userPaused) {
      void element.play().catch(() => {});
    } else {
      element.pause();
    }
  }, [canPlay, inView, tabVisible, userPaused, videoAllowed, videoAvailable]);

  const togglePlayback = () => {
    const element = video.current;
    if (!element) return;
    if (element.paused) {
      setUserPaused(false);
      setIsPlaying(true);
      void element.play().catch(() => setIsPlaying(false));
    } else {
      setUserPaused(true);
      setIsPlaying(false);
      element.pause();
    }
  };

  return <div className="absolute inset-0 bg-amitel-bg">
    <ImageOrPlaceholder
      src="/images/hero/hero-main.jpg"
      alt="A team collaborating around laptops in an office"
      className="absolute inset-0"
      imageClassName="object-cover object-center"
      sizes="(min-width: 1024px) 42vw, 90vw"
      priority
    />
    {videoAllowed && videoAvailable && <video
      ref={video}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster="/images/hero/hero-poster.jpg"
      aria-hidden="true"
      onCanPlay={() => setCanPlay(true)}
      onError={() => { setVideoAvailable(false); setCanPlay(false); }}
      onPlay={() => setIsPlaying(true)}
      onPause={() => setIsPlaying(false)}
      className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${canPlay ? "opacity-100" : "opacity-0"}`}
    >
      <source src="/videos/hero.webm" type="video/webm" />
      <source src="/videos/hero.mp4" type="video/mp4" />
    </video>}
    {videoAllowed && videoAvailable && canPlay && <button
      type="button"
      onClick={togglePlayback}
      aria-label={isPlaying ? "Pause background video" : "Play background video"}
      className="absolute bottom-4 right-4 z-20 flex size-9 items-center justify-center rounded-xl bg-white/90 text-amitel-navy shadow-sm backdrop-blur transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >{isPlaying ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}</button>}
  </div>;
}
