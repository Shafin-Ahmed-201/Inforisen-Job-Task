import { ArrowUpRightIcon, SectionPill, StarSparkles } from './ui/SectionHeader';

const ORBIT_LOGOS = [
  {
    name: 'American Express',
    pos: 'top-[4%] left-[21%]',
    badge: (
      <div className="bg-[#006fcf] text-white font-bold text-[8px] leading-tight px-1.5 py-1 rounded text-center">
        AMERICAN
        <br />
        EXPRESS
      </div>
    ),
  },
  {
    name: 'Mastercard',
    pos: 'top-[4%] right-[21%]',
    badge: (
      <div className="flex items-center -space-x-2">
        <span className="w-5 h-5 rounded-full bg-[#eb001b] inline-block" />
        <span className="w-5 h-5 rounded-full bg-[#f79e1b]/90 inline-block" />
      </div>
    ),
  },
  {
    name: 'NexusPay',
    pos: 'top-[23%] left-1/2 -translate-x-1/2',
    badge: (
      <div className="text-center font-bold text-[10px] tracking-tight">
        <span className="text-[#0066b3]">Nexus</span>
        <span className="text-[#e11b22]">Pay</span>
      </div>
    ),
  },
  {
    name: 'bKash',
    pos: 'top-[50%] left-[31%]',
    badge: (
      <div className="text-[#e2136e] font-extrabold text-[11px] tracking-tight">
        bKash
      </div>
    ),
  },
  {
    name: 'Nagad',
    pos: 'top-[50%] right-[31%]',
    badge: (
      <div className="text-[#f26522] font-extrabold text-[11px] tracking-tight">
        Nagad
      </div>
    ),
  },
  {
    name: 'VISA',
    pos: 'top-[62%] left-[10%]',
    badge: (
      <div className="text-[#1a1f71] font-extrabold italic text-sm tracking-tight">
        VISA
      </div>
    ),
  },
  {
    name: 'UnionPay',
    pos: 'bottom-[4%] left-1/2 -translate-x-1/2',
    badge: (
      <div className="bg-gradient-to-r from-[#e21836] via-[#00447c] to-[#007b84] text-white font-bold text-[9px] px-2 py-1 rounded">
        UnionPay
      </div>
    ),
  },
  {
    name: 'Upay',
    pos: 'top-[62%] right-[10%]',
    badge: (
      <div className="text-[#005aab] font-extrabold text-xs tracking-tight">
        <span className="text-[#f7b500]">U</span>pay
      </div>
    ),
  },
];

export default function PaymentMethodsOrbitSection() {
  return (
    <section className="relative overflow-hidden bg-black py-16 sm:py-24">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <StarSparkles />
          <div className="mb-4">
            <SectionPill>Payment Methods</SectionPill>
          </div>
          <h2 className="font-mono-heading font-bold text-2xl sm:text-3xl leading-snug mb-4">
            <span className="text-[#ff8a3d] block">10+ Payment Methods Available</span>
            <span className="text-white block mt-1">For International User and Local Users</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/65 leading-relaxed mb-7">
            Visa, Mastercard, American Express, UnionPay, bKash, Nagad, Rocket, Upay, OK Wallet,
            Tap, Islamic Wallet, CellFin, MTB, CityTouch, Dmoney, MCash, DBL Nexus, and
            MeghnaPlay — all accepted. Every transaction is verified through Pay Station and EPS
            gateways.
          </p>
          <a
            href="#signup"
            className="btn-orange-glow inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white"
          >
            <span>Create An Account</span>
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </div>

        {/* Desktop / Tablet Orbital Rings */}
        <div className="hidden md:block relative mx-auto max-w-[920px] h-[340px] mt-4">
          {/* Outer Ellipse Ring */}
          <div
            className="absolute inset-x-4 top-6 bottom-6 rounded-[100%] border border-[#ff8a3d]/20"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(242,101,34,0.08) 0%, rgba(20,12,8,0.4) 65%, transparent 100%)',
            }}
          />
          {/* Middle Ellipse Ring */}
          <div className="absolute inset-x-24 top-10 bottom-14 rounded-[100%] border border-[#ff8a3d]/18 bg-white/[0.02]" />
          {/* Inner Ellipse Ring */}
          <div className="absolute inset-x-48 top-14 bottom-24 rounded-[100%] border border-[#ff8a3d]/15 bg-white/[0.015]" />

          {/* Small Orbiting Dots */}
          <span className="absolute top-[33%] left-[12%] w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
          <span className="absolute top-[22%] right-[35%] w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
          <span className="absolute top-[47%] right-[18%] w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
          <span className="absolute bottom-[18%] left-[25%] w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />
          <span className="absolute bottom-[14%] right-[32%] w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#fff]" />

          {/* Floating Circular Payment Badges */}
          {ORBIT_LOGOS.map((item) => (
            <div
              key={item.name}
              title={item.name}
              className={`absolute ${item.pos} w-14 h-14 rounded-full bg-white shadow-[0_0_24px_rgba(255,255,255,0.45)] flex items-center justify-center p-1.5 transition-transform duration-300 hover:scale-110`}
            >
              {item.badge}
            </div>
          ))}
        </div>

        {/* Mobile Fallback Grid */}
        <div className="grid grid-cols-4 gap-4 md:hidden max-w-sm mx-auto mt-6">
          {ORBIT_LOGOS.map((item) => (
            <div
              key={item.name}
              title={item.name}
              className="w-14 h-14 mx-auto rounded-full bg-white shadow-[0_0_18px_rgba(255,255,255,0.3)] flex items-center justify-center p-1.5"
            >
              {item.badge}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
