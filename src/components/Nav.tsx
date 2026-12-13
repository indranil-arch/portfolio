import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#community", label: "Community" },
  { href: "#events", label: "Events" },
  { href: "#beyond", label: "Beyond Code" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-ink/80 backdrop-blur-xl border-b border-line" : ""}`}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="display text-lg font-bold" aria-label="Indranil Guria — home">
          IG<span className="text-accent">.</span>
        </a>
        <ul className="hidden md:flex items-center gap-8 text-sm text-mute">
          {links.map((l) => (
            <li key={l.href}><a className="hover:text-paper transition-colors" href={l.href}>{l.label}</a></li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-primary !py-2.5 !px-5 hidden md:inline-flex">Contact</a>
        <button
          className="md:hidden p-2 -mr-2"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <ul id="mobile-menu" className="md:hidden px-5 pb-6 flex flex-col gap-1">
          {[...links, { href: "#contact", label: "Contact" }].map((l) => (
            <li key={l.href}>
              <a onClick={() => setOpen(false)} href={l.href} className="display block py-3 text-3xl font-medium border-b border-line">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
