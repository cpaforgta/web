"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-navy-900/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">

          <Link href="/" className="flex flex-col leading-tight">
            <span className="text-white font-serif font-bold text-lg">Sofia Smith</span>
            <span className="text-gold-400 text-xs tracking-widest uppercase">CPA · CMA · B.A.S.</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/75 hover:text-gold-400 text-sm font-medium tracking-wide transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-5">
            <a
              href="tel:4163996199"
              className="flex items-center gap-1.5 text-white/60 hover:text-white text-sm transition-colors"
            >
              <Phone size={13} />
              416-399-6199
            </a>
            <Link
              href="/contact"
              className="bg-gold-500 hover:bg-gold-400 text-navy-950 text-sm font-semibold px-5 py-2.5 transition-colors"
            >
              Get in Touch
            </Link>
          </div>

          <button
            className="md:hidden text-white p-1"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-navy-950 border-t border-white/10">
          <nav className="px-4 py-5 flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/75 hover:text-gold-400 text-sm font-medium py-2.5 border-b border-white/5 last:border-0"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:4163996199"
              className="flex items-center gap-2 text-white/60 text-sm pt-4"
            >
              <Phone size={13} />
              416-399-6199
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
