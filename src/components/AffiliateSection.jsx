import { LockIcon, SectionPill, StarSparkles } from './ui/SectionHeader';
import bgSvg from '../assets/images/SMM Panel Services Provider.svg';
import characterImg from '../assets/images/Character.png';
import networkIcon from '../assets/images/network-connection-icon 1.png';
import panelControlIcon from '../assets/images/3d-panel-icon-interface-operating-devices-illustration-logo 1.png';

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
            <div className="relative w-full max-w-[360px] pt-8 pb-6">
              <div className="relative rounded-3xl bg-gradient-to-b from-[#ff9642] to-[#e55a07] pt-4 px-6 pb-0 overflow-visible shadow-[0_24px_60px_rgba(242,101,34,0.35)]">
                <img
                  src={characterImg}
                  alt="Affiliate and Child Panel Partner"
                  className="w-full max-w-[280px] mx-auto -mt-12 h-auto object-contain relative z-10"
                />

                {/* Top-Right Affiliate Network Nodes Icon */}
                <img
                  src={networkIcon}
                  alt="Affiliate Network"
                  className="animate-float-slow absolute -top-6 -right-3 sm:-right-8 z-20 w-20 h-20 sm:w-40 sm:h-40 object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)]"
                />

                {/* Bottom-Left 3D Control Panel Icon */}
                <img
                  src={panelControlIcon}
                  alt="Child Panel Control"
                  className="absolute -bottom-11 -left-3 sm:-left-10 z-20 w-20 h-20 sm:w-50 sm:h-50 object-contain drop-shadow-[0_16px_28px_rgba(0,0,0,0.65)]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
