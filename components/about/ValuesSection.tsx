const values = [
  {
    num: "01",
    title: "Precision",
    desc: "Every measurement, every joint, every finish is executed with surgical precision. We never cut corners.",
  },
  {
    num: "02",
    title: "Authenticity",
    desc: "We use genuine materials — solid wood, quality stone, honest finishes. No compromises on material integrity.",
  },
  {
    num: "03",
    title: "Partnership",
    desc: "Your vision drives every decision. We are collaborators, not just contractors.",
  },
  {
    num: "04",
    title: "Timelessness",
    desc: "We design for longevity. Our spaces look as beautiful in 20 years as on day one.",
  },
];

export default function ValuesSection() {
  return (
    <section className="bg-[#1a1a18] py-24 px-6 lg:px-12" aria-labelledby="values-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="inline-block w-8 h-px bg-[#b5924c]" />
            <span className="font-body text-xs tracking-[0.25em] text-[#b5924c] uppercase">Our Principles</span>
            <span className="inline-block w-8 h-px bg-[#b5924c]" />
          </div>
          <h2 id="values-heading" className="font-display text-4xl text-white font-light">
            The Values We <span className="font-semibold">Build By</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-stone-800">
          {values.map((v) => (
            <div key={v.num} className="bg-[#1a1a18] p-8 group hover:bg-[#222220] transition-colors duration-300">
              <div className="font-display text-5xl text-[#b5924c]/20 font-bold mb-4 group-hover:text-[#b5924c]/40 transition-colors">
                {v.num}
              </div>
              <h3 className="font-display text-2xl text-white font-semibold mb-4">{v.title}</h3>
              <p className="font-body text-sm text-stone-500 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
