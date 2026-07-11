import { CheckCircle } from "lucide-react";

const services = [
  {
    num: "01",
    title: "Residential Architecture",
    desc: "We design homes that reflect your personality and meet your functional needs. From site analysis and floor plans to elevations and 3D visualization — our architectural services cover the full lifecycle of your dream home.",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    features: ["Floor plan design", "3D visualization", "Vastu compliance", "Structural planning", "Permit assistance"],
  },
  {
    num: "02",
    title: "Interior Design",
    desc: "Our interior design team curates every element — from spatial layout and lighting design to materials, colors, and furniture — creating interiors that are both beautiful and deeply livable.",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
    features: ["Space planning", "Lighting design", "Material selection", "Color consultation", "Furniture styling"],
  },
  {
    num: "03",
    title: "Custom Carpentry",
    desc: "Our master carpenters craft bespoke pieces with exceptional skill — from statement wardrobes and kitchen cabinets to dining tables and decorative elements. Every piece made to measure, made to last.",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=80",
    features: ["Modular wardrobes", "Kitchen cabinetry", "Custom furniture", "Wall paneling", "False ceiling work"],
  },
  {
    num: "04",
    title: "Commercial Design",
    desc: "We design offices, retail spaces, restaurants, and hospitality environments that drive performance and inspire people. Brand-aligned, ergonomic, and visually exceptional.",
    img: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80",
    features: ["Office interiors", "Retail design", "Restaurant spaces", "Brand integration", "Turnkey execution"],
  },
  {
    num: "05",
    title: "Renovation & Remodeling",
    desc: "Breathe new life into existing spaces. Whether it's a complete overhaul or targeted upgrades, our renovation services transform tired interiors into stunning modern spaces.",
    img: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=900&q=80",
    features: ["Full home renovation", "Kitchen remodeling", "Bathroom makeover", "Flooring & tiling", "False ceiling"],
  },
  {
    num: "06",
    title: "Furniture Design",
    desc: "Bespoke furniture designed and crafted to your exact specifications. We create pieces that fit your space perfectly and express your unique taste.",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
    features: ["Sofa & seating", "Dining sets", "Bedroom furniture", "Study & home office", "Outdoor furniture"],
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-[#fdfcfa] py-24 px-6 lg:px-12" aria-labelledby="services-list-heading">
      <div className="max-w-7xl mx-auto">
        <h2 id="services-list-heading" className="sr-only">
          All Services – LFH Carpenter Company Kanpur
        </h2>
        <div className="space-y-0">
          {services.map((s, i) => (
            <div
              key={s.num}
              className={`grid lg:grid-cols-2 gap-0 border-b border-stone-100 ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image */}
              <div className={`relative h-72 lg:h-96 overflow-hidden ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.img}
                  alt={`${s.title} – LFH Carpenter Company Kanpur`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
              </div>

              {/* Content */}
              <div className={`p-10 lg:p-16 flex flex-col justify-center bg-[#fdfcfa] ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="font-display text-6xl text-stone-100 font-bold mb-2 select-none">{s.num}</div>
                <h3 className="font-display text-3xl text-[#1a1a18] font-semibold mb-4 -mt-4">{s.title}</h3>
                <p className="font-body text-stone-500 leading-relaxed mb-6">{s.desc}</p>
                <ul className="space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 font-body text-sm text-stone-600">
                      <CheckCircle size={14} className="text-[#b5924c] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
