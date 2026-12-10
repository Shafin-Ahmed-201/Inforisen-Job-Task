import { ArrowUpRightIcon, SectionPill, StarSparkles } from './ui/SectionHeader';

const BLOG_POSTS = [
  {
    category: 'Smm Panel',
    date: 'Sunday, 08 Mar 2026',
    title: 'What is SMM Panel? Why SMM Panels are important in 2024?',
    excerpt:
      "In today's digital age, Social Media Marketing (SMM) is a fundamental part of any marketing strategy. A Social Media Marketing panel (SMM Panel) is a...",
    gradient: 'from-[#8ec5fc] via-[#a698f8] to-[#f9d5c5]',
    graphic: (
      <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#4f46e5] via-[#a855f7] to-[#f472b6] shadow-[0_12px_30px_rgba(99,102,241,0.5)] flex items-center justify-center">
        <svg className="w-10 h-10 text-white/90" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 4.44-4.54Z" />
          <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-4.44-4.54Z" />
        </svg>
      </div>
    ),
  },
  {
    category: 'Marketing',
    date: 'Sunday, 08 Mar 2026',
    title: 'Buy the Best and Cheapest TikTok SMM Panel Service in Thailand from',
    excerpt:
      'Welcome to the most complete guide on TikTok SMM Panels! If you want to improve your TikTok presence, gain more followers, likes, views, and comments,...',
    gradient: 'from-[#e9d5ff] via-[#f5d0fe] to-[#fde68a]',
    graphic: (
      <div className="flex items-center gap-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-11 h-11 rounded-lg bg-gradient-to-br from-[#f9a8d4] to-[#c084fc] shadow-lg flex items-center justify-center rotate-6"
          >
            <div className="w-5 h-5 rounded-full bg-amber-300 shadow-inner" />
          </div>
        ))}
      </div>
    ),
  },
  {
    category: 'Smm Panel',
    date: 'Sunday, 08 Mar 2026',
    title: 'Complete Guideline to Buy the Best and Cheapest Facebook SMM Panel Service in Bangladesh',
    excerpt:
      'Are you struggling to make your Facebook posts viral? A Facebook SMM panel might be your secret weapon! Here is the most complete guidance about the F...',
    gradient: 'from-[#6366f1] via-[#8b5cf6] to-[#ec4899]',
    graphic: (
      <div className="w-16 h-20 rotate-12 flex items-center justify-center">
        <svg className="w-16 h-16 drop-shadow-xl" viewBox="0 0 64 64" fill="none">
          <polygon points="32,4 54,34 32,46 10,34" fill="#c4b5fd" />
          <polygon points="32,4 54,34 32,46" fill="#818cf8" />
          <polygon points="32,60 54,38 32,50 10,38" fill="#f472b6" />
        </svg>
      </div>
    ),
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="relative bg-black py-16 sm:py-24">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <StarSparkles />
          <div className="mb-4">
            <SectionPill>Our Blogs</SectionPill>
          </div>
          <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl text-white mb-4">
            Recently Posted <span className="text-[#ff8a3d]">Blog</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/65 leading-relaxed">
            This section addresses frequently asked questions to help you better understand our
            services, timelines, and how we deliver consistent, high-quality results.
          </p>
        </div>

        {/* 3 Blog Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-12">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.title}
              className="group flex flex-col rounded-2xl overflow-hidden transition-transform duration-300 hover:-translate-y-1"
            >
              {/* Cover */}
              <div
                className={`relative h-48 sm:h-52 rounded-2xl bg-gradient-to-br ${post.gradient} flex items-center justify-center p-6 mb-4 overflow-hidden`}
              >
                <div className="transform transition-transform duration-300 group-hover:scale-105">
                  {post.graphic}
                </div>
                <span className="absolute bottom-3 right-3 px-3 py-1 rounded-full bg-white text-[#f26522] text-[10px] font-semibold shadow">
                  {post.category}
                </span>
              </div>

              {/* Meta & Text */}
              <p className="text-[11px] font-medium text-[#ff8a3d] mb-2">{post.date}</p>
              <h3 className="font-display font-bold text-[15px] sm:text-base text-white leading-snug mb-2.5 group-hover:text-[#ff8a3d] transition-colors">
                {post.title}
              </h3>
              <p className="text-xs text-white/60 leading-relaxed mb-4 flex-1">{post.excerpt}</p>
              <a
                href="#blog"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#ff8a3d] hover:text-white transition-colors"
              >
                <span>Read More</span>
                <ArrowUpRightIcon className="w-3.5 h-3.5" />
              </a>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <a
            href="#blog"
            className="btn-orange-glow inline-flex items-center gap-2 px-7 py-3 rounded-lg text-xs sm:text-sm font-semibold text-white"
          >
            <span>View Our All Blog Post</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
