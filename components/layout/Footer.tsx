import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Client Services" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div>
            <div className="mb-4">
              <span className="text-white font-serif font-bold text-lg block leading-tight">Sofia Smith</span>
              <span className="text-gold-400 text-xs tracking-widest uppercase">CPA · CMA · B.A.S.</span>
            </div>
            <p className="text-sm leading-relaxed">
              Providing PEACE OF MIND accounting to individuals and businesses across the GTA since 1997.
            </p>
          </div>

          <div>
            <h3 className="text-white text-xs font-semibold uppercase tracking-widest mb-5">Navigation</h3>
            <nav className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm hover:text-gold-400 transition-colors w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="text-white text-xs font-semibold uppercase tracking-widest mb-5">Contact</h3>
            <div className="flex flex-col gap-3 text-sm">
              <a
                href="tel:4163996199"
                className="flex items-center gap-2.5 hover:text-white transition-colors w-fit"
              >
                <Phone size={13} className="shrink-0 text-gold-500" />
                416-399-6199
              </a>
              <a
                href="mailto:sofia@cpaforgta.ca"
                className="flex items-center gap-2.5 hover:text-white transition-colors w-fit"
              >
                <Mail size={13} className="shrink-0 text-gold-500" />
                sofia@cpaforgta.ca
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin size={13} className="shrink-0 mt-0.5 text-gold-500" />
                <span>GTA, York Region &amp; Vaughan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-xs text-center">
          © {new Date().getFullYear()} Sofia Smith, CPA, CMA, B.A.S. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
