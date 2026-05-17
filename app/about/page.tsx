import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Users, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "About Sofia Smith",
  description:
    "Over 25 years of personal accounting service in the GTA. Work directly with Sofia Smith, CPA, CMA, B.A.S. — no handoffs, no junior staff.",
  openGraph: {
    title: "About Sofia Smith | CPA, CMA, B.A.S.",
    description:
      "Over 25 years of personal accounting service in the GTA. Work directly with Sofia on every file.",
    url: "https://www.cpaforgta.ca/about/",
  },
};

const credentials = ["CPA", "CMA", "B.A.S."];

const serviceAreas = ["Greater Toronto Area (GTA)", "York Region", "Vaughan"];

const industries = [
  "Construction companies",
  "IT consultants",
  "Partnerships & joint ventures",
  "Sole proprietorships",
];

export default function AboutPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-navy-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">About Us</p>
          <h1 className="text-white font-serif text-5xl lg:text-6xl font-bold">Sofia Smith</h1>
          <p className="text-white/55 text-xl mt-3">CPA, CMA, B.A.S.</p>
        </div>
      </section>

      {/* Bio */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

            <div className="relative aspect-[4/5] overflow-hidden bg-cream-100">
              <Image
                src="/Toronto_img_4_sm.jpg"
                alt="Greater Toronto Area — Sofia Smith CPA serves GTA, York Region, and Vaughan"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="lg:pt-2">
              <h2 className="text-navy-800 font-serif text-3xl font-bold mb-6 leading-snug">
                Committed to Close,<br />Personal Attention
              </h2>

              <div className="flex flex-col gap-5 text-gray-600 leading-relaxed">
                <p>
                  Sofia Smith has spent over 25 years building something rare in accounting: a practice where you work directly with the accountant on every file. No handoffs, no associates — just Sofia.
                </p>
                <p>
                  Since 1997, her reputation for PEACE OF MIND accounting has grown entirely through referrals — clients who feel genuinely supported, never surprised, and always informed about where they stand financially.
                </p>
                <p>
                  &ldquo;I am committed to providing close, personal attention to all our clients.&rdquo; That commitment holds whether you&apos;re a construction company with complex corporate needs or an individual approaching tax season for the first time.
                </p>
                <p>
                  Sofia holds her CPA, CMA, and B.A.S. designations and is accepting new clients across the Greater Toronto Area, York Region, and Vaughan.
                </p>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                {credentials.map((cred) => (
                  <div
                    key={cred}
                    className="flex items-center gap-2 bg-cream-50 border border-gray-200 px-5 py-2.5"
                  >
                    <Award size={13} className="text-gold-500" />
                    <span className="text-navy-800 font-semibold text-sm">{cred}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-navy-800 hover:bg-navy-700 text-white font-semibold px-7 py-3 text-sm transition-colors"
                >
                  Work with Sofia <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service area + industries */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14">

            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <MapPin size={17} className="text-gold-500" />
                <h2 className="text-navy-800 font-serif text-2xl font-bold">Service Area</h2>
              </div>
              <ul className="flex flex-col gap-3">
                {serviceAreas.map((area) => (
                  <li key={area} className="flex items-center gap-3 text-gray-600">
                    <span className="w-1 h-1 rounded-full bg-gold-500 shrink-0" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="flex items-center gap-2.5 mb-6">
                <Users size={17} className="text-gold-500" />
                <h2 className="text-navy-800 font-serif text-2xl font-bold">Industries We Serve</h2>
              </div>
              <ul className="flex flex-col gap-3">
                {industries.map((industry) => (
                  <li key={industry} className="flex items-center gap-3 text-gray-600">
                    <span className="w-1 h-1 rounded-full bg-gold-500 shrink-0" />
                    {industry}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
