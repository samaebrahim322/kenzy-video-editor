import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { Project } from "@/lib/projects";

export default function VideoModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playbackError, setPlaybackError] = useState<string | null>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, [onClose]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (project.format === "mov" && !video.canPlayType("video/quicktime")) {
      setPlaybackError(
        "This browser cannot play this MOV file. Please provide an MP4 or WebM version.",
      );
    } else {
      setPlaybackError(null);
      video.muted = false;
      video.volume = 1;
      video.src = project.videoUrl;
      video.load();
      void video.play().catch(() => {
        if (video.isConnected)
          setPlaybackError("Playback was blocked. Press play to start the video.");
      });
    }

    return () => {
      video.pause();
      if (video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
    };
  }, [project.format, project.videoUrl]);

  const vertical = project.orientation === "vertical";
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Video: ${project.title}`}
      className="anim-fade fixed inset-0 z-[100] flex items-center justify-center bg-background/90 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="anim-pop relative w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="min-w-0 truncate font-display text-lg font-semibold capitalize">
            {project.title}
          </p>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close video"
            className="shrink-0 rounded-full border border-border bg-card p-2.5 transition hover:border-primary hover:text-primary"
          >
            <X className="size-5" />
          </button>
        </div>
        <div
          className={`mx-auto overflow-hidden rounded-xl border border-border bg-card ${
            vertical ? "aspect-[9/16] h-[78vh] max-w-full" : "aspect-video w-full"
          }`}
        >
          <video
            ref={videoRef}
            controls
            playsInline
            preload="none"
            aria-label={project.title}
            onError={() => setPlaybackError("This video could not be played in this browser.")}
            className="size-full"
          />
        </div>
        {playbackError && (
          <p role="status" className="mt-3 text-center text-sm text-destructive">
            {playbackError}
          </p>
        )}
      </div>
    </div>
  );
}
