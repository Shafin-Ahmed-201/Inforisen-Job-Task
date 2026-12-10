import { LockIcon, SectionPill, StarSparkles } from './ui/SectionHeader';
import bgSvg from '../assets/images/SMM Panel Services Provider.svg';
import heroWoman from '../assets/images/Hero-Image.png';

export default function AffiliateSection() {
  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-24 border-t border-white/5">
      {/* Diagonal Warm Light Beams Background */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-70"
        style={{ backgroundImage: `url(${bgSvg})` }}
      />

      <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Text */}
          <div className="lg:col-span-6 text-left">
            <StarSparkles align="left" />
            <div className="mb-4">
              <SectionPill>Affiliate &amp; Child Panel</SectionPill>
            </div>
            <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl leading-snug text-white mb-5">
              Want To Earn Money With{' '}
              <span className="text-[#ff8a3d]">
                Affiliate &amp; Child Panel In Bangladesh?
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed mb-4 max-w-lg">
              If you&apos;re interested in partnering with us and starting to earn through our
              Affiliate or Child Panel program, this is the perfect opportunity for you. We provide
              high profit margins, a private child panel setup, and a super easy earning
              system — even if you have no technical skills.
            </p>
            <p className="text-xs sm:text-sm text-white/90 font-medium mb-7">
              Contact Us Now &amp; Start Earning Instantly (Limited Offer).
            </p>

            <a
              href="#signup"
              className="btn-orange-glow inline-flex items-center gap-2 px-6 py-3 rounded-lg text-xs sm:text-sm font-semibold text-white"
            >
              <LockIcon className="w-4 h-4" />
              <span>Sign Up for Free</span>
            </a>
          </div>

          {/* Right Orange Visual Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px]">
              <div className="relative rounded-3xl bg-gradient-to-b from-[#ff9642] to-[#e55a07] pt-6 px-6 pb-0 overflow-visible shadow-[0_24px_60px_rgba(242,101,34,0.35)]">
                <img
                  src={heroWoman}
                  alt="Affiliate and Child Panel Partner"
                  className="w-full max-w-[300px] mx-auto h-auto object-contain relative z-10"
                />

                {/* Top-Right Affiliate Network Nodes Badge */}
                <div className="animate-float-slow absolute -top-5 -right-4 z-20 w-24 h-24 rounded-2xl bg-[#18100c]/95 border border-[#ff8a3d]/50 shadow-2xl flex items-center justify-center p-3">
                  <svg className="w-14 h-14 text-[#ffaa44]" viewBox="0 0 64 64" fill="none">
                    <line x1="32" y1="16" x2="16" y2="44" stroke="currentColor" strokeWidth="3" />
                    <line x1="32" y1="16" x2="48" y2="44" stroke="currentColor" strokeWidth="3" />
                    <line x1="16" y1="44" x2="48" y2="44" stroke="currentColor" strokeWidth="3" />
                    <circle cx="32" cy="16" r="8" fill="#ffb84d" stroke="#18100c" strokeWidth="2" />
                    <circle cx="16" cy="44" r="8" fill="#ffb84d" stroke="#18100c" strokeWidth="2" />
                    <circle cx="48" cy="44" r="8" fill="#ffb84d" stroke="#18100c" strokeWidth="2" />
                  </svg>
                </div>

                {/* Bottom-Left 3D Control Widget */}
                <div className="absolute -bottom-5 -left-5 z-20 w-28 h-24 rounded-2xl bg-gradient-to-br from-[#2b3b42] to-[#172126] border border-white/15 shadow-2xl p-3 flex flex-col justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#ff6b35]" />
                    <div className="h-1.5 flex-1 rounded-full bg-white/15 overflow-hidden">
                      <div className="w-2/3 h-full bg-[#ff8a3d]" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-full bg-[#ff6b35] shadow-inner border-2 border-white/20" />
                    <div className="space-y-1">
                      <div className="w-8 h-2 rounded bg-[#ff8a3d]/80" />
                      <div className="w-6 h-2 rounded bg-white/20" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
