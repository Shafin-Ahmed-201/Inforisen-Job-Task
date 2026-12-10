import { SectionPill, StarSparkles } from './ui/SectionHeader';

function FiveStars() {
  return (
    <div className="flex items-center justify-center gap-1.5 mt-4">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} className="w-5 h-5 text-[#f26522]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2l2.92 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.08-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function WhyChooseUsSection() {
  return (
    <section
      className="relative overflow-hidden py-16 sm:py-24"
      style={{
        background:
          'linear-gradient(135deg, #1b0f06 0%, #3a1f0b 35%, #241307 65%, #0d0805 100%)',
      }}
    >
      {/* Subtle diagonal light streaks */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            'repeating-linear-gradient(25deg, rgba(255,138,61,0.12) 0px, rgba(255,138,61,0.12) 40px, transparent 40px, transparent 140px)',
        }}
      />

      <div className="relative z-10 max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <StarSparkles />
          <div className="mb-4">
            <SectionPill>Why Choose Us</SectionPill>
          </div>
          <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl text-white">
            Why Users Choose Us?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Google */}
          <div className="rounded-xl border border-[#ff8a3d]/30 bg-black/45 backdrop-blur-sm py-10 px-6 text-center transition-all duration-300 hover:border-[#ff8a3d] hover:-translate-y-1">
            <div className="font-display font-bold text-3xl tracking-tight">
              <span className="text-[#4285F4]">G</span>
              <span className="text-[#EA4335]">o</span>
              <span className="text-[#FBBC05]">o</span>
              <span className="text-[#4285F4]">g</span>
              <span className="text-[#34A853]">l</span>
              <span className="text-[#EA4335]">e</span>
            </div>
            <FiveStars />
          </div>

          {/* Trustpilot */}
          <div className="rounded-xl border border-[#ff8a3d]/30 bg-black/45 backdrop-blur-sm py-10 px-6 text-center transition-all duration-300 hover:border-[#ff8a3d] hover:-translate-y-1">
            <div className="inline-flex items-center justify-center gap-2 font-display font-bold text-2xl text-white">
              <svg className="w-7 h-7 text-[#00b67a]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.92 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.08-1.01L12 2z" />
              </svg>
              <span>Trustpilot</span>
            </div>
            <FiveStars />
          </div>

          {/* Facebook */}
          <div className="rounded-xl border border-[#ff8a3d]/30 bg-black/45 backdrop-blur-sm py-10 px-6 text-center transition-all duration-300 hover:border-[#ff8a3d] hover:-translate-y-1">
            <div className="font-display font-extrabold text-3xl tracking-tight text-[#1877F2]">
              facebook
            </div>
            <FiveStars />
          </div>
        </div>
      </div>
    </section>
  );
}
