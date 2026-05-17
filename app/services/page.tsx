import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Building2, TrendingUp, Star, ArrowRight } from "lucide-react";
import { LucideIcon } from "lucide-react";

export const metadata: Metadata = {
  title: "Client Services",
  description:
    "Tax preparation, financial statements, succession consulting, and specialized accounting for GTA businesses and individuals. Corporate & personal tax since 1997.",
  openGraph: {
    title: "Client Services | Sofia Smith CPA",
    description:
      "Tax, accounting, consulting, and special situations — handled by Sofia directly on every file.",
    url: "https://www.cpaforgta.ca/services/",
  },
};

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  details: string[];
  forWhom: string;
}

const services: Service[] = [
  {
    icon: FileText,
    title: "Tax Services",
    description:
      "Corporate and personal returns filed accurately and on time — with a forward-looking eye on what you can save next year.",
    details: [
      "Corporate tax return preparation and filing",
      "Personal income tax returns",
      "Tax planning and year-ahead strategy",
      "CRA correspondence and audit support",
    ],
    forWhom:
      "Business owners, self-employed professionals, and individuals who want their taxes done right — and kept as low as the law allows.",
  },
  {
    icon: Building2,
    title: "Accounting Services",
    description:
      "Clean, accurate financial statements prepared when you need them, so your business always has a clear picture of where it stands.",
    details: [
      "Annual financial statement preparation",
      "Bookkeeping and records management",
      "Financial reporting for management and lenders",
      "Year-end close and reconciliations",
    ],
    forWhom:
      "Growing businesses that need reliable financial records — whether for internal decisions, bank financing, or investor reporting.",
  },
  {
    icon: TrendingUp,
    title: "Consulting Services",
    description:
      "Long-term thinking for business owners who want to plan ahead, not just react at year-end.",
    details: [
      "Business succession planning",
      "Business structure and ownership advisory",
      "Financial planning and forecasting",
      "Advisory on major business decisions",
    ],
    forWhom:
      "Business owners thinking seriously about the future — whether that's passing the business on, restructuring for growth, or planning an exit.",
  },
  {
    icon: Star,
    title: "Special Situations",
    description:
      "Some accounting needs don't fit neatly into a category. If you have a complex or unusual situation, Sofia has the experience to help.",
    details: [
      "Complex multi-entity and ownership structures",
      "Partnership and joint venture accounting",
      "Unusual or one-time financial transactions",
      "Situations that require experienced judgment",
    ],
    forWhom:
      "If you've called other accountants and weren't sure they understood your situation, this is where we come in.",
  },
];

const industries = [
  "Construction companies",
  "IT consultants",
  "Partnerships",
  "Joint ventures",
  "Sole proprietorships",
];

export default function ServicesPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-navy-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">What We Offer</p>
          <h1 className="text-white font-serif text-5xl lg:text-6xl font-bold">Client Services</h1>
          <p className="text-white/55 text-xl mt-4 max-w-lg leading-relaxed">
            Accounting, tax, and strategic consulting — handled by Sofia directly on every file.
          </p>
        </div>
      </section>

      {/* Service list */}
      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col divide-y divide-gray-100">
            {services.map((service) => (
              <div key={service.title} className="py-14 first:pt-0 last:pb-0">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <div className="w-11 h-11 bg-gold-500/10 flex items-center justify-center shrink-0">
                        <service.icon size={20} className="text-gold-500" />
                      </div>
                      <h2 className="text-navy-800 font-serif text-2xl font-bold">{service.title}</h2>
                    </div>
                    <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                    <ul className="flex flex-col gap-2.5">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-3 text-gray-600 text-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0 mt-1.5" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-cream-50 border border-gray-100 p-8">
                    <p className="text-navy-800 font-serif font-bold mb-3">Who this is for</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{service.forWhom}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-navy-800 font-serif text-3xl font-bold mb-3">Industries We Specialize In</h2>
          <p className="text-gray-500 mb-8">We know these sectors well. That means fewer surprises and better advice.</p>
          <div className="flex flex-wrap gap-3">
            {industries.map((industry) => (
              <span
                key={industry}
                className="bg-white border border-gray-200 text-navy-800 text-sm px-5 py-2.5 font-medium"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA bar */}
      <section className="py-14 bg-navy-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-white font-serif text-2xl font-bold">Ready to get started?</h2>
            <p className="text-white/55 mt-1 text-sm">Sofia responds directly to every enquiry.</p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold px-8 py-4 text-sm whitespace-nowrap transition-colors shrink-0"
          >
            Contact Sofia <ArrowRight size={14} />
          </Link>
        </div>
      </section>
    </>
  );
}
