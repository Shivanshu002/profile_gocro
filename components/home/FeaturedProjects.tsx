"use client";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "The Vishwakarma Residence",
    category: "Residential Architecture",
    location: "Civil Lines, Kanpur",
    img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    title: "Harmony Office Suite",
    category: "Commercial Interior",
    location: "Swaroop Nagar, Kanpur",
    img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&q=80",
    span: "lg:col-span-1",
  },
  {
    title: "The Oak Dining Collection",
    category: "Custom Carpentry",
    location: "Kidwai Nagar, Kanpur",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
    span: "lg:col-span-1",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="bg-[#fdfcfa] py-24 px-6 lg:px-12" aria-labelledby="projects-heading">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block w-8 h-px bg-[#b5924c]" />
              <span className="font-body text-xs tracking-[0.25em] text-[#b5924c] uppercase">Our Work</span>
            </div>
            <h2 id="projects-heading" className="font-display text-4xl lg:text-5xl text-[#1a1a18] font-light">
              Selected<br />
              <span className="font-semibold">Projects</span>
            </h2>
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 font-body text-sm tracking-widest uppercase text-[#b5924c] border-b border-[#b5924c] pb-1 hover:gap-4 transition-all duration-300"
          >
            Full Gallery <ArrowUpRight size={14} />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {projects.map((p) => (
            <div
              key={p.title}
              className={`relative overflow-hidden group cursor-pointer ${p.span}`}
              style={{ minHeight: "280px" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.img}
                alt={`${p.title} – ${p.category} in ${p.location}`}
                className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-[#1a1a18]/30 group-hover:bg-[#1a1a18]/60 transition-colors duration-500" />
              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-400">
                <div className="font-body text-xs tracking-[0.2em] text-[#b5924c] uppercase mb-2">
                  {p.category}
                </div>
                <h3 className="font-display text-xl text-white font-semibold">{p.title}</h3>
                <div className="font-body text-xs text-stone-400 mt-1 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {p.location} <ArrowUpRight size={10} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
