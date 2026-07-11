import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const highlights = [
  "Award-winning architectural design team",
  "End-to-end project delivery — design to handover",
  "Premium materials sourced from trusted suppliers",
  "Transparent pricing with no hidden costs",
];

export default function AboutPreview() {
  return (
    <section className="bg-stone-950 py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images collage */}
          <div className="relative">
            <div className="relative h-[520px]">
              <div className="absolute top-0 left-0 w-[70%] h-[72%] overflow-hidden img-zoom">
                <Image
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=80"
                  alt="LFH Carpenter architectural project"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[52%] h-[54%] overflow-hidden img-zoom border-4 border-stone-950">
                <Image
                  src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=80"
                  alt="Carpenter craftsman at work"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Badge */}
              <div className="absolute top-[68%] left-[4%] bg-bronze-500 px-5 py-4 z-10">
                <p className="font-display text-ivory-50 text-3xl font-light">12+</p>
                <p className="font-mono text-ivory-200 text-[9px] tracking-[0.15em] uppercase">Years of Excellence</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <p className="line-before font-mono text-bronze-400 text-[10px] tracking-[0.25em] uppercase mb-5">
              About LFH
            </p>
            <h2 className="font-display text-ivory-50 text-5xl md:text-6xl font-light leading-tight mb-6">
              Built on Trust,<br />
              <em className="text-bronze-300 not-italic">Defined by Craft</em>
            </h2>
            <p className="font-body text-charcoal-400 text-base leading-relaxed mb-5">
              LFH Carpenter Company was founded by master craftsman Ganesh Vishwakarma in Kanpur's Harjinder Nagar with a singular mission — to bring world-class design sensibility and uncompromising craftsmanship to every project, regardless of scale.
            </p>
            <p className="font-body text-charcoal-400 text-base leading-relaxed mb-8">
              Over a decade later, we remain Kanpur's most trusted name for architecture, interior design, and bespoke carpentry, serving both residential clients and commercial establishments across Uttar Pradesh.
            </p>

            <ul className="space-y-3 mb-10">
              {highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <CheckCircle2 size={16} className="text-bronze-400 mt-0.5 shrink-0" />
                  <span className="font-body text-charcoal-300 text-sm">{h}</span>
                </li>
              ))}
            </ul>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 bg-transparent border border-bronze-400 text-bronze-400 hover:bg-bronze-500 hover:text-ivory-50 hover:border-bronze-500 font-body text-[11px] tracking-[0.18em] uppercase px-7 py-3.5 transition-all duration-300"
            >
              Our Story <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
