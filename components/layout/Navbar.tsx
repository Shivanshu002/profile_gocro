"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome
          ? "bg-stone-950/95 backdrop-blur-md border-b border-charcoal-800/40 py-3"
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group flex items-center gap-3">
          <div className="w-9 h-9 border border-bronze-400 flex items-center justify-center">
            <span className="font-display text-bronze-400 text-sm font-semibold tracking-widest">LFH</span>
          </div>
          <div>
            <p className="font-display text-ivory-50 text-lg leading-none tracking-wide">LFH Carpenter</p>
            <p className="font-mono text-bronze-400 text-[9px] tracking-[0.2em] uppercase mt-0.5">Architecture & Design</p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`font-body text-[11px] tracking-[0.18em] uppercase transition-colors duration-200 ${
                pathname === l.href
                  ? "text-bronze-400"
                  : "text-ivory-300 hover:text-bronze-300"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="ml-4 border border-bronze-400 text-bronze-400 hover:bg-bronze-400 hover:text-stone-950 font-body text-[10px] tracking-[0.18em] uppercase px-5 py-2.5 transition-all duration-300"
          >
            Get Quote
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-ivory-100 p-1"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-stone-950/98 backdrop-blur-lg border-b border-charcoal-800 transition-all duration-300 overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col px-6 py-6 gap-5">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`font-body text-[12px] tracking-[0.18em] uppercase ${
                pathname === l.href ? "text-bronze-400" : "text-ivory-300"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="self-start border border-bronze-400 text-bronze-400 font-body text-[10px] tracking-[0.18em] uppercase px-5 py-2.5 mt-2"
          >
            Get Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
