import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = ["home", "about", "portfolio", "experience", "skills", "contact"];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? "border-b border-border/60 bg-background/75 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 py-4 md:px-8">
        <a href="#home" className="font-display text-xl font-extrabold tracking-[0.2em]">
          KENZY<span className="text-primary">.</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l}`}
                className={`relative px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:text-foreground ${
                  active === l ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {l}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-500 ${
                    active === l ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-primary/60 px-5 py-2 text-xs font-bold tracking-[0.18em] text-primary transition hover:bg-primary hover:text-primary-foreground sm:inline-block"
          >
            LET'S TALK
          </a>
          <button
            className="rounded-full border border-border p-2 lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="anim-fade border-t border-border/60 px-5 pb-6 pt-2 lg:hidden">
          {links.map((l, i) => (
            <li key={l} className="anim-rise" style={{ animationDelay: `${i * 50}ms` }}>
              <a
                href={`#${l}`}
                onClick={() => setOpen(false)}
                className={`block py-3 font-display text-2xl capitalize ${active === l ? "text-primary" : ""}`}
              >
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
