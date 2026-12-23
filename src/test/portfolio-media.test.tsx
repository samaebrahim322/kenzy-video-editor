import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Portfolio } from "@/components/site/Portfolio";
import { projects } from "@/lib/projects";

class IntersectionObserverMock {
  static instances: IntersectionObserverMock[] = [];
  private readonly callback: IntersectionObserverCallback;
  private target: Element | null = null;

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback;
    IntersectionObserverMock.instances.push(this);
  }

  observe(target: Element) {
    this.target = target;
  }

  unobserve() {}
  disconnect() {}

  trigger(isIntersecting: boolean) {
    if (!this.target) throw new Error("Observer has no target");
    this.callback(
      [{ isIntersecting, target: this.target } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    );
  }
}

describe("local portfolio media", () => {
  beforeEach(() => {
    IntersectionObserverMock.instances = [];
    vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);
    vi.spyOn(HTMLMediaElement.prototype, "load").mockImplementation(() => {});
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() => Promise.resolve());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows the featured videos first and preserves the remaining order", () => {
    expect(projects[0]?.title).toBe("عرض شهر 7");
    expect(projects[1]?.title).toBe("georgia");
    expect(projects[2]?.title).toBe("اشهر معلومات غلط ف التمرين");
    expect(projects[3]?.title).toBe("اليوم الوطني");
    expect(projects[4]?.title).toBe("disney adventure");
    expect(projects[5]?.title).toBe("العرض الاقوي");

    const remaining = projects
      .slice(6)
      .filter(
        (project) =>
          project.title !== "عرض شهر 7" &&
          project.title !== "georgia" &&
          project.title !== "اشهر معلومات غلط ف التمرين" &&
          project.title !== "اليوم الوطني" &&
          project.title !== "disney adventure" &&
          project.title !== "العرض الاقوي",
      );
    expect(remaining.map((project) => project.title)).toEqual(
      [...remaining].sort((a, b) =>
        a.title.localeCompare(b.title, undefined, { numeric: true, sensitivity: "base" }),
      ).map((project) => project.title),
    );
  });

  it("discovers distinct local videos and renders cards with video elements only", () => {
    const { container } = render(<Portfolio />);
    const cardVideos = container.querySelectorAll<HTMLVideoElement>("video[aria-hidden='true']");

    expect(projects).toHaveLength(20);
    expect(new Set(projects.map((project) => project.id)).size).toBe(projects.length);
    expect(projects.every((project) => project.videoUrl && project.title)).toBe(true);
    expect(projects.map((project) => project.title)).not.toEqual(
      expect.arrayContaining(["voting 2", "carton1", "carton2", "voting 3"]),
    );
    expect(cardVideos).toHaveLength(9);
    expect(container.querySelectorAll("img")).toHaveLength(0);
    expect(
      [...cardVideos].every((video) => video.preload === "none" && !video.hasAttribute("src")),
    ).toBe(true);
  });

  it("loads and plays a preview only while its card is visible", async () => {
    const { container } = render(<Portfolio />);
    const first = projects[0];
    const video = container.querySelector<HTMLVideoElement>("video[aria-hidden='true']");
    const observer = IntersectionObserverMock.instances[0];
    if (!first || !video || !observer) throw new Error("Expected a discovered video card");

    act(() => observer.trigger(true));
    await waitFor(() => expect(video).toHaveAttribute("src", first.videoUrl));
    expect(video).toHaveProperty("muted", true);
    expect(video).toHaveProperty("loop", true);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();

    act(() => observer.trigger(false));
    expect(video).not.toHaveAttribute("src");
    expect(HTMLMediaElement.prototype.pause).toHaveBeenCalled();
  });

  it("offers a manual preview button when autoplay is blocked", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockRejectedValue(new Error("Autoplay blocked"));
    render(<Portfolio />);
    const first = projects[0];
    const observer = IntersectionObserverMock.instances[0];
    if (!first || !observer) throw new Error("Expected a discovered video card");

    act(() => observer.trigger(true));

    expect(
      await screen.findByRole("button", { name: `Play preview ${first.title}` }),
    ).toBeVisible();
  });

  it("plays the selected video with sound in the modal and releases it on close", async () => {
    const { container } = render(<Portfolio />);
    const first = projects[0];
    const second = projects[1];
    const cardVideos = container.querySelectorAll<HTMLVideoElement>("video[aria-hidden='true']");
    if (!first || !second) throw new Error("Expected at least two discovered videos");

    fireEvent.click(screen.getByRole("button", { name: `Play ${first.title}` }));
    let player = await screen.findByLabelText(first.title);
    await waitFor(() => expect(player).toHaveAttribute("src", first.videoUrl));
    expect(player).toHaveAttribute("controls");
    expect(player).toHaveProperty("muted", false);
    expect([...cardVideos].every((video) => !video.hasAttribute("src"))).toBe(true);

    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
    expect(player).not.toHaveAttribute("src");

    fireEvent.click(screen.getByRole("button", { name: `Play ${second.title}` }));
    player = await screen.findByLabelText(second.title);
    await waitFor(() => expect(player).toHaveAttribute("src", second.videoUrl));
  });
});
