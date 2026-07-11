"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Residential Architecture",
    desc: "Bespoke home designs that balance aesthetics, functionality, and your unique lifestyle. From concept to completion.",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  },
  {
    number: "02",
    title: "Interior Design",
    desc: "Transforming interiors into curated living experiences. Every detail considered, every space perfected.",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=800&q=80",
  },
  {
    number: "03",
    title: "Custom Carpentry",
    desc: "Master crafted woodwork — from statement furniture to precision built-ins, tailored to your exact vision.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
  },
  {
    number: "04",
    title: "Commercial Design",
    desc: "Offices, retail spaces, and hospitality environments designed to inspire and perform.",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
  },
];

export default function ServicesPreview() {
  return (
    <section className="bg-[#fdfcfa] py-24 px-6 lg:px-12" aria-labelledby="services-heading">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-8 h-px bg-[#b5924c]" />
              <span className="font-body text-xs tracking-[0.25em] text-[#b5924c] uppercase">
                What We Do
              </span>
            </div>
            <h2 id="services-heading" className="font-display text-4xl lg:text-5xl text-[#1a1a18] font-light">
              Crafting Excellence<br />
              <span className="font-semibold">Across Every Domain</span>
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-body text-sm tracking-widest uppercase text-[#b5924c] border-b border-[#b5924c] pb-1 hover:gap-4 transition-all duration-300"
          >
            All Services <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-stone-200">
          {services.map((s) => (
            <div
              key={s.number}
              className="bg-[#fdfcfa] group relative overflow-hidden hover-lift cursor-pointer"
            >
              <div className="h-56 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#1a1a18]/20 group-hover:bg-[#1a1a18]/40 transition-colors duration-500" />
                <div className="absolute top-4 left-4 font-display text-4xl text-white/20 font-bold select-none">
                  {s.number}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl text-[#1a1a18] font-semibold mb-3 group-hover:text-[#b5924c] transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="font-body text-sm text-stone-500 leading-relaxed">{s.desc}</p>
                <div className="mt-4 flex items-center gap-2 font-body text-xs tracking-wider text-[#b5924c] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Learn More <ArrowUpRight size={12} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
