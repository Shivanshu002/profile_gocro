"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

const VIDEO_URL = "https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4";
const FALLBACK_IMAGE = "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=90";

const stats = [
  { value: "12+", label: "Years Experience" },
  { value: "340+", label: "Projects Completed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "40+", label: "Expert Craftsmen" },
];

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => setVideoError(true));
  }, []);

  const showVideo = videoLoaded && !videoError;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {!videoError && (
          <video
            ref={videoRef}
            src={VIDEO_URL}
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={() => setVideoLoaded(true)}
            onError={() => setVideoError(true)}
            className={`w-full h-full object-cover transition-opacity duration-1000 ${showVideo ? "opacity-100" : "opacity-0"}`}
          />
        )}
        {!showVideo && (
          <Image
            src={FALLBACK_IMAGE}
            alt="Luxury interior design by LFH Carpenter Company Kanpur"
            fill
            priority
            className="object-cover animate-slow-zoom"
          />
        )}
        <div className="absolute inset-0 bg-stone-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-950/40 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <span className="w-10 h-px bg-bronze-400" />
            <span className="font-mono text-bronze-400 text-[10px] tracking-[0.25em] uppercase">
              Architecture · Interiors · Carpentry
            </span>
          </div>

          <h1
            className="font-display text-ivory-50 text-6xl md:text-7xl lg:text-8xl font-light leading-[1.05] mb-8 animate-fade-up"
            style={{ animationDelay: "0.4s", opacity: 0 }}
          >
            Where Craft<br />
            <em className="text-bronze-300 not-italic">Meets Vision</em>
          </h1>

          <p
            className="font-body text-charcoal-300 text-lg font-light leading-relaxed max-w-xl mb-10 animate-fade-up"
            style={{ animationDelay: "0.6s", opacity: 0 }}
          >
            Kanpur's trusted studio for bespoke architectural design, precision carpentry, and transformative interior spaces. Residential and commercial — we build what others only imagine.
          </p>

          <div
            className="flex flex-wrap gap-4 animate-fade-up"
            style={{ animationDelay: "0.8s", opacity: 0 }}
          >
            <Link
              href="/gallery"
              className="flex items-center gap-2 bg-bronze-500 hover:bg-bronze-600 text-ivory-50 font-body text-[11px] tracking-[0.18em] uppercase px-8 py-4 transition-all duration-300"
            >
              View Our Work <ArrowRight size={14} />
            </Link>
            <Link
              href="/contact"
              className="flex items-center gap-2 border border-ivory-300/50 hover:border-bronze-400 text-ivory-100 hover:text-bronze-300 font-body text-[11px] tracking-[0.18em] uppercase px-8 py-4 transition-all duration-300"
            >
              Free Consultation
            </Link>
          </div>
        </div>

        <div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-charcoal-700/40 animate-fade-up"
          style={{ animationDelay: "1s", opacity: 0 }}
        >
          {stats.map((s) => (
            <div key={s.label} className="bg-stone-950/60 backdrop-blur-sm px-6 py-6 text-center">
              <p className="font-display text-bronze-400 text-4xl font-light">{s.value}</p>
              <p className="font-mono text-charcoal-400 text-[9px] tracking-[0.18em] uppercase mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-mono text-charcoal-500 text-[9px] tracking-widest uppercase">Scroll</span>
        <ChevronDown size={16} className="text-bronze-400" />
      </div>
    </section>
  );
}
