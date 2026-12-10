import { useState } from 'react';
import { SectionPill, StarSparkles } from './ui/SectionHeader';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Zin Min Khant',
    role: 'Business Owner',
    initials: 'ZK',
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    id: 2,
    name: 'Emily',
    role: 'Social Media Influencer',
    initials: 'EM',
    quote:
      "I've been using Inforisen's SMM panel services for a few months now, and the results blow me away. My social media following has grown significantly, and the engagement on my posts has skyrocketed. Thank you for delivering such amazing results!",
  },
  {
    id: 3,
    name: 'Arif Rahman',
    role: 'Agency Founder',
    initials: 'AR',
    quote:
      'API integration took less than 15 minutes and our client orders now run automatically 24/7. Instant bKash and Nagad deposits save us hours every week.',
  },
  {
    id: 4,
    name: 'Sofia Chen',
    role: 'E-commerce Manager',
    initials: 'SC',
    quote:
      'Support replies within minutes on Telegram and refunds are processed without hassle. Easily the most dependable wholesale panel we have used.',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const visiblePair = [
    TESTIMONIALS[activeIndex % TESTIMONIALS.length],
    TESTIMONIALS[(activeIndex + 1) % TESTIMONIALS.length],
  ];

  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-24">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <StarSparkles />
          <div className="mb-4">
            <SectionPill>Testimonial</SectionPill>
          </div>
          <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl leading-snug text-white mb-4">
            Client feedback on our
            <span className="block text-[#ff8a3d] mt-1">Cheap SMM Panel Services</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
            Nothing speaks louder than the voices of satisfied customers. At Inforisen, we pride
            ourselves on the positive impacts we&apos;ve made on our clients.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-[920px] mx-auto mb-10">
          {visiblePair.map((item) => (
            <div key={item.id} className="flex flex-col">
              {/* Speech Bubble Card */}
              <div className="relative rounded-xl border border-[#ff8a3d]/35 bg-[#0e0a08] p-6 sm:p-7 mb-5">
                {/* 5-star badge */}
                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-white/10 mb-4">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <span key={s} className="text-white text-xs">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-xs sm:text-[13px] text-white/80 leading-relaxed">
                  {item.quote}
                </p>
                {/* Bottom-left pointer */}
                <div className="absolute -bottom-2 left-8 w-4 h-4 rotate-45 bg-[#0e0a08] border-r border-b border-[#ff8a3d]/35" />
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pl-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#ff9447] to-[#f25c05] border-2 border-[#ff8a3d]/60 flex items-center justify-center font-display font-bold text-xs text-white shrink-0">
                  {item.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#ff8a3d]">{item.name}</p>
                  <p className="text-[11px] text-white/60">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Progress Track */}
        <div className="max-w-[780px] mx-auto flex items-center gap-2">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show testimonial ${idx + 1}`}
                className="flex-1 py-2 flex items-center cursor-pointer group"
              >
                <span
                  className={`h-1 w-full rounded-full transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-400 via-amber-400 to-[#f26522]'
                      : 'bg-white/15 group-hover:bg-white/30'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
