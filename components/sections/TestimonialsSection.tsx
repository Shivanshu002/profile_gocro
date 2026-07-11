"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Agarwal",
    role: "Homeowner, Civil Lines Kanpur",
    text: "LFH transformed our 3BHK completely. Ganesh ji and his team worked with exceptional precision on the woodwork and false ceiling. The quality is outstanding — every detail was handled with care.",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Restaurant Owner, Kanpur",
    text: "We hired LFH for our restaurant's complete interior. The result was beyond expectations — a warm, elegant space that our customers absolutely love. Highly recommend their design team.",
    rating: 5,
  },
  {
    name: "Ankit Gupta",
    role: "Office Developer, Naubasta",
    text: "Professional, punctual, and the craftsmanship is second to none. Our modular office furniture and partition work is perfect. Will definitely hire LFH for future projects.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const t = testimonials[current];

  return (
    <section className="bg-charcoal-900 py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <p className="font-mono text-bronze-400 text-[10px] tracking-[0.25em] uppercase mb-10">
          — Client Testimonials —
        </p>
        <Quote size={40} className="text-bronze-400/30 mx-auto mb-8" />
        <p className="font-display text-ivory-100 text-3xl md:text-4xl font-light italic leading-relaxed mb-10">
          "{t.text}"
        </p>
        <div className="flex items-center justify-center gap-2 mb-2">
          {Array.from({ length: t.rating }).map((_, i) => (
            <span key={i} className="text-bronze-400 text-sm">★</span>
          ))}
        </div>
        <p className="font-body text-ivory-200 text-sm font-medium">{t.name}</p>
        <p className="font-mono text-charcoal-500 text-[10px] tracking-widest uppercase mt-1">{t.role}</p>

        {/* Dots + Controls */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button onClick={prev} className="w-9 h-9 border border-charcoal-600 flex items-center justify-center hover:border-bronze-400 hover:text-bronze-400 text-charcoal-400 transition-colors">
            <ChevronLeft size={16} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === current ? "bg-bronze-400 w-6" : "bg-charcoal-600"}`}
              />
            ))}
          </div>
          <button onClick={next} className="w-9 h-9 border border-charcoal-600 flex items-center justify-center hover:border-bronze-400 hover:text-bronze-400 text-charcoal-400 transition-colors">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
