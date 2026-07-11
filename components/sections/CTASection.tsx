import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="relative py-32 overflow-hidden">
      <Image
        src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920&q=80"
        alt="Premium interior design Kanpur"
        fill
        className="object-cover"
      />
      <div className="absolute inset-0 bg-stone-950/75" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <p className="font-mono text-bronze-400 text-[10px] tracking-[0.3em] uppercase mb-6">Start Your Project</p>
        <h2 className="font-display text-ivory-50 text-5xl md:text-6xl font-light leading-tight mb-6">
          Ready to Transform<br />
          <em className="text-bronze-300 not-italic">Your Space?</em>
        </h2>
        <p className="font-body text-charcoal-300 text-base leading-relaxed mb-10 max-w-xl mx-auto">
          Book a free consultation with our design team. We'll visit your space, understand your vision, and deliver a detailed proposal — no obligation.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/contact"
            className="flex items-center gap-2 bg-bronze-500 hover:bg-bronze-600 text-ivory-50 font-body text-[11px] tracking-[0.18em] uppercase px-9 py-4 transition-all duration-300"
          >
            Book Free Consultation <ArrowRight size={14} />
          </Link>
          <Link
            href="/gallery"
            className="flex items-center gap-2 border border-ivory-300/40 text-ivory-200 hover:border-bronze-400 hover:text-bronze-300 font-body text-[11px] tracking-[0.18em] uppercase px-9 py-4 transition-all duration-300"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
