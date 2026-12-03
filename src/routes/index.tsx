import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Nav } from "@/components/site/Nav";
import { Portfolio } from "@/components/site/Portfolio";
import { useReveal } from "@/components/site/use-reveal";
import { contact, heroPortrait } from "@/lib/projects";

const title = "Kenzy Ibrahem Salama | Video Editor & Content Creator";
const description =
  "Explore the creative video editing portfolio of Kenzy Ibrahem Salama, featuring commercial projects, promotional videos, motion graphics, and social media content.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const socials = [
  { label: "Behance", short: "Bē", href: contact.behance },
  { label: "WhatsApp", short: <MessageCircle className="size-4" />, href: contact.whatsapp },
  { label: "Email", short: <Mail className="size-4" />, href: `mailto:${contact.email}` },
  { label: "Instagram", short: "IG", href: contact.instagram },
  { label: "LinkedIn", short: "in", href: contact.linkedin },
  { label: "Facebook", short: "f", href: contact.facebook },
].filter((s) => s.href);

function Socials() {
  return (
    <div className="flex flex-wrap gap-2">
      {socials.map((s) => (
        <a
          key={s.label}
          href={s.href}
          target="_blank"
          rel="noreferrer"
          aria-label={s.label}
          className="flex size-11 items-center justify-center rounded-full border border-border font-display text-sm font-bold transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
        >
          {s.short}
        </a>
      ))}
    </div>
  );
}

function Label({ children }: { children: string }) {
  return <p className="text-xs font-bold tracking-[0.3em] text-primary">{children}</p>;
}

function Hero() {
  const d = (ms: number) => ({ animationDelay: `${ms}ms` });
  return (
    <section id="home" className="relative overflow-hidden pt-28 pb-20 md:pt-36 lg:min-h-screen">
      <div className="pointer-events-none absolute -left-40 top-20 size-[30rem] rounded-full bg-primary/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div>
          <p
            className="anim-rise text-xs font-bold tracking-[0.3em] text-muted-foreground"
            style={d(100)}
          >
            CREATIVE VIDEO EDITOR <span className="text-primary">|</span> EGYPT
          </p>
          <h1 className="mt-6 font-display text-[clamp(3rem,8vw,6.5rem)] font-extrabold leading-[0.9] tracking-tight">
            <span className="anim-rise block" style={d(200)}>
              KENZY
            </span>
            <span className="anim-rise block" style={d(320)}>
              IBRAHEM<span className="text-primary">.</span>
            </span>
            <span
              className="anim-rise block font-serif font-normal italic text-gradient"
              style={d(440)}
            >
              Salama
            </span>
          </h1>
          <p
            className="anim-rise mt-8 font-display text-sm font-semibold tracking-[0.25em]"
            style={d(560)}
          >
            VIDEO EDITOR &amp; CONTENT CREATOR
          </p>
          <p
            className="anim-rise mt-4 font-serif text-2xl italic text-primary md:text-3xl"
            style={d(640)}
          >
            “Every Frame Tells a Story.”
          </p>
          <p
            className="anim-rise mt-5 max-w-xl leading-relaxed text-muted-foreground"
            style={d(720)}
          >
            I transform ideas into engaging visual stories through creative editing, motion, and
            thoughtful storytelling. Creating content that captures attention and leaves a lasting
            impression.
          </p>
          <div
            className="anim-rise mt-7 inline-flex items-center gap-3 rounded-full border border-border bg-card/60 px-4 py-2"
            style={d(800)}
          >
            <span className="anim-dot size-2 rounded-full bg-primary" />
            <span className="text-[11px] font-bold tracking-[0.2em]">
              AVAILABLE FOR FREELANCE PROJECTS
            </span>
          </div>
          <div className="anim-rise mt-9 flex flex-wrap gap-3" style={d(900)}>
            <a
              href="#portfolio"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-xs font-bold tracking-[0.2em] text-primary-foreground transition hover:shadow-[0_10px_40px_-10px_var(--primary)]"
            >
              EXPLORE MY WORK
              <ArrowDownRight className="size-4 transition-transform group-hover:rotate-[-45deg]" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border px-7 py-4 text-xs font-bold tracking-[0.2em] transition hover:border-primary hover:text-primary"
            >
              LET'S COLLABORATE
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
          <div className="absolute -right-3 -top-3 hidden h-full w-full rounded-[1.5rem] border border-accent/40 sm:block" />
          <div className="anim-unveil relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-linear-to-b from-foreground to-primary/70">
            <img
              src={heroPortrait}
              alt="Portrait of Kenzy Ibrahem Salama smiling, wearing a denim jacket"
              width={628}
              height={777}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover object-[center_75%] mix-blend-multiply"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-background/80 to-transparent" />
            <p className="absolute bottom-5 left-5 font-display text-[10px] font-bold tracking-[0.3em] text-foreground">
              REC ● 00:00:24:12
            </p>
          </div>
          <div className="anim-drift absolute -bottom-6 -left-4 rounded-2xl border border-border bg-card/90 px-5 py-4 backdrop-blur md:-left-10">
            <p className="font-display text-3xl font-bold text-primary">{"50+"}</p>
            <p className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground">
              EDITED PROJECTS
            </p>
          </div>
          <p className="absolute -right-2 top-1/2 hidden origin-center translate-x-1/2 rotate-90 font-serif text-sm italic text-muted-foreground lg:block">
            frame by frame — since 2023
          </p>
        </div>
      </div>
    </section>
  );
}

const highlights = [
  "Creative Storytelling",
  "Visual Content Creation",
  "Attention to Detail",
  "Creative Thinking",
  "Time Management",
  "Client Communication",
];

function About() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="about" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.3fr]">
        <div className="reveal">
          <Label>A LITTLE ABOUT ME</Label>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] md:text-6xl">
            CREATIVITY <span className="font-serif font-normal italic text-gradient">meets</span>{" "}
            STORYTELLING.
          </h2>
          <blockquote className="mt-10 border-l-2 border-primary pl-6 font-serif text-2xl italic leading-snug">
            “Not just editing videos. Creating experiences worth watching.”
          </blockquote>
        </div>
        <div>
          <div className="reveal space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              I'm <span className="text-foreground">Kenzy Ibrahem Salama</span>, a Computer Science
              graduate and Video Editor with practical experience in creating advertising,
              promotional, and social media content.
            </p>
            <p>
              I've worked with production teams and remotely with international clients, and I
              currently work as a freelance Video Editor.
            </p>
            <p>
              I enjoy transforming ideas into engaging visual experiences through storytelling,
              creative editing, and attention to visual detail.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {highlights.map((h, i) => (
              <li
                key={h}
                className="reveal bg-background p-5"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <span className="font-display text-xs text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 font-display text-sm font-semibold">{h}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const jobs = [
  {
    company: "CAM Production",
    role: "Video Editor",
    time: "6 Months",
    text: "Edited and produced video content for advertising and promotional projects.",
  },
  {
    company: "Plan A – UAE",
    role: "Remote Video Editor",
    time: "6 Months",
    text: "Worked remotely with a UAE-based company, editing and producing engaging video content while maintaining quality and meeting project deadlines.",
  },
  {
    company: "Freelance Video Editor",
    role: "Independent Video Editor",
    time: "Present",
    text: "Currently working as a freelance Video Editor, collaborating with clients on creative editing projects and producing engaging visual content.",
  },
];

function Experience() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="experience" ref={ref} className="bg-secondary py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal">
          <Label>EXPERIENCE</Label>
          <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
            WHERE I'VE <span className="font-serif font-normal italic text-gradient">cut</span> MY
            FRAMES.
          </h2>
        </div>
        <ol className="mt-14 divide-y divide-border border-y border-border">
          {jobs.map((j, i) => (
            <li
              key={j.company}
              className="reveal grid gap-4 py-8 md:grid-cols-[80px_1fr_1.4fr_auto] md:items-baseline md:gap-8"
            >
              <span className="font-display text-sm text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold">{j.company}</h3>
                <p className="mt-1 text-sm tracking-wider text-accent">{j.role}</p>
              </div>
              <p className="leading-relaxed text-muted-foreground">{j.text}</p>
              <span
                className={`w-fit rounded-full border px-4 py-1.5 text-xs font-bold tracking-wider ${j.time === "Present" ? "border-primary text-primary" : "border-border text-muted-foreground"}`}
              >
                {j.time}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const skillGroups = [
  {
    name: "VIDEO & CREATIVE",
    items: [
      "Video Editing",
      "Motion Graphics",
      "Graphic Design",
      "Content Creation",
      "Visual Storytelling",
    ],
  },
  {
    name: "MICROSOFT OFFICE & ORGANIZATION",
    items: [
      "Microsoft Excel",
      "Microsoft Word",
      "Data Entry",
      "Spreadsheet Organization",
      "Document Formatting",
      "Data Organization & Reporting",
    ],
  },
  {
    name: "PROFESSIONAL SKILLS",
    items: [
      "Attention to Detail",
      "Communication",
      "Time Management",
      "Organization",
      "Meeting Deadlines",
    ],
  },
];

function Skills() {
  const ref = useReveal<HTMLElement>();
  return (
    <section id="skills" ref={ref} className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal">
          <Label>SKILLS &amp; TOOLKIT</Label>
          <h2 className="mt-4 font-display text-4xl font-bold md:text-6xl">
            WHAT I <span className="font-serif font-normal italic text-gradient">bring</span> TO THE
            TIMELINE.
          </h2>
        </div>
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <div
              key={g.name}
              className="reveal rounded-2xl border border-border bg-card p-7"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <p className="font-display text-xs font-bold tracking-[0.2em] text-accent">
                {g.name}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-border px-4 py-2 text-sm transition hover:border-primary hover:text-primary"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          <div className="reveal lg:col-span-1">
            <Label>EDUCATION</Label>
            <div className="mt-5 rounded-2xl border border-border bg-linear-to-br from-card to-secondary p-7">
              <p className="font-display text-sm text-primary">2020 – 2024</p>
              <h3 className="mt-3 font-display text-2xl font-bold">Minufya University</h3>
              <p className="mt-2 text-muted-foreground">
                Bachelor of Computer and Information Science
              </p>
            </div>
          </div>
          <div className="reveal lg:col-span-2">
            <Label>COURSES &amp; TRAINING</Label>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {[
                { t: "React Native", by: "ITI", d: "3 Months" },
                { t: "Graphic Design & Motion Graphics", by: "", d: "4 Months" },
              ].map((c) => (
                <div key={c.t} className="rounded-2xl border border-border bg-card p-7">
                  <p className="font-display text-sm text-accent">{c.d}</p>
                  <h3 className="mt-3 font-display text-xl font-bold">{c.t}</h3>
                  {c.by && <p className="mt-2 text-muted-foreground">{c.by}</p>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const ref = useReveal<HTMLElement>();
  const items = [
    { icon: <Phone className="size-4" />, label: contact.phone, href: `tel:${contact.phoneIntl}` },
    { icon: <Mail className="size-4" />, label: contact.email, href: `mailto:${contact.email}` },
    { icon: <MessageCircle className="size-4" />, label: "WhatsApp", href: contact.whatsapp },
    { icon: <MapPin className="size-4" />, label: contact.location, href: "" },
  ];
  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden bg-secondary py-24 md:py-36"
    >
      <div className="pointer-events-none absolute -right-40 bottom-0 size-[32rem] rounded-full bg-accent/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="reveal">
          <Label>LET'S CONNECT</Label>
          <h2 className="mt-5 font-display text-[clamp(2.75rem,8vw,7rem)] font-extrabold leading-[0.92]">
            HAVE A STORY <br />
            <span className="font-serif font-normal italic text-gradient">to tell?</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-muted-foreground">
            Let's turn your next idea into something worth watching.
          </p>
          <a
            href={`mailto:${contact.email}?subject=New%20project`}
            className="group mt-10 inline-flex items-center gap-3 rounded-full bg-primary px-9 py-5 text-sm font-bold tracking-[0.2em] text-primary-foreground transition hover:shadow-[0_10px_40px_-10px_var(--primary)]"
          >
            START A PROJECT
            <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          </a>
        </div>
        <div className="reveal mt-16 grid gap-4 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => {
            const inner = (
              <>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border text-primary">
                  {it.icon}
                </span>
                <span className="min-w-0 truncate">{it.label}</span>
              </>
            );
            return it.href ? (
              <a
                key={it.label}
                href={it.href}
                target={it.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center gap-3 transition hover:text-primary"
              >
                {inner}
              </a>
            ) : (
              <p key={it.label} className="flex items-center gap-3">
                {inner}
              </p>
            );
          })}
        </div>
        <div className="mt-10">
          <Socials />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-14">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-[1.5fr_1fr_auto] md:px-8">
        <div>
          <p className="font-display text-lg font-extrabold tracking-[0.15em]">
            KENZY IBRAHEM SALAMA
          </p>
          <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-muted-foreground">
            VIDEO EDITOR &amp; CONTENT CREATOR
          </p>
          <p className="mt-4 font-serif italic text-primary">
            “Creating stories, one frame at a time.”
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
          {["home", "about", "portfolio", "experience", "skills", "contact"].map((l) => (
            <li key={l}>
              <a href={`#${l}`} className="capitalize hover:text-foreground">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="space-y-4">
          <Socials />
          <a
            href={`mailto:${contact.email}`}
            className="block text-sm text-muted-foreground hover:text-primary"
          >
            {contact.email}
          </a>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl px-5 text-xs text-muted-foreground md:px-8">
        © {new Date().getFullYear()} Kenzy Ibrahem Salama. All rights reserved.
      </p>
    </footer>
  );
}

function Index() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Portfolio />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
