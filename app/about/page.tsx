import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/seo";
import { ArrowRight, Award, Users, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about LFH Carpenter Company — Kanpur's leading architecture, interior design and carpentry firm founded by Ganesh Vishwakarma in Harjinder Nagar.`,
  alternates: { canonical: `${SITE.url}/about` },
  openGraph: {
    title: `About LFH Carpenter Company | Architecture in Kanpur`,
    description: `Kanpur's trusted architecture and carpentry studio — our story, our team, our values.`,
    url: `${SITE.url}/about`,
  },
};

const team = [
  { name: "Ganesh Vishwakarma", role: "Founder & Master Craftsman", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Pradeep Yadav", role: "Senior Architect", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" },
  { name: "Meera Singh", role: "Lead Interior Designer", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { name: "Rohit Tiwari", role: "Project Manager", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80" },
];

const values = [
  { icon: Award, title: "Uncompromising Quality", desc: "Every joint, every finish, every surface — quality is non-negotiable at LFH." },
  { icon: Users, title: "Client-First Approach", desc: "We listen deeply. Your vision drives every design decision we make." },
  { icon: MapPin, title: "Rooted in Kanpur", desc: "Proudly local, globally inspired. We know Kanpur's climate, culture, and lifestyle." },
  { icon: Clock, title: "On-Time Delivery", desc: "We respect your time. Projects are planned and delivered within agreed timelines." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About LFH Carpenter Company",
  url: `${SITE.url}/about`,
  description: "Learn about LFH Carpenter Company's history, team, and values.",
  mainEntity: {
    "@type": "Organization",
    name: SITE.name,
    founder: { "@type": "Person", name: "Ganesh Vishwakarma" },
    foundingLocation: "Kanpur, Uttar Pradesh, India",
  },
};

export default function AboutPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="relative h-[55vh] min-h-[420px] flex items-end overflow-hidden">
        <Image src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80" alt="LFH Carpenter workshop" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-stone-950/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <p className="font-mono text-bronze-400 text-[10px] tracking-[0.25em] uppercase mb-3">Our Story</p>
          <h1 className="font-display text-ivory-50 text-6xl md:text-7xl font-light">About Us</h1>
        </div>
      </section>

      {/* Story */}
      <section className="bg-ivory-50 py-24">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="line-before font-mono text-bronze-500 text-[10px] tracking-[0.25em] uppercase mb-5">Who We Are</p>
            <h2 className="font-display text-charcoal-900 text-4xl md:text-5xl font-light leading-tight mb-6">
              Founded on Craftsmanship,<br /><em className="not-italic text-bronze-600">Grown on Trust</em>
            </h2>
            <p className="font-body text-charcoal-600 text-base leading-relaxed mb-4">
              LFH Carpenter Company was established by Ganesh Vishwakarma in Harjinder Nagar, Kanpur. What began as a dedicated carpentry workshop has grown into a full-service design and construction firm trusted by hundreds of residential and commercial clients across Uttar Pradesh.
            </p>
            <p className="font-body text-charcoal-600 text-base leading-relaxed mb-4">
              Our multidisciplinary team brings together architects, interior designers, and master craftsmen under one roof — enabling a seamlessly integrated approach to every project from concept to completion.
            </p>
            <p className="font-body text-charcoal-600 text-base leading-relaxed mb-8">
              We believe great spaces don't just look beautiful — they work beautifully. Functionality, durability, and timeless aesthetic are the three pillars that define every LFH project.
            </p>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-bronze-500 hover:bg-bronze-600 text-ivory-50 font-body text-[11px] tracking-[0.18em] uppercase px-7 py-3.5 transition-all duration-300">
              Start a Project <ArrowRight size={13} />
            </Link>
          </div>
          <div className="relative h-[480px]">
            <div className="absolute top-0 right-0 w-[80%] h-[72%] overflow-hidden img-zoom">
              <Image src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80" alt="LFH team at work" fill className="object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 w-[50%] h-[46%] overflow-hidden img-zoom border-4 border-ivory-50">
              <Image src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500&q=80" alt="Architecture blueprint" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-charcoal-950 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="font-mono text-bronze-400 text-[10px] tracking-[0.25em] uppercase mb-4">Our Philosophy</p>
            <h2 className="font-display text-ivory-50 text-4xl md:text-5xl font-light">What Drives Us</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-charcoal-800/30">
            {values.map((v) => (
              <div key={v.title} className="bg-charcoal-950 p-8 hover:bg-charcoal-900 transition-colors duration-300">
                <v.icon size={28} className="text-bronze-400 mb-5" />
                <h3 className="font-display text-ivory-100 text-xl font-medium mb-3">{v.title}</h3>
                <p className="font-body text-charcoal-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-ivory-100 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="font-mono text-bronze-500 text-[10px] tracking-[0.25em] uppercase mb-4">The People</p>
            <h2 className="font-display text-charcoal-900 text-4xl md:text-5xl font-light">
              Meet Our <em className="not-italic text-bronze-600">Team</em>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((m) => (
              <div key={m.name} className="group text-center">
                <div className="relative w-full aspect-[3/4] overflow-hidden img-zoom mb-5">
                  <Image src={m.img} alt={m.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                </div>
                <h3 className="font-display text-charcoal-900 text-xl font-medium">{m.name}</h3>
                <p className="font-mono text-bronze-500 text-[9px] tracking-[0.18em] uppercase mt-1">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
