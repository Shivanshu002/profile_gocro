import Link from "next/link";
import { SITE } from "@/lib/seo";
import { MapPin, Phone, Mail, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-ivory-300 border-t border-charcoal-800/60">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 border border-bronze-400 flex items-center justify-center">
                <span className="font-display text-bronze-400 text-sm font-semibold tracking-widest">LFH</span>
              </div>
              <div>
                <p className="font-display text-ivory-50 text-lg leading-none">LFH Carpenter</p>
                <p className="font-mono text-bronze-400 text-[9px] tracking-[0.2em] uppercase mt-0.5">Architecture & Design</p>
              </div>
            </div>
            <p className="font-body text-charcoal-400 text-sm leading-relaxed mb-6">
              Crafting exceptional residential and commercial spaces with precision carpentry, thoughtful architecture, and inspired interior design since our founding in Kanpur.
            </p>
            <div className="flex gap-3">
              <a href="#" aria-label="Instagram" className="w-9 h-9 border border-charcoal-700 flex items-center justify-center hover:border-bronze-400 hover:text-bronze-400 transition-colors duration-200">
                <Instagram size={15} />
              </a>
              <a href="#" aria-label="Facebook" className="w-9 h-9 border border-charcoal-700 flex items-center justify-center hover:border-bronze-400 hover:text-bronze-400 transition-colors duration-200">
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-2">
            <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-bronze-400 mb-5">Navigation</h4>
            <ul className="space-y-3">
              {[["Home","/"],["About","/about"],["Services","/services"],["Gallery","/gallery"],["Contact","/contact"]].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="font-body text-sm text-charcoal-400 hover:text-ivory-100 transition-colors duration-200">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-bronze-400 mb-5">Services</h4>
            <ul className="space-y-3">
              {["Architecture Design","Interior Design","Custom Carpentry","Modular Furniture","False Ceiling Work","Commercial Fitouts"].map((s) => (
                <li key={s}>
                  <Link href="/services" className="font-body text-sm text-charcoal-400 hover:text-ivory-100 transition-colors duration-200">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-bronze-400 mb-5">Contact</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={14} className="text-bronze-400 mt-0.5 shrink-0" />
                <span className="font-body text-sm text-charcoal-400 leading-relaxed">{SITE.address}</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={14} className="text-bronze-400 shrink-0" />
                <a href={`tel:${SITE.phone}`} className="font-body text-sm text-charcoal-400 hover:text-ivory-100 transition-colors">{SITE.phone}</a>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={14} className="text-bronze-400 shrink-0" />
                <a href={`mailto:${SITE.email}`} className="font-body text-sm text-charcoal-400 hover:text-ivory-100 transition-colors">{SITE.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-charcoal-800/50 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] tracking-widest text-charcoal-600 uppercase">
            © {new Date().getFullYear()} LFH Carpenter Company · All rights reserved
          </p>
          <p className="font-mono text-[10px] tracking-widest text-charcoal-600 uppercase">
            Harjinder Nagar, Kanpur, UP
          </p>
        </div>
      </div>
    </footer>
  );
}
