"use client";
import { useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

const categories = ["All", "Architecture", "Interiors", "Carpentry", "Kitchen", "Commercial"];

const projects = [
  { cat: "Architecture", title: "Residential Villa, Civil Lines", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&q=80" },
  { cat: "Interiors", title: "Modern Living Room, Swaroop Nagar", img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=700&q=80" },
  { cat: "Kitchen", title: "Modular Kitchen, Kakadeo", img: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=700&q=80" },
  { cat: "Carpentry", title: "Custom Wardrobe Suite", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=700&q=80" },
  { cat: "Commercial", title: "Corporate Office, Naveen Market", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80" },
  { cat: "Interiors", title: "Master Bedroom, Kidwai Nagar", img: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=700&q=80" },
  { cat: "Architecture", title: "Commercial Complex, GT Road", img: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=700&q=80" },
  { cat: "Commercial", title: "Restaurant Interior, Mall Road", img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700&q=80" },
  { cat: "Interiors", title: "Luxury Bathroom, Arya Nagar", img: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=700&q=80" },
  { cat: "Carpentry", title: "Home Library & Study", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700&q=80" },
  { cat: "Kitchen", title: "Island Kitchen, Shyam Nagar", img: "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=700&q=80" },
  { cat: "Interiors", title: "Kids Room, Rawatpur", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700&q=80" },
];

export default function GalleryClient() {
  const [active, setActive] = useState("All");
  const [lightbox, setLightbox] = useState<null | { img: string; title: string }>(null);

  const filtered = active === "All" ? projects : projects.filter((p) => p.cat === active);

  return (
    <section className="bg-ivory-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-12">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className={`font-mono text-[10px] tracking-[0.18em] uppercase px-5 py-2.5 border transition-all duration-200 ${
                active === c
                  ? "bg-bronze-500 border-bronze-500 text-ivory-50"
                  : "border-charcoal-300 text-charcoal-500 hover:border-bronze-400 hover:text-bronze-500"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((p, i) => (
            <div
              key={i}
              className="break-inside-avoid relative overflow-hidden group cursor-pointer img-zoom"
              onClick={() => setLightbox({ img: p.img, title: p.title })}
            >
              <div className="relative w-full" style={{ paddingBottom: i % 3 === 0 ? "130%" : i % 3 === 1 ? "75%" : "100%" }}>
                <Image src={p.img} alt={p.title} fill className="object-cover" />
              </div>
              <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/60 transition-all duration-400 flex flex-col items-center justify-center">
                <p className="font-display text-ivory-50 text-lg font-light text-center px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                  {p.title}
                </p>
                <span className="font-mono text-bronze-400 text-[9px] tracking-widest uppercase mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {p.cat}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/95 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button className="absolute top-6 right-6 text-ivory-300 hover:text-bronze-400 transition-colors">
            <X size={28} />
          </button>
          <div className="relative max-w-5xl w-full max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <div className="relative w-full h-[80vh]">
              <Image src={lightbox.img} alt={lightbox.title} fill className="object-contain" />
            </div>
            <p className="font-display text-ivory-200 text-xl text-center mt-4">{lightbox.title}</p>
          </div>
        </div>
      )}
    </section>
  );
}
