import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileText, Building2, TrendingUp, Star, ArrowRight, CheckCircle } from "lucide-react";
import HeroSlider from "@/components/ui/HeroSlider";

export const metadata: Metadata = {
  title: "Sofia Smith CPA | Tax & Accounting Services in Greater Toronto Area",
  description:
    "Personal, professional accounting and tax services for GTA businesses and individuals. Sofia Smith, CPA, CMA, B.A.S. — serving York Region and Vaughan since 1997.",
  openGraph: {
    title: "Sofia Smith CPA | Tax & Accounting in GTA",
    description:
      "Over 25 years of personal accounting service. Work directly with Sofia on every file — tax, accounting, consulting, and more.",
    url: "https://www.cpaforgta.ca/",
  },
};

const services = [
  {
    icon: FileText,
    title: "Tax Services",
    description: "Corporate and personal returns filed on time and on strategy — with an eye on what you can save next year.",
  },
  {
    icon: Building2,
    title: "Accounting Services",
    description: "Accurate financial statements prepared annually, so your business always has a clear picture of where it stands.",
  },
  {
    icon: TrendingUp,
    title: "Consulting Services",
    description: "Long-term thinking for business owners who want to plan ahead — not just react at year-end.",
  },
  {
    icon: Star,
    title: "Special Situations",
    description: "Complex or unusual financial circumstances handled with the experience and discretion they require.",
  },
];

const credentials = [
  "Over 25 years serving the Greater Toronto Area",
  "CPA, CMA & B.A.S. designations",
  "Deep expertise in construction, IT & small business",
  "Direct access to Sofia on every engagement",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        <HeroSlider />

        <div className="relative z-10 px-4 sm:px-6 max-w-4xl mx-auto">
          <p className="text-gold-400 text-xs font-semibold tracking-[0.3em] uppercase mb-6">
            Accounting &amp; Tax Services Since 1997
          </p>
          <h1 className="text-white font-serif text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6">
            PEACE OF MIND<br />Accounting
          </h1>
          <p className="text-white/70 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Serving GTA businesses and individuals since 1997 — with the personal attention that only a one-on-one practice can provide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold px-8 py-4 text-sm tracking-wide transition-colors"
            >
              Get in Touch <ArrowRight size={15} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 border border-white/30 hover:border-white/60 text-white font-medium px-8 py-4 text-sm tracking-wide transition-colors"
            >
              Our Services
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 lg:py-28 bg-cream-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-gold-600 text-xs font-semibold tracking-[0.25em] uppercase mb-3">What We Do</p>
            <h2 className="text-navy-800 font-serif text-4xl font-bold">Tax. Accounting. Consulting. And More.</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => (
              <div
                key={service.title}
                className="bg-white border border-gray-100 p-8 hover:shadow-lg hover:border-gold-400/40 transition-all group"
              >
                <service.icon
                  size={26}
                  className="text-gold-500 mb-5 group-hover:scale-105 transition-transform"
                />
                <h3 className="text-navy-800 font-serif font-bold text-lg mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-500 font-semibold text-sm"
            >
              View all services <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* About / Trust */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/Toronto_img_2_sm.jpg"
                alt="Greater Toronto Area — Sofia Smith CPA serves GTA, York Region, and Vaughan"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-navy-800/15" />
              <div className="absolute bottom-0 left-0 right-0 bg-navy-900/90 px-6 py-4">
                <p className="text-white/70 text-xs tracking-widest uppercase mb-0.5">Serving</p>
                <p className="text-white font-serif font-semibold text-base">GTA · York Region · Vaughan</p>
              </div>
            </div>

            <div>
              <p className="text-gold-600 text-xs font-semibold tracking-[0.25em] uppercase mb-3">Why Sofia Smith CPA</p>
              <h2 className="text-navy-800 font-serif text-4xl font-bold mb-6 leading-tight">
                Personal Attention.<br />Professional Results.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Since 1997, Sofia Smith has built her practice on one principle: every client deserves careful, direct attention regardless of the size of their account. When you work with us, you speak with Sofia — every time.
              </p>
              <ul className="flex flex-col gap-3 mb-8">
                {credentials.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-gray-600 text-sm">
                    <CheckCircle size={15} className="text-gold-500 shrink-0 mt-0.5" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-navy-800 hover:text-gold-600 font-semibold text-sm border-b border-navy-800/25 hover:border-gold-400 pb-1 transition-colors"
              >
                Meet Sofia <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0">
          <Image
            src="/Toronto_img_3_sm.jpg"
            alt="Toronto skyline"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-navy-900/85" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-white font-serif text-4xl lg:text-5xl font-bold mb-5">
            Ready for PEACE OF MIND?
          </h2>
          <p className="text-white/70 text-lg mb-10 leading-relaxed">
            Whether you have a simple question or a complex situation, Sofia will take the time to understand what you need.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:4163996199"
              className="inline-flex items-center justify-center gap-2 bg-white hover:bg-cream-50 text-navy-900 font-semibold px-8 py-4 text-sm transition-colors"
            >
              Call 416-399-6199
            </a>
            <a
              href="mailto:sofia@cpaforgta.ca"
              className="inline-flex items-center justify-center gap-2 border border-white/35 hover:border-white/70 text-white font-medium px-8 py-4 text-sm transition-colors"
            >
              Email Us
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
