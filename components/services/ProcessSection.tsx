const steps = [
  { num: "01", title: "Consultation", desc: "We begin with a detailed consultation to understand your vision, budget, and timeline." },
  { num: "02", title: "Concept Design", desc: "Our designers create initial concepts, mood boards, and layout plans for your review." },
  { num: "03", title: "Design Development", desc: "We refine the approved concept with detailed drawings, material selections, and 3D visualization." },
  { num: "04", title: "Execution", desc: "Our craftsmen bring the design to life with precision and care, keeping you updated throughout." },
  { num: "05", title: "Handover", desc: "We complete final quality checks and hand over your transformed space with a satisfaction guarantee." },
];

export default function ProcessSection() {
  return (
    <section className="bg-[#1a1a18] py-24 px-6 lg:px-12" aria-labelledby="process-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="inline-block w-8 h-px bg-[#b5924c]" />
            <span className="font-body text-xs tracking-[0.25em] text-[#b5924c] uppercase">How We Work</span>
            <span className="inline-block w-8 h-px bg-[#b5924c]" />
          </div>
          <h2 id="process-heading" className="font-display text-4xl text-white font-light">
            Our <span className="font-semibold">Design Process</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-0">
          {steps.map((s, i) => (
            <div key={s.num} className="relative p-6 border-l border-stone-800 first:border-l-0">
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 right-0 w-full h-px bg-stone-800 z-0" />
              )}
              <div className="relative z-10">
                <div className="w-12 h-12 border border-[#b5924c] flex items-center justify-center mb-5">
                  <span className="font-body text-xs text-[#b5924c]">{s.num}</span>
                </div>
                <h3 className="font-display text-xl text-white font-semibold mb-3">{s.title}</h3>
                <p className="font-body text-sm text-stone-500 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
