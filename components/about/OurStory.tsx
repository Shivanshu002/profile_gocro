const milestones = [
  { year: "2008", event: "LFH Carpenter Company founded in Harjinder Nagar, Kanpur by Ganesh Vishwakarma." },
  { year: "2012", event: "Expanded to full interior design services, serving residential and commercial clients across Kanpur." },
  { year: "2016", event: "First landmark project – a 5,000 sq ft villa in Civil Lines, establishing LFH as a premium name." },
  { year: "2020", event: "Launched architectural planning services; completed 150+ projects across Uttar Pradesh." },
  { year: "2024", event: "250+ completed projects, 98% client satisfaction, and a growing team of master craftsmen." },
];

export default function OurStory() {
  return (
    <section className="bg-[#fdfcfa] py-24 px-6 lg:px-12" aria-labelledby="story-heading">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-start">
        {/* Story text */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="inline-block w-8 h-px bg-[#b5924c]" />
            <span className="font-body text-xs tracking-[0.25em] text-[#b5924c] uppercase">Who We Are</span>
          </div>
          <h2 id="story-heading" className="font-display text-4xl text-[#1a1a18] font-light mb-6">
            A Studio Born From<br />
            <span className="font-semibold">Passion for Detail</span>
          </h2>
          <div className="space-y-4 font-body text-stone-600 leading-relaxed">
            <p>
              LFH Carpenter Company was established in Harjinder Nagar, Kanpur by master craftsman Ganesh Vishwakarma
              with a singular vision: to bring world-class architecture and interior design to the people of Uttar Pradesh.
            </p>
            <p>
              What began as a carpentry workshop has grown into a full-service design studio offering residential architecture,
              commercial interiors, custom furniture, and complete renovation services. Our approach blends the timeless beauty
              of traditional woodworking with contemporary design principles.
            </p>
            <p>
              Every project we undertake is treated as our finest work. We are deeply rooted in Kanpur but design for clients
              across Uttar Pradesh and beyond — each space a reflection of our commitment to excellence.
            </p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-6 mt-10 pt-10 border-t border-stone-200">
            {[
              { num: "250+", label: "Projects" },
              { num: "15+", label: "Years" },
              { num: "98%", label: "Satisfaction" },
            ].map((s) => (
              <div key={s.num}>
                <div className="font-display text-3xl text-[#b5924c] font-semibold">{s.num}</div>
                <div className="font-body text-xs text-stone-500 tracking-wide mt-1 uppercase">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div>
          <h3 className="font-body text-xs tracking-[0.2em] uppercase text-[#b5924c] mb-8">Our Journey</h3>
          <div className="relative">
            <div className="absolute left-[52px] top-0 bottom-0 w-px bg-stone-200" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={m.year} className="flex gap-6 items-start relative">
                  <div className="w-[52px] flex-shrink-0 text-right">
                    <span className="font-display text-sm font-semibold text-[#b5924c]">{m.year}</span>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-[22px] top-1.5 w-3 h-3 border-2 border-[#b5924c] bg-[#fdfcfa] rounded-full" />
                    <p className="font-body text-sm text-stone-600 leading-relaxed pl-2">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
