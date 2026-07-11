"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Rajesh Verma",
    role: "Homeowner, Civil Lines Kanpur",
    text: "LFH Carpenter Company transformed our home completely. Ganesh ji and his team brought a level of craftsmanship we didn't know was possible in Kanpur. Every detail was thoughtful, every finish was perfect.",
    rating: 5,
  },
  {
    name: "Priya Srivastava",
    role: "Business Owner, Swaroop Nagar",
    text: "We hired LFH for our office interior and the result exceeded every expectation. The space now reflects our brand perfectly. Professional, punctual, and brilliant designers.",
    rating: 5,
  },
  {
    name: "Amit Tiwari",
    role: "Architect, Kanpur Nagar",
    text: "As an architect myself, I have high standards. LFH's carpentry work on our joint project was exceptional. Their wood craftsmanship and attention to structural detail is unmatched in the region.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const t = testimonials[current];

  return (
    <section className="bg-[#f7f3ee] py-24 px-6 lg:px-12" aria-labelledby="testimonials-heading">
      <div className="max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="inline-block w-8 h-px bg-[#b5924c]" />
          <span className="font-body text-xs tracking-[0.25em] text-[#b5924c] uppercase">
            Client Words
          </span>
          <span className="inline-block w-8 h-px bg-[#b5924c]" />
        </div>
        <h2 id="testimonials-heading" className="font-display text-4xl text-[#1a1a18] font-light mb-16">
          What Our Clients Say
        </h2>

        <div className="relative">
          {/* Quote icon */}
          <Quote size={48} className="text-[#b5924c]/20 mx-auto mb-6" />

          {/* Stars */}
          <div className="flex justify-center gap-1 mb-6">
            {Array.from({ length: t.rating }).map((_, i) => (
              <span key={i} className="text-[#b5924c] text-lg">★</span>
            ))}
          </div>

          <blockquote className="font-display text-xl lg:text-2xl text-[#1a1a18] font-light leading-relaxed italic mb-8">
            &ldquo;{t.text}&rdquo;
          </blockquote>

          <div className="flex flex-col items-center gap-1">
            <div className="w-10 h-px bg-[#b5924c] mb-3" />
            <cite className="font-body text-sm font-semibold text-[#1a1a18] not-italic">{t.name}</cite>
            <span className="font-body text-xs text-stone-500">{t.role}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-6 mt-12">
          <button
            onClick={prev}
            className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:border-[#b5924c] hover:text-[#b5924c] transition-colors duration-300"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={16} />
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  i === current ? "bg-[#b5924c] w-6" : "bg-stone-300"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 border border-stone-300 flex items-center justify-center hover:border-[#b5924c] hover:text-[#b5924c] transition-colors duration-300"
            aria-label="Next testimonial"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
