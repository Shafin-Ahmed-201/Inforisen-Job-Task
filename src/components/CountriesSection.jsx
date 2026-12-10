import { SectionPill, StarSparkles } from './ui/SectionHeader';

const COUNTRIES = [
  {
    side: 'left',
    title: 'Best SMM Panel in the USA',
    description:
      'YouTube dominates social media growth in the US market. covers subscribers, watch time, views, and live stream services, everything American creators and brands need to grow and monetise faster.',
  },
  {
    side: 'right',
    title: 'Best SMM Panel in India',
    description:
      "Indian users can deposit instantly using Visa, Mastercard, and all major international payment methods. Inforisen delivers SMM services across Instagram, Facebook, TikTok, and YouTube, tailored for India's fast-growing creator and business market.",
  },
  {
    side: 'left',
    title: 'Best SMM Panel in Bangladesh',
    description:
      'bKash, Nagad, Rocket, and Upay all accepted. Bangladeshi resellers, creators, and businesses can instantly fund their accounts and place orders across all major platforms without payment friction.',
  },
  {
    side: 'right',
    title: 'Best SMM Panel in the UK',
    description:
      'Facebook remains the dominant platform for UK businesses and brands. provides page likes, followers, post reactions, live stream views, and ad engagement built for UK-based sellers and marketers running active Facebook campaigns.',
  },
];

export default function CountriesSection() {
  return (
    <section className="relative overflow-hidden bg-[#080503] py-16 sm:py-24">
      {/* Top-left warm glow */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full opacity-25 blur-3xl"
        style={{ background: 'radial-gradient(circle, #f26522 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1040px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <StarSparkles />
          <div className="mb-4">
            <SectionPill>SMM Panel Provider</SectionPill>
          </div>
          <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl text-white mb-4">
            Best SMM Panel Provider <span className="text-[#ff8a3d]">By Countries</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
            The best SMM panel provider by country varies based on specific needs and preferences,
            but several stand out in key regions.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative max-w-[880px] mx-auto mb-12">
          {/* Center Vertical Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#ff8a3d] via-[#f26522] to-[#ff8a3d]/40" />

          <div className="space-y-8 md:space-y-10">
            {COUNTRIES.map((item) => {
              const isLeft = item.side === 'left';
              return (
                <div
                  key={item.title}
                  className={`relative flex flex-col md:flex-row items-center ${
                    isLeft ? 'md:justify-start' : 'md:justify-end'
                  }`}
                >
                  {/* Center Dot + Dotted Connector */}
                  <div className="hidden md:flex items-center absolute left-1/2 -translate-x-1/2">
                    {isLeft && (
                      <span className="w-8 border-t border-dotted border-[#ff8a3d]/70 mr-1" />
                    )}
                    <span className="w-3.5 h-3.5 rounded-full bg-[#ff8a3d] shadow-[0_0_14px_#ff8a3d]" />
                    {!isLeft && (
                      <span className="w-8 border-t border-dotted border-[#ff8a3d]/70 ml-1" />
                    )}
                  </div>

                  {/* Card */}
                  <div
                    className={`w-full md:w-[44%] rounded-xl border border-[#ff8a3d]/35 bg-[#120d0a] p-6 transition-all duration-300 hover:border-[#ff8a3d] ${
                      isLeft ? 'md:mr-auto' : 'md:ml-auto'
                    }`}
                  >
                    <h3 className="font-display font-bold text-base text-[#ff8a3d] mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/70 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Summary & Flags Box */}
        <div className="max-w-[560px] mx-auto rounded-xl border border-white/10 bg-[#14100d]/90 px-6 py-6 text-center">
          <p className="text-[11px] sm:text-xs text-white/75 leading-relaxed mb-5">
            These providers excel in their respective countries by offering tailored solutions,
            understanding local dynamics, and delivering results that meet the unique needs of
            businesses and individuals in the{' '}
            <span className="text-[#ff8a3d] font-medium">UK, USA, India, and Bangladesh.</span>
          </p>

          {/* 4 Crisp SVG Flags */}
          <div className="flex items-center justify-center gap-3">
            {/* USA */}
            <svg className="w-12 h-8 rounded shadow" viewBox="0 0 60 40" aria-label="USA Flag">
              <rect width="60" height="40" fill="#fff" />
              {[0, 2, 4, 6, 8, 10, 12].map((i) => (
                <rect key={i} y={i * (40 / 13)} width="60" height={40 / 13} fill="#b22234" />
              ))}
              <rect width="26" height="21.5" fill="#3c3b6e" />
            </svg>

            {/* India */}
            <svg className="w-12 h-8 rounded shadow" viewBox="0 0 60 40" aria-label="India Flag">
              <rect width="60" height="13.3" fill="#ff9933" />
              <rect y="13.3" width="60" height="13.4" fill="#ffffff" />
              <rect y="26.7" width="60" height="13.3" fill="#138808" />
              <circle cx="30" cy="20" r="4.5" fill="none" stroke="#000080" strokeWidth="1.2" />
            </svg>

            {/* Bangladesh */}
            <svg className="w-12 h-8 rounded shadow" viewBox="0 0 60 40" aria-label="Bangladesh Flag">
              <rect width="60" height="40" fill="#006a4e" />
              <circle cx="27" cy="20" r="9.5" fill="#f42a41" />
            </svg>

            {/* England / UK */}
            <svg className="w-12 h-8 rounded shadow" viewBox="0 0 60 40" aria-label="UK Flag">
              <rect width="60" height="40" fill="#ffffff" />
              <rect x="26" width="8" height="40" fill="#ce1124" />
              <rect y="16" width="60" height="8" fill="#ce1124" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
