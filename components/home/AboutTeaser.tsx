"use client";
import Link from "next/link";
import { ArrowRight, Award, Users, Star } from "lucide-react";

const highlights = [
  { icon: Award, title: "Award-Winning Design", desc: "Recognized for excellence in architecture and craftsmanship across Uttar Pradesh." },
  { icon: Users, title: "Client-Centric Approach", desc: "Every project begins with listening. Your vision guides our every decision." },
  { icon: Star, title: "Uncompromising Quality", desc: "From raw materials to final finish, we accept nothing less than perfection." },
];

export default function AboutTeaser() {
  return (
    <section className="bg-[#1a1a18] py-24 px-6 lg:px-12" aria-labelledby="about-teaser-heading">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Image stack */}
        <div className="relative h-[500px] hidden lg:block">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80"
            alt="LFH Carpenter Company – Architecture studio Kanpur"
            className="absolute top-0 left-0 w-3/4 h-3/4 object-cover"
            loading="lazy"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=600&q=80"
            alt="Interior design craftsmanship Kanpur"
            className="absolute bottom-0 right-0 w-1/2 h-1/2 object-cover border-4 border-[#1a1a18]"
            loading="lazy"
          />
          {/* Brass accent */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border-2 border-[#b5924c] bg-[#b5924c]/10" />
          {/* Badge */}
          <div className="absolute bottom-8 left-0 bg-[#b5924c] px-6 py-4">
            <div className="font-display text-3xl text-white font-bold">15+</div>
            <div className="font-body text-xs text-white/80 tracking-wider uppercase">Years of Excellence</div>
          </div>
        </div>

        {/* Right: Content */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-block w-8 h-px bg-[#b5924c]" />
            <span className="font-body text-xs tracking-[0.25em] text-[#b5924c] uppercase">
              About LFH
            </span>
          </div>
          <h2 id="about-teaser-heading" className="font-display text-4xl lg:text-5xl text-white font-light leading-tight mb-6">
            Building Kanpur&apos;s<br />
            <span className="font-semibold text-[#b5924c]">Finest Spaces</span>
          </h2>
          <p className="font-body text-stone-400 leading-relaxed mb-4">
            Founded by Ganesh Vishwakarma, LFH Carpenter Company has been Kanpur&apos;s most trusted name in
            architecture, interior design, and custom carpentry. From Harjinder Nagar to across Uttar Pradesh,
            our work speaks through spaces that endure.
          </p>
          <p className="font-body text-stone-500 leading-relaxed mb-10">
            We combine traditional craftsmanship with contemporary design sensibilities — delivering spaces that
            are not just beautiful, but deeply livable and functionally superior.
          </p>

          <div className="space-y-5 mb-10">
            {highlights.map((h) => (
              <div key={h.title} className="flex gap-4 items-start group">
                <div className="w-10 h-10 flex-shrink-0 border border-stone-700 flex items-center justify-center group-hover:border-[#b5924c] transition-colors duration-300">
                  <h.icon size={16} className="text-[#b5924c]" />
                </div>
                <div>
                  <div className="font-body text-sm text-white font-medium mb-1">{h.title}</div>
                  <div className="font-body text-xs text-stone-500 leading-relaxed">{h.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <Link
            href="/about"
            className="inline-flex items-center gap-3 px-8 py-4 border border-[#b5924c] text-[#b5924c] text-xs tracking-[0.2em] uppercase font-body hover:bg-[#b5924c] hover:text-white transition-all duration-300 group"
          >
            Our Story <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
