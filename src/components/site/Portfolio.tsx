import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import { projects, type Project } from "@/lib/projects";
import { useReveal } from "./use-reveal";

const VideoModal = lazy(() => import("./VideoModal"));

const filters = [
  { key: "all", label: "All Projects" },
  { key: "vertical", label: "Vertical · Reels & Social" },
  { key: "landscape", label: "Landscape" },
  { key: "unknown", label: "Other Video" },
] as const;
type FilterKey = (typeof filters)[number]["key"];

const PAGE = 9;

function Card({
  p,
  n,
  onOpen,
  previewsPaused,
}: {
  p: Project;
  n: number;
  onOpen: () => void;
  previewsPaused: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const activeRef = useRef(false);
  const [needsPreviewPlay, setNeedsPreviewPlay] = useState(false);

  const startPreview = useCallback(
    (retry = false) => {
      const video = videoRef.current;
      if (!video || previewsPaused || (activeRef.current && !retry)) return;
      if (p.format === "mov" && !video.canPlayType("video/quicktime")) {
        setNeedsPreviewPlay(true);
        return;
      }

      activeRef.current = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      if (!video.hasAttribute("src")) {
        video.src = p.videoUrl;
        video.load();
      }

      void video.play().then(
        () => {
          if (activeRef.current) setNeedsPreviewPlay(false);
        },
        () => {
          if (activeRef.current) setNeedsPreviewPlay(true);
        },
      );
    },
    [p.format, p.videoUrl, previewsPaused],
  );

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;
    if (!card || !video || previewsPaused) return;

    const stopPreview = () => {
      activeRef.current = false;
      video.pause();
      if (video.hasAttribute("src")) {
        video.removeAttribute("src");
        video.load();
      }
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          startPreview();
        } else {
          stopPreview();
          setNeedsPreviewPlay(false);
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(card);

    return () => {
      observer.disconnect();
      stopPreview();
    };
  }, [previewsPaused, startPreview]);

  return (
    <div
      ref={cardRef}
      className="reveal group block w-full text-left"
      style={{ transitionDelay: `${(n % 3) * 90}ms` }}
    >
      <div className="relative aspect-video overflow-hidden rounded-xl border border-border bg-card">
        <video
          ref={videoRef}
          aria-hidden="true"
          tabIndex={-1}
          muted
          loop
          playsInline
          preload="none"
          onError={() => setNeedsPreviewPlay(true)}
          className="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/90 via-background/10 to-transparent transition-opacity duration-500 group-hover:from-background/70" />
        <span className="pointer-events-none absolute left-4 top-4 font-display text-xs font-semibold tracking-[0.2em] text-foreground/80">
          {String(n + 1).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Play ${p.title}`}
          className="absolute inset-0 z-10 flex items-center justify-center rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
        >
          <span className="flex size-14 items-center justify-center rounded-full border border-foreground/30 bg-background/40 text-foreground backdrop-blur-md transition duration-500 group-hover:scale-110 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <Play className="ml-0.5 size-5 fill-current" />
          </span>
        </button>
        {needsPreviewPlay && !previewsPaused && (
          <button
            type="button"
            onClick={() => startPreview(true)}
            aria-label={`Play preview ${p.title}`}
            className="absolute bottom-4 right-4 z-20 rounded-full border border-foreground/30 bg-background/80 px-3 py-2 text-[10px] font-bold tracking-wider text-foreground backdrop-blur"
          >
            PLAY PREVIEW
          </button>
        )}
        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-10 flex items-end justify-between gap-3">
          <h3 className="min-w-0 truncate font-display text-base font-semibold capitalize">
            {p.title}
          </h3>
          <span className="shrink-0 rounded-full border border-border bg-background/60 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-muted-foreground backdrop-blur">
            {p.orientation === "vertical"
              ? "Social"
              : p.orientation === "landscape"
                ? "Landscape"
                : "Video"}
          </span>
        </div>
      </div>
    </div>
  );
}

export function Portfolio() {
  const [filter, setFilter] = useState<FilterKey>("all");
  const [shown, setShown] = useState(PAGE);
  const [open, setOpen] = useState<Project | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const ref = useReveal<HTMLElement>();

  const availableFilters = filters.filter(
    (f) => f.key === "all" || projects.some((project) => project.orientation === f.key),
  );
  const list = filter === "all" ? projects : projects.filter((p) => p.orientation === filter);
  const visible = list.slice(0, shown);

  return (
    <section id="portfolio" ref={ref} className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-primary">SELECTED PROJECTS</p>
            <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] md:text-6xl">
              A FEW FRAMES{" "}
              <span className="font-serif font-normal italic text-gradient">of my</span> WORK.
            </h2>
            <p className="mt-5 max-w-lg text-muted-foreground">
              Every project is a new opportunity to experiment, create, and tell a story.
            </p>
          </div>
          <p className="font-display text-sm text-muted-foreground">
            <span className="text-3xl font-bold text-foreground">{projects.length}</span> projects
          </p>
        </div>

        <div className="reveal mt-10 flex flex-wrap gap-2" role="tablist">
          {availableFilters.map((f) => (
            <button
              key={f.key}
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => {
                setFilter(f.key);
                setShown(PAGE);
              }}
              className={`rounded-full border px-5 py-2 text-xs font-semibold tracking-wider transition ${
                filter === f.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-primary/60 hover:text-foreground"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div key={filter} className="anim-fade mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <Card key={p.id} p={p} n={i} onOpen={() => setOpen(p)} previewsPaused={open !== null} />
          ))}
        </div>

        {shown < list.length && (
          <div className="mt-14 text-center">
            <button
              onClick={() => setShown((s) => s + PAGE)}
              className="rounded-full border border-border px-8 py-3.5 text-xs font-bold tracking-[0.2em] transition hover:border-primary hover:text-primary"
            >
              VIEW MORE PROJECTS
            </button>
          </div>
        )}
      </div>
      {open && (
        <Suspense fallback={null}>
          <VideoModal project={open} onClose={close} />
        </Suspense>
      )}
    </section>
  );
}
