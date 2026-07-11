import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { SITE } from '@/lib/seo';

export default function CtaSection() {
  return (
    <section
      className="relative py-24 px-6 lg:px-12 overflow-hidden"
      aria-label="Call to action"
      style={{ backgroundColor: "#1a1a18" }}
    >
      {/* Background texture */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?auto=format&fit=crop&w=1920&q=60"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-10"
      />
      <div className="absolute inset-0 bg-[#1a1a18]/80" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="flex items-center justify-center gap-3 mb-5">
          <span className="inline-block w-8 h-px bg-[#b5924c]" />
          <span className="font-body text-xs tracking-[0.25em] text-[#b5924c] uppercase">Get Started</span>
          <span className="inline-block w-8 h-px bg-[#b5924c]" />
        </div>
        <h2 className="font-display text-4xl lg:text-6xl text-white font-light leading-tight mb-6">
          Let&apos;s Create Your<br />
          <span className="font-semibold text-[#b5924c]">Dream Space</span>
        </h2>
        <p className="font-body text-stone-400 text-lg leading-relaxed max-w-2xl mx-auto mb-10">
          Ready to transform your home or office? Consult with Kanpur&apos;s finest architects and interior designers.
          Free initial consultation available.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-5 bg-[#b5924c] text-white text-sm tracking-widest uppercase font-body hover:bg-[#d4aa6a] transition-all duration-300 group"
          >
            Book Consultation
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <a
            href={`tel:${SITE.phone}`}
            className="inline-flex items-center gap-3 px-10 py-5 border border-stone-600 text-stone-300 text-sm tracking-widest uppercase font-body hover:border-white hover:text-white transition-all duration-300"
          >
            <Phone size={14} />
            Call Us Now
          </a>
        </div>
      </div>
    </section>
  );
}
