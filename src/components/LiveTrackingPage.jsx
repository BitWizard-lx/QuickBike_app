import { useState } from 'react'
import { Menu, User, Phone, MessageSquare, ShieldAlert, Lock, Bike, Activity, LocateFixed, CheckCircle } from 'lucide-react'

function LiveTrackingPage({ onSafetyOrSOS }) {
  const [isCalling, setIsCalling] = useState(false)

  const handleSafetySOS = () => {
    setIsCalling(true)
    setTimeout(() => {
      setIsCalling(false)
      onSafetyOrSOS()
    }, 600)
  }

  return (
    <div className="relative flex min-h-[640px] flex-col overflow-hidden bg-[#A9CACA] px-5 pt-5 pb-24 md:min-h-[620px]">
      {/* Background Map Lines & Path */}
      <div className="pointer-events-none absolute inset-0 opacity-40">
        {/* Simple grid lines to simulate roads */}
        <div className="absolute left-1/4 top-0 h-full w-2 bg-white" />
        <div className="absolute left-2/4 top-0 h-full w-2 bg-white" />
        <div className="absolute left-3/4 top-0 h-full w-2 bg-white" />

        <div className="absolute left-0 top-1/4 h-2 w-full bg-white" />
        <div className="absolute left-0 top-2/4 h-2 w-full bg-white" />
        <div className="absolute left-0 top-3/4 h-2 w-full bg-white" />
        <div className="absolute left-0 top-[85%] h-2 w-full bg-white" />

        {/* Diagonal cut */}
        <svg
          viewBox="0 0 600 700"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="none"
        >
          <path d="M100 0 L400 700" stroke="white" strokeWidth="8" fill="none" />
          <path d="M0 200 L600 600" stroke="white" strokeWidth="8" fill="none" />

          {/* Animated Route Path */}
          <path d="M220 300 L400 300 Q450 300 450 350 L450 600" stroke="#CD7F32" strokeWidth="12" fill="none" opacity="0.6" />
          <path d="M220 300 L400 300 Q450 300 450 350 L450 600" stroke="#D2691E" strokeWidth="6" strokeDasharray="12 12" fill="none" />

          {/* Points */}
          <circle cx="220" cy="300" r="8" fill="#ffffff" stroke="#D2691E" strokeWidth="4" />
        </svg>
      </div>

      {/* Floating Bike Icon on the path */}
      <div className="absolute left-[54%] top-[45%] flex h-10 w-10 items-center justify-center rounded-full bg-[#E67E22] shadow-xl border-2 border-white">
        <Bike size={20} className="text-white" />
      </div>

      {/* Header */}
      <div className="relative z-10">
        <header className="mb-6 flex items-center justify-between rounded-full bg-[#E0F2F1]/90 px-2 py-2 shadow-sm backdrop-blur-md">
          <div className="flex items-center gap-3 pl-2">
            <button className="text-gray-700">
              <Menu size={20} />
            </button>
            <p className="text-base font-bold text-gray-900">QuickBike</p>
          </div>
          <button className="rounded-full bg-white p-1 text-gray-700 shadow-sm border border-gray-200">
            <User size={24} />
          </button>
        </header>

        {/* Top Floating Card */}
        <div className="mb-3 flex items-center justify-between rounded-[28px] bg-white/95 px-5 py-4 shadow-lg backdrop-blur-md">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Arriving in 4 mins</h3>
            <p className="text-xs font-medium text-gray-500">2.1 km to your destination</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-extrabold text-[#8B4513]">₹125.50</p>
            <p className="text-[10px] font-bold tracking-wider text-gray-400">FIXED FARE</p>
          </div>
        </div>

        {/* Helmet and OTP pill */}
        <div className="flex gap-2 mb-10">
          <div className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white/95 py-2 shadow-md">
            <span className="font-serif text-sm font-bold tracking-widest text-[#B87333]">HELMET</span>
            <span className="text-[10px] font-bold leading-tight text-gray-500">Wear a<br />Helmet</span>
          </div>
          <div className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white/95 py-2 shadow-md">
            <Lock size={14} className="text-[#8B4513]" />
            <span className="text-xs font-bold text-gray-800">Check OTP</span>
          </div>
        </div>

        {/* Bottom Panel */}
        <div className="mt-auto space-y-4">
          <div className="rounded-[32px] bg-white px-5 py-6 shadow-2xl">
            {/* Driver Info */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-full bg-gray-200 border-2 border-[#E67E22]">
                    <User size={30} className="text-gray-500" />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-[#E67E22] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    ⭐ 4.8
                  </div>
                </div>
                <div>
                  <h3 className="flex items-center gap-1 text-lg font-bold text-gray-900">
                    Budi Santoso
                    <CheckCircle size={14} className="fill-[#E67E22] text-white" />
                  </h3>
                  <p className="text-xs font-semibold text-gray-500">Honda Vario • B 4322 KLF</p>
                </div>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold tracking-widest text-gray-400">PRO<br />DRIVER</p>
              </div>
            </div>

            {/* Actions */}
            <div className="mb-5 mt-6 flex gap-3">
              <button className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gray-100 py-3 text-sm font-bold text-gray-700">
                <Phone size={16} />
                Call Driver
              </button>
              <button className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gray-100 py-3 text-sm font-bold text-gray-700">
                <MessageSquare size={16} />
                Message
              </button>
            </div>

            {/* Safety SOS */}
            <button
              onClick={handleSafetySOS}
              disabled={isCalling}
              className="flex w-full items-center justify-center gap-2 rounded-3xl bg-gradient-to-r from-[#D2691E] to-[#E67E22] py-4 text-sm font-bold text-white shadow-[0_8px_15px_rgba(210,105,30,0.4)] disabled:opacity-70"
            >
              <ShieldAlert size={20} className="fill-black text-[#D2691E]" />
              {isCalling ? 'Opening Safety Center...' : 'Safety Center & SOS'}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <nav className="absolute inset-x-0 bottom-0 z-30 flex justify-around bg-white pb-5 pt-3 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button className="flex flex-col items-center gap-1 text-[#E67E22]">
          <div className="rounded-full bg-[#FFF0E6] p-2">
            <Bike size={22} className="text-[#E67E22]" />
          </div>
          <span className="text-xs font-bold">Ride</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400 pt-2">
          <Activity size={22} />
          <span className="text-xs font-medium">Activity</span>
        </button>
        <button className="flex flex-col items-center gap-1 text-gray-400 pt-2">
          <User size={22} />
          <span className="text-xs font-medium">Account</span>
        </button>
      </nav>
    </div>
  )
}

export default LiveTrackingPage
