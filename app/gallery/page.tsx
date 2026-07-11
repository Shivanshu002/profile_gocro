import type { Metadata } from "next";
import { SITE } from "@/lib/seo";
import GalleryClient from "@/components/sections/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Explore LFH Carpenter Company's portfolio — residential interiors, modular kitchens, false ceilings, custom carpentry and commercial fitouts in Kanpur.`,
  alternates: { canonical: `${SITE.url}/gallery` },
  openGraph: { title: "Gallery | LFH Carpenter Company", url: `${SITE.url}/gallery` },
};

export default function GalleryPage() {
  return (
    <>
      <section
        className="relative h-[50vh] min-h-[380px] flex items-end overflow-hidden"
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=1920&q=80)", backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-stone-950/65" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-16 w-full">
          <p className="font-mono text-bronze-400 text-[10px] tracking-[0.25em] uppercase mb-3">Our Portfolio</p>
          <h1 className="font-display text-ivory-50 text-6xl md:text-7xl font-light">Gallery</h1>
        </div>
      </section>
      <GalleryClient />
    </>
  );
}
