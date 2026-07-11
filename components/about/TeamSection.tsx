const team = [
  {
    name: "Ganesh Vishwakarma",
    role: "Founder & Master Craftsman",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    bio: "With 15+ years of mastery in carpentry and architecture, Ganesh leads every project with personal attention.",
  },
  {
    name: "Priya Sharma",
    role: "Lead Interior Designer",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    bio: "An eye for elegance and functionality — Priya transforms living spaces into curated experiences.",
  },
  {
    name: "Rahul Mishra",
    role: "Senior Architect",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    bio: "B.Arch from HBTU Kanpur, Rahul brings technical precision and creative vision to every blueprint.",
  },
];

export default function TeamSection() {
  return (
    <section className="bg-[#fdfcfa] py-24 px-6 lg:px-12" aria-labelledby="team-heading">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="inline-block w-8 h-px bg-[#b5924c]" />
            <span className="font-body text-xs tracking-[0.25em] text-[#b5924c] uppercase">The People</span>
            <span className="inline-block w-8 h-px bg-[#b5924c]" />
          </div>
          <h2 id="team-heading" className="font-display text-4xl text-[#1a1a18] font-light">
            Meet Our <span className="font-semibold">Expert Team</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((m) => (
            <div key={m.name} className="group text-center">
              <div className="relative overflow-hidden mb-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.img}
                  alt={`${m.name} – ${m.role} at LFH Carpenter Company Kanpur`}
                  className="w-full h-72 object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#1a1a18]/0 group-hover:bg-[#1a1a18]/20 transition-colors duration-500" />
              </div>
              <h3 className="font-display text-xl text-[#1a1a18] font-semibold">{m.name}</h3>
              <div className="font-body text-xs tracking-[0.15em] text-[#b5924c] uppercase mt-1 mb-3">{m.role}</div>
              <p className="font-body text-sm text-stone-500 leading-relaxed max-w-xs mx-auto">{m.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
