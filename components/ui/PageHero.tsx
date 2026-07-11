interface PageHeroProps {
  eyebrow: string;
  title: string;
  titleBold?: string;
  subtitle?: string;
  bgImage: string;
  bgAlt: string;
}

export default function PageHero({ eyebrow, title, titleBold, subtitle, bgImage, bgAlt }: PageHeroProps) {
  return (
    <section className="relative h-72 md:h-96 flex items-end overflow-hidden" aria-label={`${title} hero`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={bgImage}
        alt={bgAlt}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#1a1a18]/70" />
      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 lg:px-12 pb-12">
        <div className="flex items-center gap-3 mb-3">
          <span className="inline-block w-8 h-px bg-[#b5924c]" />
          <span className="font-body text-xs tracking-[0.25em] text-[#b5924c] uppercase">{eyebrow}</span>
        </div>
        <h1 className="font-display text-4xl lg:text-6xl text-white font-light">
          {title}
          {titleBold && <> <span className="font-semibold">{titleBold}</span></>}
        </h1>
        {subtitle && (
          <p className="font-body text-stone-400 mt-2 max-w-xl">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
