"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

// Premium architecture video from Pexels (free embed)
const HERO_VIDEO_URL =
  "https://www.pexels.com/video/2278095/download/?fps=24.0&h=1080&w=1920";
const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=85";

export default function HeroSection() {
  const [videoError, setVideoError] = useState(false);
  const hasVideo = !videoError;

  return (
    <section
      className="relative w-full min-h-screen flex items-center overflow-hidden"
      aria-label="Hero – LFH Carpenter Company"
    >
      {/* Background: Video or Fallback Image */}
      <div className="absolute inset-0 z-0">
        {hasVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
            poster={HERO_IMAGE_URL}
            onError={() => setVideoError(true)}
            aria-hidden="true"
          >
            <source
              src="https://videos.pexels.com/video-files/2278095/2278095-hd_1920_1080_24fps.mp4"
              type="video/mp4"
            />
          </video>
        ) : (
          // Fallback premium photo when video fails
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={HERO_IMAGE_URL}
            alt="Luxury interior architecture – LFH Carpenter Company Kanpur"
            className="w-full h-full object-cover"
          />
        )}
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#1a1a18]/60" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#1a1a18] to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="flex items-center gap-4 mb-8 animate-fade-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            <span className="inline-block w-10 h-px bg-[#b5924c]" />
            <span className="font-body text-xs tracking-[0.3em] text-[#b5924c] uppercase">
              Architecture · Interior · Carpentry
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display text-5xl sm:text-6xl lg:text-7xl text-white font-light leading-[1.1] mb-6 animate-fade-up opacity-0"
            style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
          >
            Spaces That
            <br />
            <em className="text-[#b5924c] not-italic font-semibold">Tell Stories.</em>
          </h1>

          {/* Sub */}
          <p
            className="font-body text-stone-300 text-lg leading-relaxed max-w-xl mb-10 animate-fade-up opacity-0"
            style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
          >
            Kanpur&apos;s premier architecture and interior design studio. We transform visions into
            extraordinary living and working environments through master craftsmanship.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-4 animate-fade-up opacity-0"
            style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#b5924c] text-white text-sm tracking-widest uppercase font-body hover:bg-[#d4aa6a] transition-all duration-300 group"
            >
              Explore Services
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-3 px-8 py-4 border border-white/40 text-white text-sm tracking-widest uppercase font-body hover:border-[#b5924c] hover:text-[#b5924c] transition-all duration-300 group"
            >
              <Play size={14} />
              View Gallery
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div
          className="mt-20 grid grid-cols-3 gap-6 max-w-lg animate-fade-up opacity-0"
          style={{ animationDelay: "1s", animationFillMode: "forwards" }}
        >
          {[
            { num: "250+", label: "Projects Completed" },
            { num: "15+", label: "Years Experience" },
            { num: "98%", label: "Client Satisfaction" },
          ].map((s) => (
            <div key={s.num} className="border-l border-stone-700 pl-4">
              <div className="font-display text-3xl text-white font-semibold">{s.num}</div>
              <div className="font-body text-xs text-stone-500 tracking-wide mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-fade-in opacity-0" style={{ animationDelay: "1.2s", animationFillMode: "forwards" }}>
        <span className="font-body text-[10px] tracking-[0.2em] text-stone-500 uppercase">Scroll</span>
        <div className="w-px h-8 bg-stone-700 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-[#b5924c] animate-bounce" />
        </div>
      </div>
    </section>
  );
}
