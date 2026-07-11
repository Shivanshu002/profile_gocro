import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const images = [
  { src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80", alt: "Modern living room interior", span: "col-span-2 row-span-2" },
  { src: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=600&q=80", alt: "Luxury bedroom design", span: "" },
  { src: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80", alt: "Modular kitchen Kanpur", span: "" },
  { src: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=600&q=80", alt: "Contemporary bathroom design", span: "" },
  { src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", alt: "Commercial office interior", span: "col-span-2" },
];

export default function GalleryPreview() {
  return (
    <section className="bg-ivory-50 py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="line-before font-mono text-bronze-500 text-[10px] tracking-[0.25em] uppercase mb-4">Portfolio</p>
            <h2 className="font-display text-charcoal-900 text-5xl md:text-6xl font-light">
              Recent<br /><em className="not-italic text-bronze-600">Projects</em>
            </h2>
          </div>
          <Link
            href="/gallery"
            className="self-start md:self-end flex items-center gap-2 border-b border-charcoal-400 pb-1 font-body text-[11px] tracking-[0.18em] uppercase text-charcoal-600 hover:text-bronze-600 hover:border-bronze-400 transition-colors"
          >
            Full Gallery <ArrowUpRight size={13} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 gap-3 h-[600px]">
          {images.map((img, i) => (
            <div key={i} className={`relative overflow-hidden img-zoom group ${img.span}`}>
              <Image src={img.src} alt={img.alt} fill className="object-cover" />
              <div className="absolute inset-0 bg-stone-950/0 group-hover:bg-stone-950/40 transition-all duration-500 flex items-center justify-center">
                <ArrowUpRight size={24} className="text-ivory-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
