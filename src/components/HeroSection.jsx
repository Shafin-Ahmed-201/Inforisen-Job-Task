import maskGroupBg from '../assets/images/Mask group.png';
import heroImage from '../assets/images/Hero-Image.png';
import { LockIcon, SectionPill } from './ui/SectionHeader';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#090706] pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28"
    >
      {/* Background Mask Group (Vertical Ribbed Globe) */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
        style={{ backgroundImage: `url(${maskGroupBg})` }}
      />
      {/* Warm Radial Glow & Vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 60% at 50% 38%, rgba(242,101,34,0.22) 0%, rgba(12,8,5,0.6) 55%, rgba(0,0,0,0.94) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Content */}
          <div className="lg:col-span-6 text-left">
            <div className="mb-5">
              <SectionPill>World&apos;s #1 SMM PANEL</SectionPill>
            </div>

            <h1 className="font-display font-extrabold text-[34px] sm:text-[44px] lg:text-[50px] leading-[1.12] tracking-tight text-white mb-5">
              World&apos;s Best and <br />
              <span className="text-[#ff8a3d]">Cheapest SMM Panel</span> <br />
              <span className="italic font-bold">Services Provider</span>
            </h1>

            <p className="text-sm sm:text-[15px] text-white/80 leading-relaxed max-w-lg mb-3">
              4,562+ services across 12 platforms. 2.4M+ orders delivered. Starting at
              $0.01/1K. Orders begin in 1 minute.
            </p>
            <p className="text-sm sm:text-[15px] text-white/90 font-medium mb-8">
              Special Offer: Deposit $100 and get a 5% Bonus instantly.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#signin"
                className="btn-orange-glow inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg text-sm font-semibold text-white"
              >
                <LockIcon className="w-4 h-4" />
                <span>Sign In</span>
              </a>

              <a
                href="#signup"
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg text-sm font-medium text-white/90 bg-black/50 border border-white/25 hover:border-[#ff8a3d]/70 hover:text-white transition-all"
              >
                Create An Account
              </a>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[500px] lg:max-w-[540px]">
              <img
                src={heroImage}
                alt="Inforisen SMM Panel Growth Platform"
                className="w-full h-auto object-contain drop-shadow-[0_20px_50px_rgba(242,101,34,0.28)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
