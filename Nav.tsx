"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = ["About", "Academics", "Skills", "Projects", "Activities", "Contact"];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-20 border-b border-gold/30 bg-navy text-ivory">
      <nav aria-label="Main" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-6 py-4">
        <a href="#home" aria-label="Home" className="font-display text-2xl">T<span className="text-gold">.</span>S</a>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
        <ul className={`${open ? "flex" : "hidden"} w-full flex-col gap-4 pt-4 text-sm md:flex md:w-auto md:flex-row md:gap-8 md:pt-0`}>
          {links.map((l) => (
            <li key={l}><a href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="hover:text-gold">{l}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
