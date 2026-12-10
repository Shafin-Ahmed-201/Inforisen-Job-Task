import payWithEpsImg from '../assets/images/Group 2085665111.png';

const PAYSTATION_METHODS = [
  { name: 'VISA', render: <span className="text-[#1a73e8] font-extrabold italic text-base">VISA</span> },
  {
    name: 'Mastercard',
    render: (
      <div className="flex items-center -space-x-2">
        <span className="w-6 h-6 rounded-full bg-[#eb001b]" />
        <span className="w-6 h-6 rounded-full bg-[#f79e1b]/90" />
      </div>
    ),
  },
  {
    name: 'American Express',
    render: (
      <span className="text-[#2e77bc] font-extrabold text-[10px] leading-tight text-center block">
        AMERICAN
        <br />
        EXPRESS
      </span>
    ),
  },
  {
    name: 'UnionPay',
    render: (
      <span className="bg-gradient-to-r from-[#e21836] via-[#00447c] to-[#007b84] text-white font-bold text-[10px] px-2 py-1 rounded">
        UnionPay
      </span>
    ),
  },
  { name: 'bKash', render: <span className="text-[#e2136e] font-extrabold text-sm">bKash</span> },
  { name: 'Nagad', render: <span className="text-[#f26522] font-extrabold text-sm">Nagad</span> },
  { name: 'Rocket', render: <span className="text-[#8c3494] font-extrabold text-xs">ROCKET</span> },
  {
    name: 'Upay',
    render: (
      <span className="text-[#005aab] font-extrabold text-sm bg-white px-2 py-0.5 rounded">
        <span className="text-[#f7b500]">U</span>pay
      </span>
    ),
  },
  { name: 'OK Wallet', render: <span className="text-[#facc15] font-extrabold text-sm">ok</span> },
  {
    name: 'Tap',
    render: (
      <span className="w-7 h-7 rounded-full bg-[#16a34a] text-white font-bold text-[10px] flex items-center justify-center">
        tap
      </span>
    ),
  },
  {
    name: 'Islamic Wallet',
    render: (
      <span className="bg-white text-[#15803d] font-bold text-[9px] px-2 py-1 rounded">
        Islamic Wallet
      </span>
    ),
  },
  {
    name: 'CellFin',
    render: (
      <span className="bg-white text-[#15803d] font-extrabold text-xs px-2 py-1 rounded">
        CellFin
      </span>
    ),
  },
  { name: 'MTB', render: <span className="text-[#ef4444] font-extrabold text-xs">MTB</span> },
  {
    name: 'Citytouch',
    render: (
      <span className="w-7 h-7 rounded bg-[#dc2626] text-white font-bold text-[8px] flex items-center justify-center">
        city
      </span>
    ),
  },
  { name: 'Dmoney', render: <span className="text-white font-bold text-xs">Dmoney</span> },
  { name: 'MCash', render: <span className="text-[#22c55e] font-extrabold text-sm">MCash</span> },
];

const EPS_METHODS = [
  { name: 'VISA', render: <span className="text-[#1a73e8] font-extrabold italic text-base">VISA</span> },
  {
    name: 'Mastercard',
    render: (
      <div className="flex items-center -space-x-2">
        <span className="w-6 h-6 rounded-full bg-[#eb001b]" />
        <span className="w-6 h-6 rounded-full bg-[#f79e1b]/90" />
      </div>
    ),
  },
  {
    name: 'American Express',
    render: (
      <span className="text-[#2e77bc] font-extrabold text-[10px] leading-tight text-center block">
        AMERICAN
        <br />
        EXPRESS
      </span>
    ),
  },
  {
    name: 'NexusPay',
    render: (
      <span className="bg-white px-2 py-0.5 rounded font-bold text-[10px]">
        <span className="text-[#0066b3]">Nexus</span>
        <span className="text-[#e11b22]">Pay</span>
      </span>
    ),
  },
  {
    name: 'UnionPay',
    render: (
      <span className="bg-gradient-to-r from-[#e21836] via-[#00447c] to-[#007b84] text-white font-bold text-[10px] px-2 py-1 rounded">
        UnionPay
      </span>
    ),
  },
  { name: 'Rocket', render: <span className="text-[#8c3494] font-extrabold text-xs">ROCKET</span> },
  { name: 'OK Wallet', render: <span className="text-[#facc15] font-extrabold text-sm">ok</span> },
  { name: 'bKash', render: <span className="text-[#e2136e] font-extrabold text-sm">bKash</span> },
  {
    name: 'Tap',
    render: (
      <span className="w-7 h-7 rounded-full bg-[#16a34a] text-white font-bold text-[10px] flex items-center justify-center">
        tap
      </span>
    ),
  },
  { name: 'MeghnaPay', render: <span className="text-[#38bdf8] font-bold text-xs">meghna pay</span> },
  { name: 'Nagad', render: <span className="text-[#f26522] font-extrabold text-sm">Nagad</span> },
  { name: 'MCash', render: <span className="text-[#22c55e] font-extrabold text-sm">MCash</span> },
  {
    name: 'Upay',
    render: (
      <span className="text-[#005aab] font-extrabold text-sm bg-white px-2 py-0.5 rounded">
        <span className="text-[#f7b500]">U</span>pay
      </span>
    ),
  },
  {
    name: 'CellFin',
    render: (
      <span className="bg-white text-[#15803d] font-extrabold text-xs px-2 py-1 rounded">
        CellFin
      </span>
    ),
  },
];

export default function PaymentGatewaysSection() {
  return (
    <section className="relative bg-black py-12 sm:py-16">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* PayStation Box */}
        <div className="relative rounded-2xl border border-[#ff8a3d]/55 bg-[#090604] px-5 pt-10 pb-6 sm:px-8 sm:pt-12 sm:pb-8">
          <div className="absolute -top-5 left-10 sm:left-14 bg-black px-4 py-1 flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-gradient-to-br from-[#a855f7] to-[#6366f1] flex items-center justify-center text-white font-bold text-xs">
              P
            </div>
            <div>
              <span className="block text-[9px] text-white/60 leading-none">Verified by</span>
              <span className="font-display font-bold text-lg text-[#9ca3af] tracking-tight">
                Pay<span className="text-xs font-normal">station</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {PAYSTATION_METHODS.map((m) => (
              <div
                key={m.name}
                title={m.name}
                className="h-14 rounded-lg border border-[#ff8a3d]/30 bg-gradient-to-b from-[#17100b] to-[#0b0806] flex items-center justify-center px-2 hover:border-[#ff8a3d] transition-colors"
              >
                {m.render}
              </div>
            ))}
          </div>
        </div>

        {/* EPS Box */}
        <div className="relative rounded-2xl border border-[#ff8a3d]/55 bg-[#090604] px-5 pt-10 pb-6 sm:px-8 sm:pt-12 sm:pb-8">
          <div className="absolute -top-6 left-10 sm:left-14 bg-black px-4 py-1">
            <img
              src={payWithEpsImg}
              alt="Pay With EPS"
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {EPS_METHODS.map((m) => (
              <div
                key={m.name}
                title={m.name}
                className="h-14 rounded-lg border border-[#ff8a3d]/30 bg-gradient-to-b from-[#17100b] to-[#0b0806] flex items-center justify-center px-2 hover:border-[#ff8a3d] transition-colors"
              >
                {m.render}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
