"use client";

import { useEffect, useState } from "react";

const sections = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects" },
  { id: "background", label: "Background" },
  { id: "contact", label: "Contact" },
];

export default function SiteHeader() {
  const [current, setCurrent] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      const atEnd =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      // The current section is the last one whose top has passed the upper third.
      const passed = sections.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top <= window.innerHeight / 3;
      });
      setCurrent(
        atEnd && window.scrollY > 0
          ? sections[sections.length - 1].id
          : (passed.at(-1)?.id ?? null),
      );
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 py-2 md:py-3">
        <a href="#top" className="tap font-semibold no-underline">
          Ansh Tiwari
        </a>
        <nav aria-label="Main" className="flex flex-wrap gap-x-6 md:gap-x-8">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              className="nav-link"
              href={`#${id}`}
              aria-current={current === id ? "true" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
