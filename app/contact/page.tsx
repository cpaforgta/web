import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Call 416-399-6199 or email sofia@cpaforgta.ca. Sofia responds personally to every enquiry — no phone trees, no intake forms. Serving GTA, York Region, and Vaughan.",
  openGraph: {
    title: "Contact Sofia Smith CPA",
    description:
      "Call 416-399-6199 or email sofia@cpaforgta.ca. Sofia responds personally to every enquiry.",
    url: "https://www.cpaforgta.ca/contact/",
  },
};

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "416-399-6199",
    href: "tel:4163996199",
  },
  {
    icon: Mail,
    label: "Email",
    value: "sofia@cpaforgta.ca",
    href: "mailto:sofia@cpaforgta.ca",
  },
  {
    icon: MapPin,
    label: "Service Area",
    value: "GTA, York Region & Vaughan",
    href: null,
  },
  {
    icon: Clock,
    label: "Established",
    value: "In practice since 1997",
    href: null,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-20 bg-navy-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold-400 text-xs font-semibold tracking-[0.3em] uppercase mb-4">Reach Out</p>
          <h1 className="text-white font-serif text-5xl lg:text-6xl font-bold">Get in Touch</h1>
          <p className="text-white/55 text-xl mt-4 max-w-lg leading-relaxed">
            Sofia responds personally to every enquiry — no phone trees, no intake forms.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">

            {/* Contact cards */}
            <div className="flex flex-col gap-4">
              {contactDetails.map((item) => (
                <div
                  key={item.label}
                  className="bg-cream-50 border border-gray-100 p-6 flex items-start gap-5"
                >
                  <div className="w-10 h-10 bg-navy-800 flex items-center justify-center shrink-0">
                    <item.icon size={15} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-1">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-navy-800 font-semibold text-xl hover:text-gold-600 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-navy-800 font-semibold text-xl">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Message */}
            <div className="flex flex-col justify-center">
              <h2 className="text-navy-800 font-serif text-3xl font-bold mb-5 leading-snug">
                Personal Attention<br />from Day One
              </h2>
              <div className="flex flex-col gap-4 text-gray-600 leading-relaxed">
                <p>
                  When you contact Sofia Smith CPA, you speak directly with Sofia. No gatekeepers, no junior staff — just a knowledgeable accountant who takes the time to understand your unique situation.
                </p>
                <p>
                  If you&apos;ve been looking for an accountant you can actually talk to, this is a good place to start. New clients are always welcome.
                </p>
              </div>

              <blockquote className="mt-8 p-6 border-l-4 border-gold-500 bg-cream-50">
                <p className="text-navy-800 font-serif italic text-lg leading-relaxed">
                  &ldquo;I am committed to providing close, personal attention to all our clients.&rdquo;
                </p>
                <footer className="text-gray-400 text-sm mt-3">
                  — Sofia Smith, CPA, CMA, B.A.S.
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
