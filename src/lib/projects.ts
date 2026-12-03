import heroPortrait from "@/assets/kenzy.png";
import projectMetadata from "./projects-data.json";

export { heroPortrait };

type VideoFormat = "mp4" | "webm" | "mov";
type Orientation = "vertical" | "landscape" | "unknown";
type ProjectMetadata = {
  title: string;
  orientation: Exclude<Orientation, "unknown">;
};

export type Project = {
  id: string;
  title: string;
  videoUrl: string;
  format: VideoFormat;
  orientation: Orientation;
};

const videoAssets = import.meta.glob<string>("../assets/work/**/*.{mp4,MP4,webm,WEBM,mov,MOV}", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

function basename(path: string) {
  return path.slice(path.lastIndexOf("/") + 1).replace(/\.[^.]+$/, "");
}

function normalizeName(name: string) {
  return name
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "");
}

const orientationByName = new Map(
  (projectMetadata as ProjectMetadata[]).map((project) => [
    normalizeName(project.title),
    project.orientation,
  ]),
);

const videoExtensions: Record<string, VideoFormat> = {
  mp4: "mp4",
  webm: "webm",
  mov: "mov",
};

export const projects: Project[] = Object.entries(videoAssets)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
  .map(([path, videoUrl]) => {
    const name = basename(path);
    const format = videoExtensions[path.slice(path.lastIndexOf(".") + 1).toLowerCase()];
    if (!format) throw new Error(`Unsupported video extension discovered at ${path}`);

    return {
      id: path,
      title: name
        .replace(/[_]+/g, " ")
        .replace(/\s+/g, " ")
        .replace(/[. ]+$/, ""),
      videoUrl,
      format,
      orientation: orientationByName.get(normalizeName(name)) ?? "unknown",
    };
  });

export const contact = {
  name: "Kenzy Ibrahem Salama",
  phone: "01000139649",
  phoneIntl: "+201000139649",
  email: "kenzyi786@gmail.com",
  location: "Minufya, Egypt",
  behance: "https://www.behance.net/kenzyibrahem",
  whatsapp: "https://wa.me/201000139649",
  // Not provided yet — add real profile URLs to show these icons.
  instagram: "",
  linkedin: "",
  facebook: "",
};
