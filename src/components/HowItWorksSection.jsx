import { ArrowUpRightIcon, LockIcon, SectionPill, StarSparkles } from './ui/SectionHeader';
import worldMapBg from '../assets/images/World Map.png';

const STEPS = [
  {
    num: 'I',
    title: 'Sign Up',
    description:
      'Sign up with your email in under 2 minutes. No verification delays, no setup fees.',
    cta: 'Sign Up Now',
    primary: true,
    hasLock: true,
  },
  {
    num: 'II',
    title: 'Add Funds',
    description:
      'Deposit from as little as $1 using 10+ payment methods. Balance updates instantly.',
    cta: 'Check Payment Methods',
    primary: false,
    hasLock: false,
  },
  {
    num: 'III',
    title: 'Browse Our Services',
    description:
      '4,562+ services across 12 platforms — find the right service for your campaign.',
    cta: 'Check Our Service',
    primary: false,
    hasLock: false,
  },
  {
    num: 'IV',
    title: 'Place Your Order',
    description:
      'Pick your platform, paste your link, and set your quantity. Done in under 60 seconds.',
    cta: 'Sign Up Now',
    primary: false,
    hasLock: false,
  },
  {
    num: 'V',
    title: 'Get Result',
    description:
      'Small orders start within 1 minute. Track live delivery status directly from your dashboard.',
    cta: 'Sign Up Now',
    primary: false,
    hasLock: false,
  },
];

export default function HowItWorksSection() {
  return (
      <section
  className="relative overflow-hidden bg-black py-16 sm:py-24"
  style={{
    backgroundImage: `url(${worldMapBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  }}
>
      {/* Subtle dotted world-orbit backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 55%, rgba(255,138,61,0.18) 0%, transparent 55%)',
        }}
      />

      <div className="relative z-10 max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <StarSparkles />
          <div className="mb-4">
            <SectionPill>How does SMM Panel Work?</SectionPill>
          </div>
          <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl leading-snug text-white">
            Want To Start Placing Orders On Our Panel?
            <span className="block text-[#ff8a3d] mt-1">Follow These Easy Steps.</span>
          </h2>
        </div>

        {/* 2-Column Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-7 mb-12">
          {STEPS.map((step) => (
            <div
              key={step.num}
              className="relative rounded-xl border border-white/12 bg-[#120d09]/90 p-6 sm:p-7 transition-all duration-300 hover:border-[#ff8a3d]/50"
              style={{
                backgroundImage:
                  'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            >
              {/* Roman Numeral Badge on Left Edge */}
              <div className="absolute -left-3 top-6 w-7 h-7 rounded bg-[#f26522] text-white font-display font-bold text-xs flex items-center justify-center shadow-[0_0_16px_rgba(242,101,34,0.65)]">
                {step.num}
              </div>

              <div className="pl-3">
                <h3 className="font-display font-bold text-lg text-white mb-2">{step.title}</h3>
                <p className="text-xs sm:text-[13px] text-white/65 leading-relaxed mb-5">
                  {step.description}
                </p>

                {step.primary ? (
                  <a
                    href="#signup"
                    className="btn-orange-glow inline-flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-semibold text-white"
                  >
                    {step.hasLock && <LockIcon className="w-3.5 h-3.5" />}
                    <span>{step.cta}</span>
                  </a>
                ) : (
                  <a
                    href="#services"
                    className="inline-flex items-center justify-center px-5 py-2 rounded-lg text-xs font-medium text-[#ff8a3d] border border-[#ff8a3d]/40 hover:bg-[#ff8a3d]/10 hover:border-[#ff8a3d] transition-all"
                  >
                    {step.cta}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <a
            href="#signup"
            className="btn-orange-glow inline-flex items-center gap-2 px-7 py-3 rounded-lg text-xs sm:text-sm font-semibold text-white"
          >
            <span>Get Started</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
