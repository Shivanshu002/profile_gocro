import type { Metadata } from "next";
import { SITE } from "@/lib/seo";
import ContactForm from "@/components/sections/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact LFH Carpenter Company in Kanpur for architecture, interior design and carpentry services. Located in Harjinder Nagar near Akash Ganga Vihar Colony.`,
  alternates: { canonical: `${SITE.url}/contact` },
  openGraph: { title: "Contact | LFH Carpenter Company Kanpur", url: `${SITE.url}/contact` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact LFH Carpenter Company",
  url: `${SITE.url}/contact`,
  mainEntity: {
    "@type": "LocalBusiness",
    name: SITE.name,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near Akash Ganga Vihar Colony, Harjinder Nagar",
      addressLocality: "Kanpur",
      addressRegion: "Uttar Pradesh",
      postalCode: "208007",
      addressCountry: "IN",
    },
  },
};

const info = [
  { icon: MapPin, label: "Address", value: SITE.address },
  { icon: Phone, label: "Phone", value: SITE.phone, href: `tel:${SITE.phone}` },
  { icon: Mail, label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: Clock, label: "Working Hours", value: "Mon–Sat: 9:00 AM – 7:00 PM" },
];

export default function ContactPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section
        className="relative h-[45vh] min-h-[340px] flex items-end overflow-hidden"
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920&q=80)", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-stone-950/70" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <p className="font-mono text-bronze-400 text-[10px] tracking-[0.25em] uppercase mb-3">Get In Touch</p>
          <h1 className="font-display text-ivory-50 text-6xl md:text-7xl font-light">Contact Us</h1>
        </div>
      </section>

      <section className="bg-ivory-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Info */}
          <div className="lg:col-span-2">
            <p className="line-before font-mono text-bronze-500 text-[10px] tracking-[0.25em] uppercase mb-5">Reach Us</p>
            <h2 className="font-display text-charcoal-900 text-4xl font-light mb-8">
              Let's Build<br /><em className="not-italic text-bronze-600">Something Together</em>
            </h2>
            <p className="font-body text-charcoal-500 text-sm leading-relaxed mb-10">
              Whether you have a new project, need a renovation estimate, or simply want to explore ideas — our team is here to help. Reach out and we'll respond within 24 hours.
            </p>
            <div className="space-y-6">
              {info.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="w-10 h-10 border border-bronze-400/40 flex items-center justify-center shrink-0">
                    <item.icon size={15} className="text-bronze-400" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] tracking-[0.18em] uppercase text-charcoal-400 mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="font-body text-charcoal-700 text-sm hover:text-bronze-600 transition-colors">{item.value}</a>
                    ) : (
                      <p className="font-body text-charcoal-700 text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Map embed placeholder */}
            <div className="mt-10 bg-charcoal-100 border border-charcoal-200 h-48 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={24} className="text-bronze-400 mx-auto mb-2" />
                <p className="font-mono text-[9px] tracking-widest text-charcoal-400 uppercase">Harjinder Nagar, Kanpur</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
