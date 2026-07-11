import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/seo";
import { ArrowRight, Building2, Sofa, Hammer, ChefHat, Layers, PenTool } from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description: `LFH Carpenter Company offers architecture design, interior design, custom carpentry, modular kitchens, false ceiling and commercial fitout services in Kanpur, UP.`,
  alternates: { canonical: `${SITE.url}/services` },
  openGraph: { title: "Services | LFH Carpenter Company Kanpur", url: `${SITE.url}/services` },
};

const services = [
  {
    icon: Building2,
    title: "Architectural Design",
    desc: "Complete architectural solutions for residential and commercial projects — from concept drawings and structural planning to permit-ready blueprints.",
    features: ["Site analysis & feasibility", "Floor plan & elevation design", "3D visualization", "Working drawings & permits"],
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
  },
  {
    icon: Sofa,
    title: "Interior Design",
    desc: "Transformative interiors that balance aesthetics with function. We create cohesive spaces that reflect your personality and lifestyle.",
    features: ["Space planning & layout", "Material & finish selection", "Lighting design", "Furniture & decor curation"],
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
  },
  {
    icon: Hammer,
    title: "Custom Carpentry",
    desc: "Precision-crafted woodwork including wardrobes, bed frames, TV units, bookshelves, and decorative paneling built to your exact specifications.",
    features: ["Custom wardrobe design", "TV & entertainment units", "Bed & bedroom furniture", "Decorative wood paneling"],
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
  },
  {
    icon: ChefHat,
    title: "Modular Kitchens",
    desc: "Functional, elegant modular kitchen solutions — from compact 1BHK kitchens to premium open-plan cooking spaces.",
    features: ["L-shape, U-shape & island kitchens", "Premium hardware & shutters", "Countertop selection", "Chimney & appliance integration"],
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80",
  },
  {
    icon: Layers,
    title: "False Ceiling & POP",
    desc: "Creative false ceiling designs in gypsum, POP, and wooden strips that add depth, character, and concealed lighting to any room.",
    features: ["Gypsum & POP false ceilings", "Cove & tray ceiling designs", "Integrated LED lighting", "Acoustic panels"],
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    icon: PenTool,
    title: "Commercial Fitouts",
    desc: "End-to-end commercial interior solutions for offices, retail stores, restaurants, clinics and hospitality spaces.",
    features: ["Office interiors & partitions", "Retail display systems", "Restaurant & cafe design", "Signage & branding integration"],
    img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  provider: { "@type": "LocalBusiness", name: SITE.name },
  areaServed: "Kanpur, Uttar Pradesh, India",
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Design & Construction Services",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.desc },
    })),
  },
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative h-[50vh] min-h-[380px] flex items-end overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80" alt="LFH services" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-stone-950/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <p className="font-mono text-bronze-400 text-[10px] tracking-[0.25em] uppercase mb-3">What We Offer</p>
          <h1 className="font-display text-ivory-50 text-6xl md:text-7xl font-light">Our Services</h1>
        </div>
      </section>

      {/* Services List */}
      <section className="bg-ivory-50 py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-0">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${i % 2 !== 0 ? "lg:flex-row-reverse" : ""}`}
            >
              <div className={`relative aspect-[4/3] overflow-hidden img-zoom ${i % 2 !== 0 ? "lg:order-2" : ""}`}>
                <Image src={s.img} alt={s.title} fill className="object-cover" />
              </div>
              <div className={`bg-${i % 2 === 0 ? "ivory-100" : "charcoal-950"} p-12 lg:p-16 flex flex-col justify-center ${i % 2 !== 0 ? "lg:order-1" : ""}`}>
                <s.icon size={28} className="text-bronze-400 mb-5" />
                <h2 className={`font-display text-3xl md:text-4xl font-light mb-4 ${i % 2 !== 0 ? "text-ivory-50" : "text-charcoal-900"}`}>
                  {s.title}
                </h2>
                <p className={`font-body text-base leading-relaxed mb-6 ${i % 2 !== 0 ? "text-charcoal-400" : "text-charcoal-600"}`}>
                  {s.desc}
                </p>
                <ul className="space-y-2 mb-8">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-bronze-400 rounded-full shrink-0" />
                      <span className={`font-body text-sm ${i % 2 !== 0 ? "text-charcoal-300" : "text-charcoal-600"}`}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="self-start inline-flex items-center gap-2 border border-bronze-400 text-bronze-400 hover:bg-bronze-500 hover:text-ivory-50 hover:border-bronze-500 font-body text-[11px] tracking-[0.18em] uppercase px-6 py-3 transition-all duration-300">
                  Enquire Now <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-bronze-500 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="font-display text-ivory-50 text-4xl md:text-5xl font-light mb-4">Have a Project in Mind?</h2>
          <p className="font-body text-ivory-200 text-base leading-relaxed mb-8">Get in touch for a free consultation and customized quote.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-stone-950 hover:bg-charcoal-900 text-ivory-50 font-body text-[11px] tracking-[0.18em] uppercase px-9 py-4 transition-all duration-300">
            Contact Us <ArrowRight size={13} />
          </Link>
        </div>
      </section>
    </>
  );
}
