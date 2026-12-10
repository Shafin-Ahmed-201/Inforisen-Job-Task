import { LockIcon, SectionPill, StarSparkles } from './ui/SectionHeader';
import storyBgSvg from '../assets/images/SMM Panel Services Provider.svg';
import bitcoinGraphic from '../assets/images/Our services ensure your content  receives the attention it merits..png';

export default function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-black py-16 sm:py-24 border-t border-white/5"
    >
      {/* Diagonal Orange Beam + Grid SVG Background */}
      <div
        className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-75"
        style={{ backgroundImage: `url(${storyBgSvg})` }}
      />

      <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 text-left">
            <StarSparkles align="left" />
            <div className="mb-4">
              <SectionPill>SMM Panel Services Provider</SectionPill>
            </div>
            <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl text-white mb-6">
              The Story Behind <span className="text-[#ff8a3d]">Inforisen</span>
            </h2>

            <div className="space-y-4 text-xs sm:text-sm text-white/75 leading-relaxed max-w-lg mb-8">
              <p>
                Inforisen started in 2020 after our founder experienced overpriced panels, frequent
                scams, slow delivery, and poor refunds firsthand. So we built what the market was
                missing.
              </p>
              <p>
                Today, a team of 10 runs the platform 24/7, delivering 2.4M+ orders across 20+
                countries, including the USA, UK, India, Thailand, Philippines, and Nigeria. We
                never ask for your password or bank details. Our Trade License is publicly listed,
                and every transaction runs through verified payment gateways.
              </p>
              <p>
                We exist because resellers, creators, and businesses deserve a panel they can
                actually trust.
              </p>
            </div>

            <a
              href="#signup"
              className="btn-orange-glow inline-flex items-center gap-2 px-6 py-3 rounded-lg text-xs sm:text-sm font-semibold text-white"
            >
              <LockIcon className="w-4 h-4" />
              <span>Sign Up for Free</span>
            </a>
          </div>

          {/* Right Concentric Bitcoin Graphic */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[440px]">
              <img
                src={bitcoinGraphic}
                alt="Inforisen Global SMM Network"
                className="w-full h-auto object-contain drop-shadow-[0_0_40px_rgba(242,101,34,0.3)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
