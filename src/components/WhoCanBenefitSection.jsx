import { useState } from 'react';
import { ArrowUpRightIcon, SectionPill, StarSparkles } from './ui/SectionHeader';

const BENEFIT_ITEMS = [
  {
    title: 'Digital Marketing Agencies',
    content:
      'Running campaigns for multiple clients means bulk orders across different platforms every day. One unreliable SMM panel provider delays everything, and your clients notice. Our panel provides agencies with full API integration, mass ordering, and wholesale pricing, so every client order is processed from a single dashboard without manual entry: more volume, less friction, better margins.',
  },
  {
    title: 'E-commerce & Local Businesses',
    content:
      'Build instant social proof on product launches, Facebook pages, and TikTok shops so new shoppers trust your brand and convert faster.',
  },
  {
    title: 'Influencers & Content Creators',
    content:
      'Kickstart reach on new reels, shorts, and posts so algorithms pick up your content earlier and attract organic brand sponsorships.',
  },
  {
    title: 'Musicians & Artists',
    content:
      'Grow Spotify monthly listeners, SoundCloud plays, and YouTube music video views to get noticed by curators, promoters, and fans.',
  },
  {
    title: 'Startups & New Brands',
    content:
      'Establish credibility across LinkedIn, X, Instagram, and Discord from day one without burning through your early marketing runway.',
  },
  {
    title: 'Non-Profits & Event Organisers',
    content:
      'Amplify awareness campaigns, charity drives, and live event streams across regional audiences at ultra-low cost.',
  },
];

export default function WhoCanBenefitSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-24">
      {/* Subtle Wavy Contour Lines Background */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-20"
        viewBox="0 0 1440 500"
        fill="none"
        preserveAspectRatio="none"
      >
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M-100 ${120 + i * 38} C 260 ${40 + i * 30}, 620 ${260 + i * 25}, 980 ${120 + i * 28} C 1220 ${25 + i * 20}, 1360 ${180 + i * 25}, 1540 ${110 + i * 30}`}
            stroke="#ff8a3d"
            strokeOpacity={0.18 - i * 0.015}
            strokeWidth="1.2"
          />
        ))}
      </svg>

      <div className="relative z-10 max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 text-left">
            <StarSparkles align="left" />
            <div className="mb-4">
              <SectionPill>Who can benefit</SectionPill>
            </div>
            <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl leading-snug text-white mb-4">
              <span className="text-[#ff8a3d]">Who Can Benefit</span> From Our SMM Services?
            </h2>
            <p className="text-xs sm:text-sm text-white/65 leading-relaxed mb-7 max-w-sm">
              From solo creators to large agencies, our panel serves anyone who needs faster, more
              reliable social media growth at a price that makes sense for their budget.
            </p>
            <a
              href="#signup"
              className="btn-orange-glow inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white"
            >
              <span>Don&apos;t Wait</span>
              <ArrowUpRightIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Right Column Accordion */}
          <div className="lg:col-span-7 space-y-2.5">
            {BENEFIT_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.title}
                  className={`rounded-lg transition-all duration-200 ${
                    isOpen
                      ? 'bg-[#f25c05] text-white shadow-[0_12px_32px_rgba(242,92,5,0.35)]'
                      : 'bg-transparent border-b border-white/10 text-white hover:bg-white/[0.03]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display font-semibold text-sm sm:text-[15px]">
                      {item.title}
                    </span>
                    <span
                      className={`w-6 h-6 rounded flex items-center justify-center text-sm font-bold shrink-0 ml-4 ${
                        isOpen
                          ? 'bg-white text-[#f25c05]'
                          : 'bg-[#f25c05] text-white'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs sm:text-[13px] text-white/95 leading-relaxed">
                      {item.content}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
