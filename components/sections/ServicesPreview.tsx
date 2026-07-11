import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Architectural Design",
    desc: "From concept to blueprint — we design homes, offices and commercial spaces that reflect your vision with structural precision.",
    img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600&q=80",
  },
  {
    number: "02",
    title: "Interior Design",
    desc: "Curated interiors that balance beauty and function. Every room tells your story through thoughtful material selection and spatial flow.",
    img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80",
  },
  {
    number: "03",
    title: "Custom Carpentry",
    desc: "Precision-crafted furniture, cabinetry and woodwork built to last. Each piece is hand-finished for an heirloom quality.",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  },
  {
    number: "04",
    title: "Modular Kitchens",
    desc: "Functional, elegant modular kitchen solutions tailored to your cooking habits and aesthetic preferences.",
    img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
  },
];

export default function ServicesPreview() {
  return (
    <section className="bg-ivory-100 py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <p className="line-before font-mono text-bronze-500 text-[10px] tracking-[0.25em] uppercase mb-4">
              What We Do
            </p>
            <h2 className="font-display text-charcoal-900 text-5xl md:text-6xl font-light leading-tight">
              Our Core<br /><em className="not-italic text-bronze-600">Services</em>
            </h2>
          </div>
          <Link
            href="/services"
            className="self-start md:self-end flex items-center gap-2 border-b border-charcoal-400 pb-1 font-body text-[11px] tracking-[0.18em] uppercase text-charcoal-600 hover:text-bronze-600 hover:border-bronze-400 transition-colors duration-200"
          >
            All Services <ArrowUpRight size={13} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-charcoal-200">
          {services.map((s) => (
            <div
              key={s.number}
              className="group bg-ivory-100 p-8 hover:bg-charcoal-950 transition-all duration-500 cursor-pointer"
            >
              <p className="font-mono text-bronze-400 text-[10px] tracking-[0.2em] mb-6">{s.number}</p>
              <div className="overflow-hidden mb-6 aspect-[4/3] img-zoom">
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <h3 className="font-display text-charcoal-900 group-hover:text-ivory-100 text-2xl font-medium mb-3 transition-colors duration-300">
                {s.title}
              </h3>
              <p className="font-body text-charcoal-500 group-hover:text-charcoal-400 text-sm leading-relaxed transition-colors duration-300">
                {s.desc}
              </p>
              <div className="mt-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="font-mono text-bronze-400 text-[9px] tracking-widest uppercase">Learn More</span>
                <ArrowUpRight size={12} className="text-bronze-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
